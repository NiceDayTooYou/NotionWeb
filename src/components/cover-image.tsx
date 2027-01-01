'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function CoverImage({
  src,
  alt,
  blurUrl,
  fit = 'cover',
}: {
  src: string;
  alt: string;
  blurUrl?: string;
  fit?: 'cover' | 'contain';
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <div className="h-full w-full bg-white/40 dark:bg-white/10" aria-hidden="true" />;
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      style={{ objectFit: fit }}
      placeholder={blurUrl ? 'blur' : 'empty'}
      blurDataURL={blurUrl || undefined}
      onError={() => setFailed(true)}
    />
  );
}
