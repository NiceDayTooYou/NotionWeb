import 'katex/dist/katex.min.css';
import 'prismjs/themes/prism-tomorrow.css';
import 'react-notion-x/src/styles.css';

import Header from '@/components/header/header';
import Provider from '@/components/provider';
import ScrollUpButton from '@/components/scroll-up-button';
import GalleryEffects from '@/components/gallery-effects';
import SubpageChrome from '@/components/subpage-chrome';
import '@/styles/globals.css';
import '@/styles/paginate.css';
import '@/styles/handwriting.css';
import '@/styles/subpages.css';

export const metadata = {
  title: {
    default: 'Li Yong',
    template: 'Li Yong',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="text-primary bg-primary relative flex min-h-screen flex-col overflow-x-hidden">
        <Provider>
          <SubpageChrome>
            <GalleryEffects />
            <Header />
            <main className="w-full flex-1">{children}</main>
            <ScrollUpButton />
          </SubpageChrome>
        </Provider>
      </body>
    </html>
  );
}
