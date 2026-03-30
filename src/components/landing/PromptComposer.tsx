'use client';

import { Sparkles } from 'lucide-react';
import * as React from 'react';

import PromptDropdown from '@/components/landing/PromptDropdown';

const promptLines = [
  'How we scaled from $0 to $1M ARR in 12 months.',
  'Turn one founder story into a LinkedIn carousel.',
  'Create an Instagram carousel about product-market fit.',
] as const;

const promptSelectors = [
  {
    label: 'Slides',
    options: ['3 slides', '5 slides', '8 slides'],
    selected: '8 slides',
  },
  {
    label: 'Channel',
    options: ['LinkedIn', 'Instagram'],
    selected: 'LinkedIn',
  },
] as const;

export default function PromptComposer() {
  const [prompt, setPrompt] = React.useState('');
  const [activeLineIndex, setActiveLineIndex] = React.useState(0);
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [hasInteracted, setHasInteracted] = React.useState(false);
  const [hasClearedAutofill, setHasClearedAutofill] = React.useState(false);
  const [isGenerating, setIsGenerating] = React.useState(false);

  React.useEffect(() => {
    if (hasInteracted) return;

    const currentLine = promptLines[activeLineIndex];
    const isFullyTyped = prompt === currentLine;
    const isFullyDeleted = prompt.length === 0;

    const timeout = window.setTimeout(
      () => {
        if (!isDeleting && !isFullyTyped) {
          setPrompt(currentLine.slice(0, prompt.length + 1));
          return;
        }

        if (!isDeleting && isFullyTyped) {
          setIsDeleting(true);
          return;
        }

        if (isDeleting && !isFullyDeleted) {
          setPrompt(currentLine.slice(0, prompt.length - 1));
          return;
        }

        setIsDeleting(false);
        setActiveLineIndex((index) => (index + 1) % promptLines.length);
      },
      !isDeleting && isFullyTyped ? 1400 : isDeleting ? 24 : 38
    );

    return () => {
      window.clearTimeout(timeout);
    };
  }, [activeLineIndex, hasInteracted, isDeleting, prompt]);

  function handleFirstInteraction() {
    if (hasInteracted) return;

    setHasInteracted(true);

    if (!hasClearedAutofill) {
      setPrompt('');
      setHasClearedAutofill(true);
    }
  }

  React.useEffect(() => {
    if (!isGenerating) return;

    const timer = window.setTimeout(() => {
      setIsGenerating(false);
    }, 1400);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isGenerating]);

  return (
    <div className='mt-10 rounded-[1.75rem] border border-white/70 bg-white/60 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur sm:p-5'>
      <div className='rounded-[1.4rem] border border-slate-100/70 bg-white/70 px-5 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] sm:px-7 sm:py-6'>
        <label className='block' htmlFor='carousel-prompt'>
          <textarea
            id='carousel-prompt'
            rows={2}
            value={prompt}
            onChange={(event) => {
              handleFirstInteraction();
              setPrompt(event.target.value);
            }}
            onFocus={handleFirstInteraction}
            placeholder='Describe the carousel you want to create'
            className='min-h-24 w-full resize-none overflow-hidden border-0 bg-transparent text-left text-lg font-medium tracking-[-0.04em] text-slate-400 outline-none ring-0 focus:border-0 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 placeholder:text-slate-300 sm:min-h-28 sm:text-[1.65rem]'
          />
        </label>

        <div className='mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between'>
          <div className='flex flex-wrap items-center gap-2.5'>
            {promptSelectors.map((selector) => (
              <PromptDropdown
                key={selector.label}
                ariaLabel={selector.label}
                defaultValue={selector.selected}
                options={selector.options}
              />
            ))}
          </div>

          <button
            type='button'
            onClick={() => setIsGenerating(true)}
            disabled={isGenerating}
            className='inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#5d63db,#5368e1)] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_34px_rgba(91,99,217,0.34)] transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-90'
          >
            <Sparkles className='size-4' strokeWidth={2.3} />
            {isGenerating ? 'Generating...' : 'Create my carousel'}
          </button>
        </div>
      </div>
    </div>
  );
}
