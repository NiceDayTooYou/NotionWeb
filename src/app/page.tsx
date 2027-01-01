const HANDWRITING = "'Caveat', 'LXGW WenKai Screen', 'KaiTi', cursive";
const STAGGER_MS = 38;
const BOUNCE_MS = 540;

type Line = {
  text: string;
  tag: 'h1' | 'h2' | 'p';
  className: string;
  muted?: boolean;
};

const LINES: Line[] = [
  { text: 'Welcome To My Page', tag: 'h1', className: 'mt-12 text-center text-5xl font-bold leading-tight sm:text-7xl' },
  { text: '和美好不期而遇❤️', tag: 'p', className: 'text-center text-2xl leading-snug sm:text-3xl', muted: true },
  { text: 'About Me', tag: 'h2', className: 'mt-5 text-center text-4xl font-bold sm:text-5xl' },
  { text: '热爱生活，知足常乐👻', tag: 'p', className: 'text-center text-2xl leading-snug sm:text-3xl', muted: true },
  { text: 'My Motto', tag: 'h2', className: 'mt-5 text-center text-4xl font-bold sm:text-5xl' },
  { text: '昨天已经成为历史', tag: 'p', className: 'text-center text-2xl leading-snug sm:text-3xl', muted: true },
  { text: '明天却是个谜团', tag: 'p', className: 'text-center text-2xl leading-snug sm:text-3xl', muted: true },
  { text: '而今天是天赐的礼物', tag: 'p', className: 'text-center text-2xl leading-snug sm:text-3xl', muted: true },
  { text: '要像珍惜礼物那样珍惜今天', tag: 'p', className: 'text-center text-2xl leading-snug sm:text-3xl', muted: true },
];

type Token = { kind: 'word' | 'space' | 'cluster'; chars: string[] };

function graphemes(text: string): string[] {
  if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
    return Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(text), (part) => part.segment);
  }
  return Array.from(text);
}

function tokenize(text: string): Token[] {
  const parts = graphemes(text);
  const tokens: Token[] = [];
  let i = 0;

  while (i < parts.length) {
    const part = parts[i];
    if (part === ' ') {
      tokens.push({ kind: 'space', chars: [' '] });
      i += 1;
      continue;
    }

    if (/^[A-Za-z0-9]$/.test(part)) {
      const chars = [part];
      i += 1;
      while (i < parts.length && /^[A-Za-z0-9'’-]$/.test(parts[i])) {
        chars.push(parts[i]);
        i += 1;
      }
      tokens.push({ kind: 'word', chars });
      continue;
    }

    const chars = [part];
    i += 1;
    while (i < parts.length && /^[，。！？、：；,.!?]$/.test(parts[i])) {
      chars.push(parts[i]);
      i += 1;
    }
    tokens.push({ kind: 'cluster', chars });
  }

  return tokens;
}

function countChars(text: string) {
  return graphemes(text).length;
}

export default function HomePage() {
  const totalChars = LINES.reduce((sum, line) => sum + countChars(line.text), 0);
  const exploreDelay = Math.max(0, (totalChars - 1) * STAGGER_MS + BOUNCE_MS + 80);
  let charIndex = 0;

  return (
    <div className="home-intro relative overflow-x-hidden px-2" style={{ fontFamily: HANDWRITING }}>
      {LINES.map((line) => {
        const Tag = line.tag;
        const tokens = tokenize(line.text);
        return (
          <Tag
            key={line.text}
            {...(line.tag === 'h1' ? { 'data-handwriting-title': true } : {})}
            className={`${line.className}${line.muted ? ' home-intro-muted' : ''}`}
            aria-label={line.text}
          >
            {tokens.map((token, tokenIndex) => {
              if (token.kind === 'space') {
                const index = charIndex;
                charIndex += 1;
                return (
                  <span
                    key={`space-${tokenIndex}-${index}`}
                    aria-hidden="true"
                    className="home-bounce-char home-bounce-space"
                    style={{ animationDelay: `${index * STAGGER_MS}ms` }}
                  >
                    {' '}
                  </span>
                );
              }

              const chars = token.chars.map((ch) => {
                const index = charIndex;
                charIndex += 1;
                return (
                  <span
                    key={`${index}-${ch}`}
                    aria-hidden="true"
                    className="home-bounce-char"
                    style={{ animationDelay: `${index * STAGGER_MS}ms` }}
                  >
                    {ch}
                  </span>
                );
              });

              return (
                <span
                  key={`${token.kind}-${tokenIndex}`}
                  className={token.kind === 'word' ? 'home-bounce-word' : 'home-bounce-cluster'}
                >
                  {chars}
                </span>
              );
            })}
          </Tag>
        );
      })}
      <p
        className="home-explore mt-6 text-center text-3xl text-gray-500 dark:text-stone-300"
        style={{ animationDelay: `${exploreDelay}ms` }}
      >
        <a href="/blog" className="hover:underline">
          Explore more →
        </a>
      </p>
    </div>
  );
}
