'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';

const HANDWRITING = "'Caveat', 'LXGW WenKai Screen', 'KaiTi', cursive";

type Line = { text: string; tag: 'h1' | 'h2' | 'p'; className: string; perChar: number; color?: string };

const LINES: Line[] = [
  { text: 'Welcome To My Page', tag: 'h1', className: 'mt-12 text-center text-5xl font-bold leading-tight sm:text-7xl', perChar: 95 },
  { text: '和美好不期而遇❤️', tag: 'p', className: 'text-center text-2xl leading-snug sm:text-3xl', perChar: 110, color: '#7a6a53' },
  { text: 'About Me', tag: 'h2', className: 'mt-5 text-center text-4xl font-bold sm:text-5xl', perChar: 80 },
  { text: '热爱生活，知足常乐👻', tag: 'p', className: 'text-center text-2xl leading-snug sm:text-3xl', perChar: 95, color: '#7a6a53' },
  { text: 'My Motto', tag: 'h2', className: 'mt-5 text-center text-4xl font-bold sm:text-5xl', perChar: 80 },
  { text: '昨天已经成为历史', tag: 'p', className: 'text-center text-2xl leading-snug sm:text-3xl', perChar: 85, color: '#7a6a53' },
  { text: '明天却是个谜团', tag: 'p', className: 'text-center text-2xl leading-snug sm:text-3xl', perChar: 85, color: '#7a6a53' },
  { text: '而今天是天赐的礼物', tag: 'p', className: 'text-center text-2xl leading-snug sm:text-3xl', perChar: 85, color: '#7a6a53' },
  { text: '要像珍惜礼物那样珍惜今天', tag: 'p', className: 'text-center text-2xl leading-snug sm:text-3xl', perChar: 85, color: '#7a6a53' },
];

const SPARKLES = [
  { left: '-6px', top: '72%', size: 7, delay: '0s' },
  { left: '10px', top: '88%', size: 5, delay: '0.18s' },
  { left: '-14px', top: '86%', size: 4, delay: '0.34s' },
  { left: '4px', top: '62%', size: 4, delay: '0.5s' },
  { left: '18px', top: '76%', size: 6, delay: '0.66s' },
];

function Feather() {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-[0_6px_10px_rgba(120,80,20,0.35)]" aria-hidden="true">
      <defs>
        <linearGradient id="magic-feather" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#f5e6c8" />
          <stop offset="45%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#dbeafe" />
        </linearGradient>
      </defs>
      <path d="M9 91 C24 58 52 27 93 5 C91 42 66 76 30 88 C22 90 14 91 9 91 Z" fill="url(#magic-feather)" stroke="#c9a86a" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9 91 C32 62 60 34 91 7" fill="none" stroke="#b45309" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M30 66 L52 62 M42 52 L66 46 M55 38 L78 30 M28 72 L44 80 M44 54 L58 66 M60 38 L72 50" stroke="#d6c7a8" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      <path d="M9 91 L4 97" stroke="#92400e" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="8" cy="92" r="2.6" fill="#fbbf24" />
    </svg>
  );
}

