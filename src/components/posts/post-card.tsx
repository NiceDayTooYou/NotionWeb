'use client';

import Image from 'next/image';
import Link from 'next/link';

import CategoryList from '@/components/category-list';
import { GlassCard } from '@/components/liquid-glass/glass-card';
import { Post } from '@/types/post';

export default function PostCard({
  post: { slug, title, date, cover, categories, blurUrl },
}: {
  post: Post;
}) {
  return (
    <Link href={`/blog/${slug}`} className="block">
      <GlassCard
        tintAmount="tinted"
        className="gallery-card glass-card-fallback mx-auto flex max-w-[25rem] flex-col overflow-hidden rounded-[1.4rem]"
      >
        <div className="gallery-cover relative h-60">
          {cover ? (
            <Image
              src={cover}
              alt=""
              fill
              style={{ objectFit: 'cover' }}
              placeholder={blurUrl ? 'blur' : 'empty'}
              blurDataURL={blurUrl || undefined}
            />
          ) : (
            <div className="h-full w-full bg-white/40 dark:bg-white/10" />
          )}
        </div>
        <div className="relative z-[1] flex flex-1 flex-col justify-between gap-4 p-5">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-bold leading-tight">{title}</h2>
            <time className="text-sm opacity-70">
              {new Date(date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
          </div>
          <CategoryList categories={categories} />
        </div>
      </GlassCard>
    </Link>
  );
}
