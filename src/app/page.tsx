import React from 'react';

export default function HomePage() {
  return (
    <div>
      <h1 data-gallery-title className="mt-12 text-center text-3xl font-bold">Welcome To My Page</h1>
      <p className="text-center" style={{ color: '#ff0000' }}>
        和美好不期而遇❤️
      </p>
      <h2 className="mt-4 text-center text-2xl font-bold">Share Web 3.0</h2>
      <p className="text-center" style={{ color: '#008000' }}>
        热爱生活，知足常乐👻
      </p>
      <h2 className="mt-4 text-center text-2xl font-bold">Love Life</h2>
      <p className="text-center" style={{ color: '#0000ff' }}>
        昨天已经成为历史
      </p>
      <p className="text-center" style={{ color: '#0000ff' }}>
        明天却是个谜团
      </p>
      <p className="text-center" style={{ color: '#0000ff' }}>
        而今天是天赐的礼物
      </p>
      <p className="text-center" style={{ color: '#0000ff' }}>
        要像珍惜礼物那样珍惜今天
      </p>
      <p className="mt-6 text-center text-gray-500">
        <a href="/blog" className="hover:underline">
          Explore more →
        </a>
      </p>
      <footer className="mt-16 text-center text-sm text-gray-500">
        © 2023-2026 Li Yong. All rights reserved.
      </footer>
    </div>
  );
}
