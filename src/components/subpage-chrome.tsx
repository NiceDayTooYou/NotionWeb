'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

import { GlassSurfaceProvider } from '@/components/liquid-glass/glass-surface';

export default function SubpageChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    document.body.classList.toggle('subpage-glass', !isHome);
    return () => document.body.classList.remove('subpage-glass');
  }, [isHome]);

  if (isHome) {
    return <>{children}</>;
  }

  return (
    <GlassSurfaceProvider surface="frosted">
      <div className="subpage-field" aria-hidden="true">
        <span className="subpage-blob subpage-blob-a" />
        <span className="subpage-blob subpage-blob-b" />
        <span className="subpage-blob subpage-blob-c" />
        <span className="subpage-blob subpage-blob-d" />
      </div>
      {children}
    </GlassSurfaceProvider>
  );
}
