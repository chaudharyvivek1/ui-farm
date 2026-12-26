'use client';

import * as React from 'react';

import { cx, vars, toneVar, type Size } from '@/lib/ui/props';

export type CheckboxTone =
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger';

/* Box, tick and dash scale together. */
const sizes: Record<Size, { box: string; icon: string }> = {
  sm: { box: '1rem', icon: '0.625rem' },
  md: { box: '1.125rem', icon: '0.75rem' },
  lg: { box: '1.375rem', icon: '0.875rem' },
};

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string;
  description?: string;
  /** Renders an indeterminate dash instead of a tick. */
  indeterminate?: boolean;
  /** Box size. */
  size?: Size;
  /** Colour when checked or indeterminate. */
  tone?: CheckboxTone;
}

export function Checkbox({
  label,
  description,
  indeterminate = false,
  size = 'md',
  tone = 'primary',
  className = '',
  style,
  id,
  ...props
}: CheckboxProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const ref = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <div className={cx('flex items-start gap-3', className)}>
      <span className="relative mt-0.5 inline-flex">
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          className="peer size-[var(--cb-size)] cursor-pointer appearance-none rounded-md border border-[var(--border)] bg-[var(--surface)] transition-colors checked:border-[var(--cb-tone)] checked:bg-[var(--cb-tone)] indeterminate:border-[var(--cb-tone)] indeterminate:bg-[var(--cb-tone)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:cursor-not-allowed disabled:opacity-50"
          style={vars({
            '--cb-size': sizes[size].box,
            '--cb-icon': sizes[size].icon,
            '--cb-tone': toneVar(tone),
            '--cb-fg': 'var(--primary-foreground)',
            ...(style as Record<string, string>),
          })}
          {...props}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute left-1/2 top-1/2 size-[var(--cb-icon)] -translate-x-1/2 -translate-y-1/2 stroke-[var(--cb-fg)] opacity-0 peer-checked:opacity-100 peer-indeterminate:opacity-0"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-0.5 w-[var(--cb-icon)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--cb-fg)] opacity-0 peer-indeterminate:opacity-100"
        />
      </span>

      {label || description ? (
        <label htmlFor={inputId} className="cursor-pointer space-y-0.5">
          {label ? (
            <span className="block text-sm font-medium text-[var(--foreground)]">
              {label}
            </span>
          ) : null}
          {description ? (
            <span className="block text-xs leading-relaxed text-[var(--muted)]">
              {description}
            </span>
          ) : null}
        </label>
      ) : null}
    </div>
  );
}

export default Checkbox;
