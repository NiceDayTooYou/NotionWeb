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

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  trail: number;
  branch: boolean;
};

function isDarkTheme() {
  return document.documentElement.classList.contains('dark');
}

function drawSparkler(
  ctx: CanvasRenderingContext2D,
  tipX: number,
  tipY: number,
  now: number,
  dark: boolean,
  opacity: number
) {
  const length = window.innerWidth < 640 ? 78 : 104;
  const angle = -0.92;
  const handleX = tipX + Math.cos(angle) * length;
  const handleY = tipY + Math.sin(angle) * length;
  const coatStart = 0.28;
  const coatX = tipX + Math.cos(angle) * length * coatStart;
  const coatY = tipY + Math.sin(angle) * length * coatStart;
  const flicker = 0.82 + Math.sin(now / 42) * 0.12 + Math.sin(now / 17) * 0.06;

  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.lineCap = 'round';

  const glow = ctx.createRadialGradient(tipX, tipY, 0, tipX, tipY, dark ? 34 : 28);
  if (dark) {
    glow.addColorStop(0, `rgba(255, 244, 196, ${0.95 * flicker})`);
    glow.addColorStop(0.28, `rgba(255, 186, 64, ${0.55 * flicker})`);
    glow.addColorStop(1, 'rgba(255, 140, 32, 0)');
  } else {
    glow.addColorStop(0, `rgba(255, 236, 170, ${0.9 * flicker})`);
    glow.addColorStop(0.32, `rgba(217, 119, 6, ${0.42 * flicker})`);
    glow.addColorStop(1, 'rgba(180, 83, 9, 0)');
  }
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(tipX, tipY, dark ? 34 : 28, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = dark ? '#e7e5e4' : '#57534e';
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.moveTo(coatX, coatY);
  ctx.lineTo(handleX, handleY);
  ctx.stroke();
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(coatX, coatY - 0.5);
  ctx.lineTo(handleX, handleY - 0.5);
  ctx.stroke();

  ctx.strokeStyle = dark ? '#292524' : '#1c1917';
  ctx.lineWidth = window.innerWidth < 640 ? 5.4 : 6.6;
  ctx.beginPath();
  ctx.moveTo(tipX + Math.cos(angle) * 8, tipY + Math.sin(angle) * 8);
  ctx.lineTo(coatX, coatY);
  ctx.stroke();
  ctx.strokeStyle = dark ? '#57534e' : '#44403c';
  ctx.lineWidth = window.innerWidth < 640 ? 2.2 : 2.8;
  ctx.beginPath();
  ctx.moveTo(tipX + Math.cos(angle) * 8, tipY + Math.sin(angle) * 8);
  ctx.lineTo(coatX, coatY);
  ctx.stroke();

  ctx.fillStyle = dark ? '#a8a29e' : '#292524';
  for (let i = 0; i < 12; i += 1) {
    const t = 0.07 + i * 0.016;
    const px = tipX + Math.cos(angle) * length * t + Math.sin(angle) * ((i % 2) * 1.8 - 0.9);
    const py = tipY + Math.sin(angle) * length * t - Math.cos(angle) * ((i % 2) * 1.8 - 0.9);
    ctx.beginPath();
    ctx.arc(px, py, 0.85, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = dark ? '#fff7d6' : '#fff7ed';
  ctx.beginPath();
  ctx.arc(tipX, tipY, 3.6 + flicker, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = dark ? '#fbbf24' : '#c2410c';
  ctx.beginPath();
  ctx.arc(tipX, tipY, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export default function HomePage() {
  const total = useMemo(() => LINES.reduce((sum, line) => sum + Array.from(line.text).length, 0), []);
  const durations = useMemo(() => LINES.flatMap((line) => Array.from(line.text).map((ch) => (ch === ' ' ? line.perChar * 0.45 : line.perChar))), []);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const charRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const tipRef = useRef({ x: 0, y: 0, active: false, opacity: 0 });

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setProgress(total);
      setDone(true);
      return;
    }

    let writeRaf = 0;
    let sparkRaf = 0;
    let cancelled = false;
    const sparks: Spark[] = [];
    let lastSpark = 0;

    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = container.clientWidth;
      const height = container.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const placeTip = (value: number) => {
      const container = containerRef.current;
      if (!container) return;
      if (value >= total) {
        tipRef.current = {
          x: container.clientWidth * 0.72,
          y: container.clientHeight * 0.78,
          active: false,
          opacity: 0.9,
        };
        return;
      }
      const index = Math.min(Math.floor(value), total - 1);
      const el = charRefs.current[index];
      if (!el) return;
      const box = container.getBoundingClientRect();
      const rect = el.getBoundingClientRect();
      const frac = value - index;
      tipRef.current = {
        x: rect.left - box.left + rect.width * Math.max(0.08, frac),
        y: rect.bottom - box.top - rect.height * 0.18,
        active: true,
        opacity: 1,
      };
    };

    const emitSparks = (now: number) => {
      const tip = tipRef.current;
      if (!tip.active || now - lastSpark < 16) return;
      lastSpark = now;
      const count = 3 + Math.floor(Math.random() * 3);
      for (let i = 0; i < count; i += 1) {
        const angle = -Math.PI * 0.15 + (Math.random() - 0.5) * 2.4;
        const speed = 40 + Math.random() * 150;
        sparks.push({
          x: tip.x + (Math.random() - 0.5) * 3,
          y: tip.y + (Math.random() - 0.5) * 3,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 30,
          life: 0,
          maxLife: 0.28 + Math.random() * 0.42,
          size: 0.8 + Math.random() * 1.8,
          trail: 8 + Math.random() * 14,
          branch: Math.random() > 0.72,
        });
      }
      if (sparks.length > 140) sparks.splice(0, sparks.length - 140);
    };

    const drawSparks = (dt: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (!canvas || !ctx) return;
      const dark = isDarkTheme();
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      const tip = tipRef.current;
      if (tip.opacity > 0.02) drawSparkler(ctx, tip.x, tip.y, performance.now(), dark, tip.opacity);

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const spark = sparks[i];
        spark.life += dt;
        spark.vy += 220 * dt;
        spark.vx *= 0.985;
        spark.x += spark.vx * dt;
        spark.y += spark.vy * dt;
        const fade = 1 - spark.life / spark.maxLife;
        if (fade <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        const tailX = spark.x - spark.vx * 0.018 * spark.trail;
        const tailY = spark.y - spark.vy * 0.018 * spark.trail;
        ctx.save();
        ctx.globalAlpha = Math.max(0, fade);
        ctx.lineCap = 'round';
        ctx.strokeStyle = dark
          ? `rgba(255, ${186 + Math.floor(fade * 50)}, 72, ${0.98 * fade})`
          : `rgba(${154 + Math.floor(fade * 30)}, ${52 + Math.floor(fade * 20)}, 8, ${0.96 * fade})`;
        ctx.lineWidth = spark.size + (dark ? 0.2 : 0.45);
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(spark.x, spark.y);
        ctx.stroke();
        ctx.fillStyle = dark ? '#fff4c2' : '#7c2d12';
        ctx.beginPath();
        ctx.arc(spark.x, spark.y, spark.size * 0.7, 0, Math.PI * 2);
        ctx.fill();
        if (spark.branch && fade > 0.45) {
          ctx.strokeStyle = dark ? 'rgba(255, 214, 120, 0.8)' : 'rgba(180, 83, 9, 0.85)';
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(spark.x, spark.y);
          ctx.lineTo(spark.x + spark.vy * 0.012, spark.y - spark.vx * 0.012);
          ctx.stroke();
        }
        ctx.restore();
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let lastFrame = performance.now();
    let writing = true;
    const sparkLoop = (now: number) => {
      if (cancelled) return;
      const dt = Math.min(0.033, (now - lastFrame) / 1000);
      lastFrame = now;
      emitSparks(now);
      if (!writing && tipRef.current.opacity > 0) {
        tipRef.current.opacity = Math.max(0, tipRef.current.opacity - dt * 0.7);
      }
      drawSparks(dt);
      if (writing || tipRef.current.opacity > 0 || sparks.length) sparkRaf = requestAnimationFrame(sparkLoop);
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
          if (elapsed < acc + durations[i]) {
            value = i + (elapsed - acc) / durations[i];
            break;
          }
          acc += durations[i];
        }
        setProgress(value);
        placeTip(value);
        if (elapsed < totalMs) writeRaf = requestAnimationFrame(tick);
        else {
          setProgress(total);
          setDone(true);
          writing = false;
          placeTip(total);
        }
      };
      writeRaf = requestAnimationFrame(tick);
      sparkRaf = requestAnimationFrame(sparkLoop);
    };

    Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 750))]).then(() => {
      resizeCanvas();
      start();
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(writeRaf);
      cancelAnimationFrame(sparkRaf);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [durations, total]);

  let offset = 0;
  return (
    <div ref={containerRef} className="relative overflow-x-hidden px-2" style={{ fontFamily: HANDWRITING }}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&display=swap" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lxgw-wenkai-screen-webfont@1.7.0/lxgwwenkaiscreen.css" />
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
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      />
      <p className="mt-6 text-center text-3xl text-gray-500 transition-opacity duration-700" style={{ opacity: done ? 1 : 0, pointerEvents: done ? 'auto' : 'none' }}>
        <a href="/blog" className="hover:underline">Explore more →</a>
      </p>
    </div>
  );
}
