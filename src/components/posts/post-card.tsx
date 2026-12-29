'use client';

import Image from 'next/image';
import Link from 'next/link';

import CategoryList from '@/components/category-list';
import { Post } from '@/types/post';

export default function PostCard({
  post: { slug, title, date, cover, categories, blurUrl },
}: {
  post: Post;
}) {
  return (
    <Link href={`/blog/${slug}`}>
      <article className="gallery-card mx-auto flex max-w-[25rem] flex-col overflow-hidden rounded-xl bg-card shadow-md">
        <div className="gallery-cover relative h-60">
          <Image
            src={cover}
            alt="cover image"
            fill
            style={{ objectFit: 'cover' }}
            placeholder="blur"
            blurDataURL={blurUrl}
          />
        </div>
        <div className="flex flex-1 flex-col justify-between gap-4 p-5">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-bold leading-tight">{title}</h2>
            <time className="text-tertiary text-sm">
              {new Date(date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
          </div>
          <CategoryList categories={categories} />
        </div>
      </article>
    </Link>
  );
}
