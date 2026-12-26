import * as React from 'react';

import { cx, vars, radiusOf, type Radius } from '@/lib/ui/props';

export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Paints the field in the error state and sets aria-invalid. */
  invalid?: boolean;
  /** Control height and text size. */
  size?: InputSize;
  /** Corner rounding: a token name or a number of pixels. */
  radius?: Radius | number;
  /** Icon or text rendered inside the field, before the text. */
  startIcon?: React.ReactNode;
  /** Icon or text rendered inside the field, after the text. */
  endIcon?: React.ReactNode;
}

const field =
  'w-full rounded-[var(--input-radius)] border bg-[var(--surface)] text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-60';

const sizes: Record<InputSize, string> = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-5 text-base',
};

export function Input({
  invalid = false,
  size = 'md',
  radius = 'md',
  startIcon,
  endIcon,
  className = '',
  style,
  ...props
}: InputProps) {
  /* The focus ring is --ring so a danger field can ring in red. */
  const tone = invalid
    ? 'border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30'
    : 'border-[var(--border-strong)] focus:border-[var(--ring)] focus:ring-[var(--ring)]/30';

  const input = (
    <input
      aria-invalid={invalid || undefined}
      className={cx(
        field,
        sizes[size],
        tone,
        startIcon ? 'pl-10' : '',
        endIcon ? 'pr-10' : '',
        className,
      )}
      style={vars({ '--input-radius': radiusOf(radius), ...(style as Record<string, string>) })}
      {...props}
    />
  );

  if (!startIcon && !endIcon) return input;

  return (
    <div className="relative flex items-center">
      {startIcon ? (
        <span className="pointer-events-none absolute left-3 flex text-[var(--muted)]">
          {startIcon}
        </span>
      ) : null}
      {input}
      {endIcon ? (
        <span className="absolute right-3 flex text-[var(--muted)]">
          {endIcon}
        </span>
      ) : null}
    </div>
  );
}

export default Input;
