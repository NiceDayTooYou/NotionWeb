'use client';

import { useId } from 'react';
import { useTheme } from 'next-themes';

import useMounted from '@/hooks/use-mounted';

const OUTER_PETALS = Array.from({ length: 16 }, (_, i) => i * 22.5);
const INNER_PETALS = Array.from({ length: 12 }, (_, i) => i * 30 + 15);
const SEEDS: Array<[number, number]> = [
  [-6, -5], [0, -7], [6, -5], [-8, 1], [-3, -1], [3, -1],
  [8, 1], [-6, 6], [0, 4], [6, 6], [0, 9],
];

function Sunflower() {
  const uid = useId().replace(/:/g, '');
  const petalId = `sunflower-petal-${uid}`;
  const centreId = `sunflower-centre-${uid}`;
  return (
    <svg viewBox="-32 -32 64 64" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={petalId} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#f97316" />
          <stop offset="55%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#fde047" />
        </linearGradient>
        <radialGradient id={centreId} cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#92400e" />
          <stop offset="58%" stopColor="#451a03" />
          <stop offset="100%" stopColor="#1c0a00" />
        </radialGradient>
      </defs>
      {OUTER_PETALS.map((angle) => (
        <path key={`outer-${angle}`} d="M0 -31 C5.5 -23 6 -14 0 -8.5 C-6 -14 -5.5 -23 0 -31 Z" fill={`url(#${petalId})`} stroke="#d97706" strokeWidth="0.7" strokeLinejoin="round" transform={`rotate(${angle})`} />
      ))}
      {INNER_PETALS.map((angle) => (
        <path key={`inner-${angle}`} d="M0 -25 C4.5 -18.5 4.8 -12 0 -8 C-4.8 -12 -4.5 -18.5 0 -25 Z" fill="#fbbf24" stroke="#ea580c" strokeWidth="0.55" strokeLinejoin="round" transform={`rotate(${angle})`} />
      ))}
      <circle r="12.5" fill={`url(#${centreId})`} stroke="#78350f" strokeWidth="1.4" />
      {SEEDS.map(([x, y]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="1.7" ry="2.4" fill="#f59e0b" opacity="0.75" transform={`rotate(${x * 4} ${x} ${y})`} />
      ))}
      <circle cx="-4" cy="-5" r="4.5" fill="#fff7ed" opacity="0.16" />
    </svg>
  );
}

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const isDark = resolvedTheme === 'dark';
  if (!mounted) {
    return <div className="h-10 w-[5.5rem] shrink-0 rounded-full bg-[#f3ead8] shadow-[inset_0_3px_8px_rgba(120,80,20,0.28)]" aria-hidden="true" />;
  }
  return (
    <button type="button" aria-label={isDark ? '切换到浅色模式' : '切换到深色模式'} aria-pressed={isDark} title={isDark ? '切换到浅色模式' : '切换到深色模式'} onClick={() => setTheme(isDark ? 'light' : 'dark')} className="group relative h-10 w-[5.5rem] shrink-0 cursor-pointer rounded-full outline-none transition-transform duration-300 hover:scale-[1.03] active:scale-95 focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 motion-reduce:transition-none">
      <span aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-full border transition-all duration-700 motion-reduce:transition-none" style={{ background: isDark ? 'linear-gradient(145deg,#111827,#1e293b 58%,#312e4b)' : 'linear-gradient(145deg,#fff8e7,#f3ead8 58%,#e8dcc2)', borderColor: isDark ? 'rgba(148,163,184,0.35)' : 'rgba(180,140,70,0.35)', boxShadow: isDark ? 'inset 0 4px 10px rgba(0,0,0,0.65),inset 0 -1px 2px rgba(255,255,255,0.14),0 2px 8px rgba(0,0,0,0.35)' : 'inset 0 4px 10px rgba(120,80,20,0.30),inset 0 -2px 3px rgba(255,255,255,0.9),0 2px 8px rgba(120,80,20,0.16)' }}>
        <svg viewBox="0 0 24 24" className="absolute left-2.5 top-1/2 h-5 w-5 -translate-y-1/2 text-amber-500 transition-opacity duration-500" style={{ opacity: isDark ? 0 : 0.85 }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4" fill="currentColor" stroke="none" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.5 4.5l1.4 1.4M18.1 18.1l1.4 1.4M19.5 4.5l-1.4 1.4M5.9 18.1l-1.4 1.4" /></svg>
        <svg viewBox="0 0 24 24" className="absolute right-2.5 top-1/2 h-5 w-5 -translate-y-1/2 text-amber-200 transition-opacity duration-500" style={{ opacity: isDark ? 0.95 : 0 }} fill="currentColor"><path d="M20.6 15.2A8.8 8.8 0 1 1 8.8 3.4a7.2 7.2 0 1 0 11.8 11.8Z" /><circle cx="18.5" cy="5" r="1" /><circle cx="21" cy="9" r="0.7" /></svg>
      </span>
      <span aria-hidden="true" className="absolute left-0 top-1/2 z-10 h-[54px] w-[54px] transition-all duration-700 ease-[cubic-bezier(0.34,1.45,0.64,1)] motion-reduce:transition-none" style={{ transform: `translate(${isDark ? -3 : 37}px,-50%) rotate(${isDark ? -165 : 18}deg) scale(${isDark ? 0.88 : 1})`, filter: isDark ? 'saturate(0.42) brightness(0.68) drop-shadow(0 5px 7px rgba(0,0,0,0.45))' : 'saturate(1.08) brightness(1.03) drop-shadow(0 5px 7px rgba(120,53,15,0.38))' }}>
        <Sunflower />
      </span>
    </button>
  );
}
