/**
 * @fileoverview WordPress REST API client for CreditBuddy Blog.
 *
 * Supports both WordPress.com (free or paid) and self-hosted WordPress sites
 * via the standard WP v2 REST API (`/wp/v2/posts?_embed=1`).
 *
 * Configure via `WORDPRESS_API_URL` in `.env.local`:
 *   - WordPress.com site:  https://yourblog.wordpress.com
 *   - Self-hosted WP:      https://yourblog.com
 *   - Explicit API base:   https://yourblog.com/wp-json/wp/v2
 */

import type { Post, BlogAuthor } from './posts';

// ─── Types for WP v2 REST API ────────────────────────────────────────────────

interface WPRenderedField {
  rendered: string;
}

interface WPMedia {
  source_url?: string;
}

interface WPAuthor {
  name?: string;
  description?: string;
}

interface WPTerm {
  name?: string;
  taxonomy?: string;
}

interface WPPost {
  id: number;
  slug: string;
  date: string;
  sticky?: boolean;
  title: WPRenderedField;
  excerpt: WPRenderedField;
  content: WPRenderedField;
  _embedded?: {
    author?: WPAuthor[];
    'wp:featuredmedia'?: WPMedia[];
    'wp:term'?: WPTerm[][];
  };
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

const CATEGORY_COLORS = [
  'bg-accent-purple text-white',
  'bg-accent-cyan text-ink',
  'bg-accent-coral text-white',
  'bg-accent-gold text-ink',
  'bg-accent-lime text-ink',
];

/** Pick a deterministic CreditBuddy pill color from a category name. */
function pickCategoryColor(category: string): string {
  let hash = 0;
  for (let i = 0; i < category.length; i++) {
    hash = (hash * 31 + category.charCodeAt(i)) >>> 0;
  }
  return CATEGORY_COLORS[hash % CATEGORY_COLORS.length];
}

/** Decode common HTML entities and numeric character references. */
function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lsquo;|&rsquo;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&ndash;/g, '–')
    .replace(/&mdash;/g, '—')
    .replace(/&hellip;/g, '...');
}

/** Strip HTML tags and normalize whitespace to plain text. */
function stripHtml(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]*>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

/** Compute 2-letter initials from an author name. */
function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'CB';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/** Estimate reading time from HTML content (200 wpm). */
function estimateReadingTime(html: string): string {
  const words = stripHtml(html).split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}

const DEFAULT_WORDPRESS_URL = 'https://creditbuddy4.wordpress.com';

/**
 * Normalize `WORDPRESS_API_URL` (or default public CreditBuddy WordPress site)
 * into a WP v2 API base URL.
 */
export function getWordPressApiBase(): string | null {
  const raw = process.env.WORDPRESS_API_URL?.trim() || DEFAULT_WORDPRESS_URL;
  if (!raw) return null;

  const cleaned = raw.replace(/\/+$/, '');

  // Already a WP v2 API endpoint (self-hosted or WordPress.com public-api)
  if (cleaned.includes('/wp-json/wp/v2') || cleaned.includes('public-api.wordpress.com/wp/v2/sites/')) {
    return cleaned;
  }

  // WordPress.com site URL (e.g. https://myblog.wordpress.com)
  try {
    const parsed = new URL(cleaned);
    if (parsed.hostname.endsWith('.wordpress.com')) {
      return `https://public-api.wordpress.com/wp/v2/sites/${parsed.hostname}`;
    }
  } catch {
    return null;
  }

  // Self-hosted WordPress site root (e.g. https://blog.creditbuddy.in)
  return `${cleaned}/wp-json/wp/v2`;
}

/** Map a WordPress REST API post object into CreditBuddy's `Post` shape. */
function mapWpPost(wp: WPPost, index: number, hasStickyPost: boolean): Post {
  const wpAuthor = wp._embedded?.author?.[0];
  const authorName = wpAuthor?.name?.trim() || 'CreditBuddy Editorial';
  const author: BlogAuthor = {
    name: authorName,
    role: 'CreditBuddy Editorial',
    initials: getInitials(authorName),
  };

  const termGroups = wp._embedded?.['wp:term'] ?? [];
  const flatTerms = termGroups.flat();
  const categories = flatTerms.filter((t) => t.taxonomy === 'category' && t.name);
  const tags = flatTerms
    .filter((t) => t.taxonomy === 'post_tag' && t.name)
    .map((t) => decodeHtmlEntities(t.name!));

  const categoryName = categories[0]?.name
    ? decodeHtmlEntities(categories[0].name)
    : 'Journal';

  const coverImage = wp._embedded?.['wp:featuredmedia']?.[0]?.source_url || '';
  const excerpt = stripHtml(wp.excerpt?.rendered || '') || stripHtml(wp.content?.rendered || '').slice(0, 160);

  return {
    slug: wp.slug,
    title: stripHtml(wp.title?.rendered || 'Untitled'),
    excerpt,
    category: categoryName,
    categoryColor: pickCategoryColor(categoryName),
    author,
    authorBio: wpAuthor?.description ? stripHtml(wpAuthor.description) : undefined,
    date: (wp.date || new Date().toISOString()).slice(0, 10),
    readingTime: estimateReadingTime(wp.content?.rendered || ''),
    coverImage,
    tags: tags.length > 0 ? tags : [categoryName],
    featured: hasStickyPost ? Boolean(wp.sticky) : index === 0,
    bodyKey: null,
    contentHtml: wp.content?.rendered || '',
  };
}

// ─── Public API ──────────────────────────────────────────────────────────────

/**
 * Fetch published posts from WordPress.
 * Returns `null` if WordPress is not configured or the request fails.
 */
export async function fetchWordPressPosts(): Promise<Post[] | null> {
  const base = getWordPressApiBase();
  if (!base) return null;

  try {
    const res = await fetch(`${base}/posts?_embed=1&per_page=20&status=publish`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      console.warn(`[WordPress] Failed to fetch posts: ${res.status} ${res.statusText}`);
      return null;
    }

    const data = (await res.json()) as WPPost[];
    if (!Array.isArray(data) || data.length === 0) {
      return [];
    }

    const hasStickyPost = data.some((p) => Boolean(p.sticky));
    return data.map((wp, idx) => mapWpPost(wp, idx, hasStickyPost));
  } catch (err) {
    console.warn('[WordPress] Error fetching posts:', err);
    return null;
  }
}

/**
 * Fetch a single published post by slug from WordPress.
 * Returns `undefined` if WordPress is not configured, unreachable, or not found.
 */
export async function fetchWordPressPostBySlug(slug: string): Promise<Post | undefined> {
  const base = getWordPressApiBase();
  if (!base) return undefined;

  try {
    const encoded = encodeURIComponent(slug);
    const res = await fetch(`${base}/posts?slug=${encoded}&_embed=1&status=publish`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return undefined;

    const data = (await res.json()) as WPPost[];
    if (!Array.isArray(data) || data.length === 0) return undefined;

    return mapWpPost(data[0], 0, Boolean(data[0].sticky));
  } catch (err) {
    console.warn(`[WordPress] Error fetching post "${slug}":`, err);
    return undefined;
  }
}
