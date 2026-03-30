'use client';

import { ChevronDown } from 'lucide-react';
import * as React from 'react';
import { createPortal } from 'react-dom';
import { IconType } from 'react-icons';
import { FaInstagram, FaLinkedinIn } from 'react-icons/fa6';

import { cn } from '@/lib/utils';

type PromptDropdownProps = {
  ariaLabel: string;
  defaultValue: string;
  options: readonly string[];
  className?: string;
};

const optionIcons: Record<string, IconType> = {
  Instagram: FaInstagram,
  LinkedIn: FaLinkedinIn,
};

function getOptionIcon(option: string) {
  return optionIcons[option];
}

export default function PromptDropdown({
  ariaLabel,
  defaultValue,
  options,
  className,
}: PromptDropdownProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [selected, setSelected] = React.useState(defaultValue);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const menuRef = React.useRef<HTMLDivElement>(null);
  const [menuPosition, setMenuPosition] = React.useState<{
    left: number;
    top: number;
    width: number;
  } | null>(null);

  React.useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      const target = event.target as Node;

      if (
        !rootRef.current?.contains(target) &&
        !menuRef.current?.contains(target)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handlePointerDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, []);

  React.useEffect(() => {
    if (!isOpen) return;

    function updateMenuPosition() {
      const rect = buttonRef.current?.getBoundingClientRect();
      if (!rect) return;

      setMenuPosition({
        left: rect.left,
        top: rect.bottom + 8,
        width: rect.width,
      });
    }

    updateMenuPosition();

    window.addEventListener('resize', updateMenuPosition);
    window.addEventListener('scroll', updateMenuPosition, true);

    return () => {
      window.removeEventListener('resize', updateMenuPosition);
      window.removeEventListener('scroll', updateMenuPosition, true);
    };
  }, [isOpen]);

  const SelectedIcon = getOptionIcon(selected);

  return (
    <div ref={rootRef} className={cn('relative', className)}>
      <button
        ref={buttonRef}
        type='button'
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-haspopup='listbox'
        onClick={() => setIsOpen((open) => !open)}
        className={cn(
          'inline-flex min-w-[6rem] items-center gap-1.5 rounded-full',
          'border-[1px] border-slate-300 px-3 py-1.5 text-[0.74rem] font-semibold tracking-[-0.01em] text-slate-700',
          'shadow-[inset_0_1px_0_rgba(255,255,255,0.82)] backdrop-blur-sm',
          'transition-colors duration-200 hover:bg-[rgba(68,80,183,0.12)]'
        )}
      >
        {SelectedIcon ? (
          <span className='inline-flex size-3.5 items-center justify-center text-[0.72rem] text-[#4450B7]'>
            <SelectedIcon />
          </span>
        ) : null}
        <span>{selected}</span>
        <ChevronDown
          className={cn(
            'ml-auto size-3 text-slate-400 transition-transform duration-200',
            isOpen && 'rotate-180'
          )}
        />
      </button>

      {isOpen && menuPosition
        ? createPortal(
            <div
              ref={menuRef}
              role='listbox'
              aria-label={ariaLabel}
              className={cn(
                'fixed z-[9999] overflow-hidden rounded-[1rem]',
                'border border-[rgba(68,80,183,0.12)] bg-[rgba(247,248,254,0.96)] p-1 shadow-[0_18px_36px_rgba(68,80,183,0.16)] backdrop-blur-xl'
              )}
              style={{
                left: menuPosition.left,
                top: menuPosition.top,
                width: menuPosition.width,
              }}
            >
              {options.map((option) => {
                const isSelected = option === selected;
                const OptionIcon = getOptionIcon(option);

                return (
                  <button
                    key={option}
                    type='button'
                    role='option'
                    aria-selected={isSelected}
                    onClick={() => {
                      setSelected(option);
                      setIsOpen(false);
                    }}
                    className={cn(
                      'flex w-full items-center gap-2 rounded-[0.8rem] px-3 py-2 text-left text-[0.74rem] font-medium',
                      isSelected
                        ? 'bg-[linear-gradient(135deg,#4450B7,#0A6494)] text-white'
                        : 'text-slate-700 transition-colors duration-200 hover:bg-[rgba(68,80,183,0.08)]'
                    )}
                  >
                    {OptionIcon ? (
                      <span className='inline-flex size-3.5 items-center justify-center text-[0.72rem]'>
                        <OptionIcon />
                      </span>
                    ) : null}
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
