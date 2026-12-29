'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { KeywordHighlight } from '../shared/KeywordHighlight';

gsap.registerPlugin(ScrollTrigger);

const scenes = [
  { id: 'need-money', title: 'Need Money?', desc: 'Late night cravings or textbook fees.', hint: 'next: quick scan' },
  { id: 'verify-id', title: 'Verify Identity', desc: 'A quick campus ID scan.', hint: 'funds in seconds' },
  { id: 'receive-funds', title: 'Funds Received', desc: 'Instantly in your bank account.', hint: 'earn on every spend' },
  { id: 'earn-rewards', title: 'Earn Rewards', desc: 'Cashback on every spend.', hint: 'easy payback' },
  { id: 'repay-easily', title: 'Repay Easily', desc: 'Flexible options for students.', hint: 'watch score rise' },
  { id: 'improve-credit', title: 'Improve Credit', desc: 'Watch your score go up.', hint: 'unlock bigger limits' },
  { id: 'unlock-limits', title: 'Unlock Bigger Limits', desc: 'More financial power.', hint: "you're all set!" },
];

/** Alternating creative hand-drawn doodle arrows (top on even phases, bottom on odd phases). */
function PhaseArrow({ index, hint }: { index: number; hint: string }) {
  const isTop = index % 2 === 0;
  const isLast = index === scenes.length - 1;
  const strokeColor = index % 3 === 0 ? '#7B5CFF' : '#14100F';

  return (
    <div
      className={`pointer-events-none flex items-center gap-2.5 ${
        isTop ? 'mb-6' : 'mt-8'
      }`}
    >
      <span
        className={`font-handwriting text-xl md:text-2xl font-bold whitespace-nowrap ${
          isTop ? '-rotate-3' : 'rotate-2'
        }`}
        style={{ color: strokeColor }}
      >
        {hint}
      </span>

      {isLast ? (
        /* Final phase: curved arrow pointing down to continue scrolling the page */
        <svg width="56" height="44" viewBox="0 0 56 44" fill="none" className="overflow-visible">
          <path
            d="M 6 8 C 28 4, 46 14, 40 36"
            stroke={strokeColor}
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 33 29 L 40 38 L 47 30"
            stroke={strokeColor}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      ) : isTop ? (
        /* Top creative looped doodle arrow sweeping right */
        <svg width="118" height="42" viewBox="0 0 118 42" fill="none" className="overflow-visible">
          <path
            d="M 4 28 C 26 6, 56 6, 66 20 C 74 30, 56 34, 58 20 C 60 6, 88 8, 110 22"
            stroke={strokeColor}
            strokeWidth="2.3"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 101 15 L 112 23 L 101 28"
            stroke={strokeColor}
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      ) : (
        /* Bottom creative wavy/twisted doodle arrow sweeping right */
        <svg width="118" height="42" viewBox="0 0 118 42" fill="none" className="overflow-visible">
          <path
            d="M 4 14 C 24 36, 54 34, 64 20 C 72 8, 54 8, 58 22 C 62 34, 90 34, 110 18"
            stroke={strokeColor}
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeDasharray={index === 3 ? '6 4' : undefined}
            fill="none"
          />
          <path
            d="M 101 14 L 112 17 L 105 26"
            stroke={strokeColor}
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      )}
    </div>
  );
}

export const HorizontalJourney = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const sections = gsap.utils.toArray('.horizontal-scene');

      gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          snap: 1 / (sections.length - 1),
          end: () => "+=" + scrollWrapperRef.current?.scrollWidth,
          invalidateOnRefresh: true,
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="h-screen w-full overflow-hidden bg-bg-primary flex items-center relative z-10">
      <div ref={scrollWrapperRef} className="w-[700vw] h-full flex">

        {scenes.map((scene, i) => (
          <div key={scene.id} className="horizontal-scene w-[100vw] h-full flex-shrink-0 flex items-center justify-center p-8 md:p-24 relative overflow-hidden border-r border-ink/10">

            {/* Thematic Backgrounds */}
            <div className="absolute inset-0 opacity-10 bg-gradient-to-br from-transparent to-accent-lime" />

            <div className="relative z-10 w-full max-w-4xl flex flex-col items-center text-center">
              {i % 2 === 0 && <PhaseArrow index={i} hint={scene.hint} />}
              <span className="font-jetbrains text-ink brutal-pill bg-accent-lime px-4 py-1.5 text-sm mb-8">
                Phase 0{i + 1}
              </span>
              <h2 className="font-bricolage text-6xl md:text-8xl lg:text-[7rem] font-extrabold text-ink tracking-tighter leading-tight mb-6">
                {scene.title}
              </h2>
              <p className="font-jakarta text-xl text-ink-muted">
                {scene.desc}
              </p>
              {i % 2 === 1 && <PhaseArrow index={i} hint={scene.hint} />}
            </div>

            {/* Very large subtle background typography for texture */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none">
              <span className="font-bricolage font-extrabold text-[15vw] text-ink/[0.03] tracking-tighter whitespace-nowrap">
                {scene.title}
              </span>
            </div>
          </div>
        ))}

      </div>

      {/* Subtle Scroll Down Indicator so users know to scroll down */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 pointer-events-none flex flex-col items-center gap-1.5">
        <span className="font-jetbrains text-[10px] uppercase tracking-[0.26em] text-ink/45">
          scroll down
        </span>
        <svg
          width="14"
          height="18"
          viewBox="0 0 14 18"
          fill="none"
          style={{ animation: 'bounce-arrow 1.3s ease-in-out infinite' }}
        >
          <path d="M7 1V15" stroke="#14100F" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M2 11L7 16L12 11" stroke="#14100F" strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  );
};
