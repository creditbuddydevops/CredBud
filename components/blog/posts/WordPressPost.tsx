'use client';

/**
 * @fileoverview WordPressPost — renders HTML content fetched from WordPress
 * inside CreditBuddy's editorial article layout.
 */

import React from 'react';
import type { Post } from '@/lib/blog/posts';
import { AUTHOR_BIOS, AUTHOR_LINKS } from '@/lib/blog/posts';
import { AuthorBio } from '../AuthorBio';

export interface WordPressPostProps {
  /** The post fetched from WordPress (with `contentHtml`). */
  post: Post;
}

/**
 * Render a WordPress article body with CreditBuddy's typography and AuthorBio.
 */
export const WordPressPost: React.FC<WordPressPostProps> = ({ post }) => {
  const bio =
    post.authorBio ||
    AUTHOR_BIOS[post.author.name] ||
    'Writing practical, jargon-free money guidance for Indian college students at CreditBuddy.';
  const linkedin = AUTHOR_LINKS[post.author.name];

  return (
    <div className="space-y-8">
      <div
        className="wp-content font-jakarta text-lg leading-relaxed text-ink/85"
        dangerouslySetInnerHTML={{ __html: post.contentHtml ?? '' }}
      />

      <AuthorBio author={post.author} bio={bio} linkedin={linkedin} />
    </div>
  );
};

export default WordPressPost;
