'use client';

import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';

export default function NavLink({
  path,
  children,
}: {
  path: string;
  children: React.ReactNode;
}) {
  const segment = useSelectedLayoutSegment();
  const isActive = path.split('?')[0] === segment;

  return (
    <Link href={`/${path}`} className={`group ${isActive ? 'text-primary' : 'text-tertiary'}`}>
      {children}
      <span
        className={`gallery-nav-underline block h-0.5 origin-left scale-x-0 bg-black group-hover:scale-x-100 dark:bg-white ${
          isActive && 'scale-x-100'
        }`}
      ></span>
    </Link>
  );
}
