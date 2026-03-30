import { TrendingUp, Zap } from 'lucide-react';

import PromptComposer from '@/components/landing/PromptComposer';

const avatarColors = [
  'bg-red-400',
  'bg-green-400',
  'bg-blue-400',
  'bg-yellow-400',
  'bg-purple-400',
] as const;

const marketingPanels = [
  {
    eyebrow: 'Campaign system',
    icon: TrendingUp,
    title: 'Build a repeatable posting engine for your team.',
    copy: 'Turn founder notes, launch updates, and customer wins into a weekly stream of polished social assets.',
    stats: [
      { label: 'Templates ready', value: '36' },
      { label: 'Avg. approval time', value: '12 min' },
    ],
  },
  {
    eyebrow: 'Creative velocity',
    icon: Zap,
    title: 'Ship more ideas without slowing down the brand.',
    copy: 'Keep tone, hierarchy, and CTA structure consistent while testing new hooks for every audience segment.',
    stats: [
      { label: 'Draft variants', value: '18' },
      { label: 'Teams using it', value: '240+' },
    ],
  },
] as const;

function CarouselComposerPanel() {
  return (
    <article className='glass-panel-active mx-auto flex h-full w-[92%] min-h-[32rem] snap-center flex-col justify-between rounded-[2rem] p-6 sm:w-[88%] sm:p-8'>
      <div className='animate-fade-up mx-auto max-w-4xl text-center'>
        {/* <p className='mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-slate-400'>
          AI carousel creator
        </p> */}

        <h1 className='hero-title text-center text-slate-950'>
          <span className='block'>Stop designing.</span>
          <span className='hero-title-accent hero-gradient-text block pb-2.5'>
            Start posting.
          </span>
        </h1>

        <p className='hero-subtitle mx-auto mt-6 max-w-3xl text-center text-slate-500'>
          Turn ideas into high-performing LinkedIn and Instagram carousels
          instantly with AI. Professional design at the speed of thought.
        </p>
      </div>

      <PromptComposer />

      <div className='animate-fade-up-slow mt-8 flex items-center gap-4 text-sm font-semibold text-slate-400 max-md:justify-center'>
        <div className='flex -space-x-2'>
          {avatarColors.map((color, index) => (
            <span
              key={color}
              aria-hidden='true'
              className={`inline-flex size-8 rounded-full border-2 border-[#f7f8fe] ${color} ${
                index === avatarColors.length - 1
                  ? 'ring-4 ring-blue-100/70'
                  : ''
              }`}
            />
          ))}
        </div>
        <p>1,200+ carousels created</p>
      </div>
    </article>
  );
}

type MarketingPanelProps = {
  eyebrow: string;
  title: string;
  copy: string;
  stats: readonly { label: string; value: string }[];
  icon: typeof TrendingUp;
};

function MarketingPanel({
  eyebrow,
  title,
  copy,
  stats,
  icon: Icon,
}: MarketingPanelProps) {
  return (
    <article className='glass-panel-active mx-auto flex h-full w-[92%] min-h-[32rem] snap-center flex-col justify-between rounded-[2rem] p-6 sm:w-[88%] sm:p-8'>
      <div>
        <div className='flex items-center justify-between'>
          <p className='text-sm font-semibold uppercase tracking-[0.26em] text-slate-400'>
            {eyebrow}
          </p>
          <span className='inline-flex size-11 items-center justify-center rounded-2xl border border-white/70 bg-white/55 text-slate-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]'>
            <Icon className='size-5' />
          </span>
        </div>

        <h2 className='mt-8 max-w-sm text-[2rem] font-bold leading-[1.05] tracking-[-0.06em] text-slate-950'>
          {title}
        </h2>
        <p className='mt-5 max-w-md text-base leading-7 text-slate-500'>
          {copy}
        </p>
      </div>

      <div className='mt-10 space-y-4'>
        {stats.map((stat) => (
          <div
            key={stat.label}
            className='rounded-[1.5rem] border border-white/70 bg-white/55 px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]'
          >
            <p className='text-xs font-semibold uppercase tracking-[0.22em] text-slate-400'>
              {stat.label}
            </p>
            <p className='mt-2 text-3xl font-bold tracking-[-0.06em] text-slate-950'>
              {stat.value}
            </p>
          </div>
        ))}
      </div>
    </article>
  );
}

export default function LandingHero() {
  return (
    <section className='relative overflow-hidden py-14 sm:py-20'>
      <div className="absolute inset-0 bg-[url('/images/hero-bg.jpg')] bg-cover bg-center bg-no-repeat opacity-55" />
      {/* <div className='absolute inset-0 bg-[linear-gradient(180deg,rgba(247,248,254,0.68)_0%,rgba(247,248,254,0.82)_45%,rgba(247,248,254,0.94)_100%)]' /> */}
      {/* <div className='absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(circle_at_top,_rgba(90,111,222,0.16),_transparent_52%)]' /> */}

      <div className='layout relative'>
        {/* <div className='mb-8 flex items-center justify-between'>
          <div>
            <p className='text-sm font-semibold uppercase tracking-[0.28em] text-slate-400'>
              Hero carousel
            </p>
            <p className='mt-2 max-w-lg text-sm text-slate-500'>
              Three glass panels showing creation, campaign execution, and
              publishing velocity.
            </p>
          </div>

          <div className='hidden items-center gap-2 md:flex'>
            <span className='h-2.5 w-10 rounded-full bg-[linear-gradient(135deg,#4450b7_0%,#0a6494_100%)]' />
            <span className='size-2.5 rounded-full bg-slate-300' />
            <span className='size-2.5 rounded-full bg-slate-300' />
          </div>
        </div> */}

        <div className='carousel-track flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4'>
          <div className='w-full shrink-0'>
            <CarouselComposerPanel />
          </div>

          {marketingPanels.map((panel) => (
            <div key={panel.title} className='w-full shrink-0'>
              <MarketingPanel {...panel} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