export default function HomePage() {
  const total = useMemo(() => LINES.reduce((sum, line) => sum + Array.from(line.text).length, 0), []);
  const durations = useMemo(() => LINES.flatMap((line) => Array.from(line.text).map((ch) => (ch === ' ' ? line.perChar * 0.45 : line.perChar))), []);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [feather, setFeather] = useState({ x: 0, y: 0, rotate: -8, opacity: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const featherRef = useRef<HTMLDivElement>(null);
  const charRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(total);
      setDone(true);
      return;
    }
    let raf = 0;
    let cancelled = false;
    const placeFeather = (value: number, now: number) => {
      const container = containerRef.current;
      const featherEl = featherRef.current;
      if (!container || !featherEl) return;
      const size = featherEl.offsetWidth || 80;
      if (value >= total) {
        setFeather({ x: container.offsetWidth - size * 0.92, y: container.offsetHeight - size * 0.72, rotate: 26, opacity: 0.78 });
        return;
      }
      const index = Math.min(Math.floor(value), total - 1);
      const el = charRefs.current[index];
      if (!el) return;
      const box = container.getBoundingClientRect();
      const rect = el.getBoundingClientRect();
      const frac = value - index;
      const tipX = rect.left - box.left + rect.width * Math.max(0.08, frac);
      const tipY = rect.bottom - box.top - rect.height * 0.18;
      setFeather({ x: tipX - size * 0.08, y: tipY - size * 0.93, rotate: -7 + Math.sin(now / 170) * 7, opacity: 1 });
    };
    const start = () => {
      if (cancelled) return;
      const totalMs = durations.reduce((a, b) => a + b, 0) + 350;
      const begin = performance.now();
      const tick = (now: number) => {
        const elapsed = now - begin;
        let acc = 0;
        let value = total;
        for (let i = 0; i < durations.length; i += 1) {
          if (elapsed < acc + durations[i]) { value = i + (elapsed - acc) / durations[i]; break; }
          acc += durations[i];
        }
        setProgress(value);
        placeFeather(value, now);
        if (elapsed < totalMs) raf = requestAnimationFrame(tick);
        else { setProgress(total); setDone(true); placeFeather(total, now); }
      };
      raf = requestAnimationFrame(tick);
    };
    Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 750))]).then(start);
    return () => { cancelled = true; cancelAnimationFrame(raf); };
  }, [durations, total]);

  let offset = 0;
  return (
    <div ref={containerRef} className="relative px-2" style={{ fontFamily: HANDWRITING }}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&display=swap" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lxgw-wenkai-screen-webfont@1.7.0/lxgwwenkaiscreen.css" />
      <style>{`@keyframes magic-sparkle{0%{transform:scale(.35) rotate(0deg);opacity:.25}55%{opacity:1}100%{transform:scale(1.35) rotate(90deg);opacity:.15}}`}</style>
      {LINES.map((line) => {
        const startIndex = offset;
        const chars = Array.from(line.text);
        offset += chars.length;
        const Tag = line.tag;
        return (
          <Tag key={line.text} {...(line.tag === 'h1' ? { 'data-handwriting-title': true } : {})} className={line.className} style={line.color ? { color: line.color } : undefined} aria-label={line.text}>
            {chars.map((ch, i) => {
              const index = startIndex + i;
              const current = Math.floor(progress) === index && !done;
              const frac = progress - index;
              return (
                <span key={`${index}-${ch}`} aria-hidden="true" ref={(el) => { charRefs.current[index] = el; }} className="inline-block whitespace-pre" style={{ opacity: index < progress || done ? 1 : 0, clipPath: current ? `inset(-25% ${Math.max(0, (1 - frac) * 100)}% -25% 0)` : undefined, transform: `rotate(${((index % 5) - 2) * 0.65}deg) translateY(${((index % 3) - 1) * 1}px)`, textShadow: current ? '0 0 12px rgba(251,191,36,0.85)' : undefined }}>{ch}</span>
              );
            })}
          </Tag>
        );
      })}
      <div ref={featherRef} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-20 h-[72px] w-[72px] will-change-transform sm:h-24 sm:w-24" style={{ opacity: feather.opacity, transform: `translate(${feather.x}px, ${feather.y}px) rotate(${feather.rotate}deg)`, transformOrigin: '8% 93%', transition: done ? 'transform 1.1s cubic-bezier(0.22,1,0.36,1), opacity 0.8s ease' : 'opacity 0.35s ease' }}>
        <Feather />
        {!done && SPARKLES.map((sparkle) => (
          <span key={sparkle.left + sparkle.top} className="absolute block bg-amber-300 shadow-[0_0_10px_3px_rgba(251,191,36,0.75)]" style={{ left: sparkle.left, top: sparkle.top, width: sparkle.size, height: sparkle.size, clipPath: 'polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%)', animation: `magic-sparkle 0.9s ease-in-out ${sparkle.delay} infinite alternate` }} />
        ))}
      </div>
      <p className="mt-6 text-center text-3xl text-gray-500 transition-opacity duration-700" style={{ opacity: done ? 1 : 0, pointerEvents: done ? 'auto' : 'none' }}>
        <a href="/blog" className="hover:underline">Explore more →</a>
      </p>
    </div>
  );
}
