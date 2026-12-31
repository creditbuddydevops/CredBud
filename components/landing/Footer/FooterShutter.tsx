'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { GooglePlayIcon, AppleAppStoreIcon } from '../shared/StoreIcons';

export const FooterWordmark = () => {
  return (
    <div className="w-full flex flex-col items-center justify-center mt-auto pb-6 md:pb-12 overflow-hidden">
      <div className="flex items-baseline justify-center w-full relative">
        <span className="font-bricolage font-extrabold text-[2rem] sm:text-[3rem] md:text-[6rem] text-bg-primary/20 mr-1 sm:mr-2 -translate-y-4 sm:-translate-y-8 md:-translate-y-16">
          Credit
        </span>
        <span className="font-bricolage font-extrabold text-[4.2rem] sm:text-[6rem] md:text-[15rem] lg:text-[20rem] text-bg-primary leading-none tracking-tighter uppercase">
          Buddy
        </span>
      </div>
    </div>
  );
};

export const FooterShutter = () => {
  const footerRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Subtle parallax on the wordmark
      gsap.to(wordmarkRef.current, {
        y: -50,
        ease: 'none',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      });
    }, footerRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="min-h-screen h-auto md:h-screen w-full bg-ink text-bg-primary flex flex-col justify-between relative z-20 shadow-[0_-20px_50px_rgba(0,0,0,0.3)] overflow-hidden rounded-t-[2rem] md:rounded-t-[3.5rem] py-6 md:py-0">

      {/* Top Nav */}
      <div className="flex flex-col md:flex-row justify-between p-8 md:p-12 w-full max-w-7xl mx-auto z-10 gap-8">
        
        {/* Left Side: Full Company Name & Legal Address Info */}
        <div className="flex flex-col space-y-2 max-w-xs md:max-w-sm">
          <div className="font-jetbrains text-xs uppercase tracking-widest text-bg-primary/90 font-bold">
            © 2026 CreditBuddy Partners Pvt Ltd
          </div>
          <div className="font-jetbrains text-[10px] text-bg-primary/60 leading-relaxed space-y-1">
            <p className="font-semibold text-bg-primary/80">CREDITBUDDY PARTNERS PRIVATE LIMITED</p>
            <p>CIN: U62090OD2026PTC053104 | GSTIN: 21AANCC6754D1ZS</p>
            <p>📍 PLOT NO. 1380/6628 Near Gram Devi Mandir, Matru Vihar, Shanti Nagar, Budharaja, Sambalpur, Odisha, 768004</p>
            <div className="flex flex-col gap-0.5 pt-1 text-accent-lime font-medium">
              <a href="mailto:info@creditbuddy.org.in" className="hover:underline">✉️ info@creditbuddy.org.in</a>
              <a href="mailto:creditbuddyofficial@gmail.com" className="hover:underline">📧 creditbuddyofficial@gmail.com</a>
            </div>
            <div className="pt-3 flex flex-col gap-2.5 items-start">
              <a
                href="https://play.google.com/store"
                target="_blank"
                rel="noreferrer"
                aria-label="Get CreditBuddy on Google Play"
                className="inline-flex items-center gap-3 min-w-[172px] bg-bg-primary text-ink border-2 border-accent-lime rounded-xl px-4 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-lime"
                style={{ boxShadow: '3px 3px 0px #7B5CFF' }}
              >
                <GooglePlayIcon />
                <div className="flex flex-col text-left">
                  <span className="font-jetbrains text-[8px] uppercase tracking-widest opacity-70 leading-none">Get it on</span>
                  <span className="font-bricolage text-sm font-extrabold leading-tight">Google Play</span>
                </div>
              </a>
              <a
                href="https://apps.apple.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Get CreditBuddy on iOS App Store"
                className="inline-flex items-center gap-3 min-w-[172px] bg-bg-primary text-ink border-2 border-accent-lime rounded-xl px-4 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-lime"
                style={{ boxShadow: '3px 3px 0px #7B5CFF' }}
              >
                <AppleAppStoreIcon />
                <div className="flex flex-col text-left">
                  <span className="font-jetbrains text-[8px] uppercase tracking-widest opacity-70 leading-none">Get it on</span>
                  <span className="font-bricolage text-sm font-extrabold leading-tight">iOS App Store</span>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Grouped Navigation Columns (Terms & Conditions, Platform, Company, Social) */}
        <div className="flex flex-wrap gap-8 md:gap-12">
          <div className="flex flex-col space-y-4">
            <span className="font-jetbrains text-xs text-accent-lime uppercase tracking-widest">// Terms &amp; Conditions</span>
            <a href="/terms" className="font-jakarta text-bg-primary/80 hover:text-accent-lime transition-colors">Terms of Service</a>
            <a href="/privacy" className="font-jakarta text-bg-primary/80 hover:text-accent-lime transition-colors">Privacy Policy</a>
            <a href="/refund-policy" className="font-jakarta text-bg-primary/80 hover:text-accent-lime transition-colors">Refund Policy</a>
          </div>
          <div className="flex flex-col space-y-4">
            <span className="font-jetbrains text-xs text-accent-lime uppercase tracking-widest">// Platform</span>
            <a href="/how-it-works" className="font-jakarta text-bg-primary/80 hover:text-accent-lime transition-colors">How It Works</a>
            <a href="/students" className="font-jakarta text-bg-primary/80 hover:text-accent-lime transition-colors">Students</a>
            <a href="/ambassador" className="font-jakarta text-bg-primary/80 hover:text-accent-lime transition-colors">Ambassadors</a>
          </div>
          <div className="flex flex-col space-y-4">
            <span className="font-jetbrains text-xs text-accent-lime uppercase tracking-widest">// Company</span>
            <a href="/about" className="font-jakarta text-bg-primary/80 hover:text-accent-lime transition-colors">About</a>
            <a href="/contact" className="font-jakarta text-bg-primary/80 hover:text-accent-lime transition-colors">Contact</a>
          </div>
          <div className="flex flex-col space-y-4">
            <span className="font-jetbrains text-xs text-accent-lime uppercase tracking-widest">// Social</span>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-bg-primary/25 bg-white/5 flex items-center justify-center text-bg-primary/80 hover:bg-accent-lime hover:text-ink hover:border-accent-lime transition-all duration-200 hover:-translate-y-0.5"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="w-10 h-10 rounded-full border border-bg-primary/25 bg-white/5 flex items-center justify-center text-bg-primary/80 hover:bg-accent-lime hover:text-ink hover:border-accent-lime transition-all duration-200 hover:-translate-y-0.5"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full border border-bg-primary/25 bg-white/5 flex items-center justify-center text-bg-primary/80 hover:bg-accent-lime hover:text-ink hover:border-accent-lime transition-all duration-200 hover:-translate-y-0.5"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Wordmark */}
      <div ref={wordmarkRef} className="relative z-10">
        <FooterWordmark />
      </div>

      {/* Footer Elements Grass & Coins bottom border */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none select-none z-20">
        <img
          src="/footer-elements.webp"
          alt=""
          aria-hidden="true"
          className="w-full h-auto object-contain object-bottom"
          style={{ transform: 'translateY(10px)' }}
        />
      </div>

    </footer>
  );
};
