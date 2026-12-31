'use client';

import React, { useState } from 'react';
import { GooglePlayIcon, AppleAppStoreIcon } from './StoreIcons';

interface DownloadAppSelectorProps {
  align?: 'center' | 'left';
  size?: 'md' | 'lg';
}

/**
 * Interactive "Download the App →" button that expands inline into
 * Google Play and iOS App Store download options.
 */
export const DownloadAppSelector = ({
  align = 'center',
  size = 'lg',
}: DownloadAppSelectorProps) => {
  const [showPlatforms, setShowPlatforms] = useState(false);

  const isCenter = align === 'center';
  const btnClasses =
    size === 'lg'
      ? 'px-10 py-5 text-lg'
      : 'px-6 py-3 text-base';

  if (!showPlatforms) {
    return (
      <button
        type="button"
        suppressHydrationWarning
        onClick={() => setShowPlatforms(true)}
        className={`${btnClasses} bg-ink text-bg-primary rounded-full font-bricolage font-bold brutal-pill brutal-shadow-purple transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer`}
      >
        Download the App →
      </button>
    );
  }

  return (
    <div
      className={`flex flex-col gap-3.5 animate-fade-in ${
        isCenter ? 'items-center' : 'items-start'
      }`}
    >
      <span className="font-jetbrains text-xs uppercase tracking-widest text-ink-muted">
        Choose your platform
      </span>
      <div
        className={`flex flex-wrap items-center gap-3.5 ${
          isCenter ? 'justify-center' : 'justify-start'
        }`}
      >
        <a
          href="https://play.google.com/store"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-3.5 px-6 py-3.5 bg-ink text-bg-primary rounded-2xl brutal-border transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-lime hover:text-ink"
          style={{ boxShadow: '4px 4px 0px #7B5CFF' }}
        >
          <GooglePlayIcon />
          <div className="flex flex-col text-left">
            <span className="font-jetbrains text-[9px] uppercase tracking-widest opacity-70 leading-none">
              Get it on
            </span>
            <span className="font-bricolage text-base font-extrabold leading-tight">
              Google Play
            </span>
          </div>
        </a>

        <a
          href="https://apps.apple.com"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-3.5 px-6 py-3.5 bg-ink text-bg-primary rounded-2xl brutal-border transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-lime hover:text-ink"
          style={{ boxShadow: '4px 4px 0px #7B5CFF' }}
        >
          <AppleAppStoreIcon />
          <div className="flex flex-col text-left">
            <span className="font-jetbrains text-[9px] uppercase tracking-widest opacity-70 leading-none">
              Get it on
            </span>
            <span className="font-bricolage text-base font-extrabold leading-tight">
              iOS App Store
            </span>
          </div>
        </a>
      </div>
      <button
        type="button"
        onClick={() => setShowPlatforms(false)}
        className="font-jetbrains text-[11px] uppercase tracking-widest text-ink/50 hover:text-ink underline underline-offset-4 cursor-pointer mt-0.5"
      >
        ← Back
      </button>
    </div>
  );
};
