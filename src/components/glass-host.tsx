'use client';

import {
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from 'react';

import { GlassLayer } from '@/components/liquid-glass/glass-layer';

type GlassHostProps = {
  children: ReactNode;
  className?: string;
  swell?: boolean;
  pull?: boolean;
};

export function GlassPanel({
  children,
  className = '',
  swell = false,
  ...rest
}: GlassHostProps & HTMLAttributes<HTMLDivElement>) {
  return (
    <div data-glass-host="" className={className} {...rest}>
      <GlassLayer surface="frosted" swell={swell} pull={false} />
      {children}
    </div>
  );
}

export function GlassControl({
  children,
  className = '',
  swell = true,
  pull = false,
  type = 'button',
  ...rest
}: GlassHostProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      data-glass-host=""
      type={type}
      className={className}
      {...rest}
    >
      <GlassLayer surface="hybrid" swell={swell} pull={pull} />
      {children}
    </button>
  );
}
