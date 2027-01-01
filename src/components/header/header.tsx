'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { GlassLayer } from '@/components/liquid-glass/glass-layer';
import NavLink from '@/components/header/nav-link';
import ThemeToggle from '@/components/theme-toggle';

const NAV_ITEMS = [
  { path: 'blog', name: 'Serendipity' },
  { path: 'about', name: 'About', url: 'https://two.199681.xyz' },
];

export default function Header() {
  const pathname = usePathname();
  const glass = pathname !== '/';

  return (
    <nav
      {...(glass ? { 'data-glass-host': '' } : {})}
      className="flex flex-col justify-between py-12 md:flex-row"
    >
      {glass ? <GlassLayer surface="frosted" swell={false} pull={false} floating /> : null}
      <Link href="/" className="self-start md:self-auto">
        <h1 className="text-3xl font-bold">Li Yong</h1>
      </Link>
      <div className="my-6 flex space-x-8 self-center md:my-0 md:self-auto">
        <ul className="flex space-x-8">
          {NAV_ITEMS.map((item) => (
            <li
              key={item.path}
              className="text-secondary hover:text-primary whitespace-nowrap py-2 text-lg font-medium transition-all duration-300"
            >
              {item.url ? (
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  {item.name}
                </a>
              ) : (
                <NavLink path={item.path}>{item.name}</NavLink>
              )}
            </li>
          ))}
        </ul>
        <div className={glass ? 'absolute right-4 top-4 md:static' : 'absolute right-[10vw] top-12 md:static'}>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
