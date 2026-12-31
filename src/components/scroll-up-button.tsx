'use client';

import { IoMdArrowRoundUp } from 'react-icons/io';

import { GlassLayer } from '@/components/liquid-glass/glass-layer';
import useScroll from '@/hooks/use-scroll';

export default function ScrollUpButton() {
  const { show, buttonRef } = useScroll();

  return (
    <button
      ref={buttonRef}
      type="button"
      data-glass-host=""
      aria-label="Back to top"
      className={`scroll-up-glass flex cursor-pointer items-center justify-center text-2xl ${
        !show && 'hidden'
      }`}
    >
      <GlassLayer surface="hybrid" swell pull={false} />
      <IoMdArrowRoundUp />
    </button>
  );
}
