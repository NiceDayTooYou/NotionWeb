import { GlassCard } from '@/components/liquid-glass/glass-card';

export const metadata = {
  title: 'Li Yong',
  description: 'This is about page.',
};

export default function AboutPage() {
  return (
    <div className="mx-auto mt-12 max-w-xl px-2 text-center">
      <GlassCard
        tintAmount="tinted"
        className="glass-card-fallback rounded-[1.4rem] px-6 py-10"
      >
        <a href="https://two.199681.xyz" className="block text-3xl font-bold">
          About
        </a>
      </GlassCard>
    </div>
  );
}
