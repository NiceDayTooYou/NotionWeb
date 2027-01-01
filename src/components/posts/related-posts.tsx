'use client';

import { useState } from 'react';

import { GlassControl } from '@/components/glass-host';
import PostCard from '@/components/posts/post-card';
import { Post } from '@/types/post';

const INITIAL_NUM_POSTS = 6;
const ADDITIONAL_NUM_POSTS = 6;

export default function RelatedPosts({ posts }: { posts: Post[] }) {
  const [numPosts, setNumPosts] = useState(INITIAL_NUM_POSTS);

  const handleLoadMore = () => {
    setNumPosts((prevNumPosts) => prevNumPosts + ADDITIONAL_NUM_POSTS);
  };

  if (posts.length === 0) {
    return null;
  }

  return (
    <section className="mt-10 flex flex-col gap-6">
      <h2 className="text-3xl font-bold">Related Posts</h2>
      <ul className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
        {posts.slice(0, numPosts).map((post) => (
          <li key={post.slug}>
            <PostCard post={post} />
          </li>
        ))}
      </ul>
      {numPosts < posts.length && (
        <GlassControl
          onClick={handleLoadMore}
          className="glass-control mt-4 self-center"
        >
          Load More
        </GlassControl>
      )}
    </section>
  );
}
