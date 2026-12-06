import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '@/utils/formatters';

export interface DropdownOption<T extends string = string> {
  value: T;
  label: string;
  description?: string;
  icon?: React.ReactNode;
}

interface DropdownProps<T extends string = string> {
  value?: T;
  options: DropdownOption<T>[];
  onChange: (value: T) => void;
  placeholder?: string;
  trigger?: React.ReactNode;
  align?: 'left' | 'right';
  className?: string;
}

export function Dropdown<T extends string = string>({
  value,
  options,
  onChange,
  placeholder = 'Select',
  trigger,
  align = 'left',
  className,
}: DropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const selected = options.find((o) => o.value === value);

  return (
    <div ref={ref} className={cn('relative inline-block', className)}>
      {trigger ? (
        <div onClick={() => setOpen((o) => !o)} className="cursor-pointer">
          {trigger}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="h-10 px-3.5 rounded-[var(--radius-md)] bg-[var(--color-bg-elevated)] border border-[var(--color-border-strong)] hover:border-[var(--color-text-secondary)] text-sm text-[var(--color-text-primary)] inline-flex items-center justify-between gap-2.5 min-w-[160px] transition-colors cursor-pointer"
        >
          <span className="truncate">{selected?.label ?? placeholder}</span>
          <ChevronDown
            className={cn(
              'w-4 h-4 text-[var(--color-text-secondary)] transition-transform',
              open && 'rotate-180'
            )}
          />
        </button>
      )}

      {open && (
        <div
          className={cn(
            'absolute z-[var(--z-dropdown)] mt-1.5 min-w-[210px] rounded-[var(--radius-md)] bg-[var(--color-bg-elevated)] border border-[var(--color-border)] shadow-[var(--shadow-md)] py-1.5',
            align === 'right' ? 'right-0' : 'left-0'
          )}
          role="menu"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="menuitem"
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={cn(
                  'w-full px-3.5 py-2 text-left text-sm flex items-start justify-between gap-2 transition-colors cursor-pointer',
                  isSelected
                    ? 'bg-[var(--color-accent-soft)] text-[var(--color-accent-active)] font-medium'
                    : 'text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]'
                )}
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  {opt.icon && <span className="mt-0.5 shrink-0">{opt.icon}</span>}
                  <div className="min-w-0">
                    <div className="truncate">{opt.label}</div>
                    {opt.description && (
                      <div className="text-xs text-[var(--color-text-secondary)] mt-0.5">
                        {opt.description}
                      </div>
                    )}
                  </div>
                </div>
                {isSelected && <Check className="w-4 h-4 shrink-0 text-[var(--color-accent)] mt-0.5" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
