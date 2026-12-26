import * as React from 'react';

import { cx, vars, radiusOf, type Radius } from '@/lib/ui/props';

export type ProgressTone = 'primary' | 'accent' | 'success' | 'warning' | 'danger';

const tones: Record<ProgressTone, string> = {
  primary: 'bg-[var(--primary)]',
  accent: 'bg-[var(--accent)]',
  success: 'bg-[var(--success)]',
  warning: 'bg-[var(--warning)]',
  danger: 'bg-[var(--danger)]',
};

const heights = {
  sm: '0.375rem',
  md: '0.625rem',
} as const;

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Current value, clamped between 0 and max. Ignored when indeterminate. */
  value?: number;
  max?: number;
  tone?: ProgressTone;
  /** Shows "value%" on the right. */
  showValue?: boolean;
  /** Accessible label; falls back to the value. */
  label?: string;
  size?: 'sm' | 'md';
  /** Corner rounding: a token name or a number of pixels. */
  radius?: Radius | number;
  /** The total is unknown: a moving bar with no aria-valuenow. */
  indeterminate?: boolean;
}

export function Progress({
  value = 0,
  max = 100,
  tone = 'primary',
  showValue = false,
  label,
  size = 'md',
  radius = 'full',
  indeterminate = false,
  className = '',
  style,
  ...props
}: ProgressProps) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div
      className={className}
      style={vars({
        '--progress-radius': radiusOf(radius),
        '--progress-h': heights[size],
        ...(style as Record<string, string>),
      })}
      {...props}
    >
      {showValue || label ? (
        <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-[var(--muted)]">
          <span>{label}</span>
          {showValue && !indeterminate ? <span>{Math.round(percent)}%</span> : null}
        </div>
      ) : null}

      <div
        role="progressbar"
        aria-valuenow={indeterminate ? undefined : value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-busy={indeterminate || undefined}
        aria-label={label ?? 'Progress'}
        className="h-[var(--progress-h)] w-full overflow-hidden rounded-[var(--progress-radius)] bg-[var(--surface-muted)]"
      >
        {indeterminate ? (
          <div
            className={cx(
              'h-full w-2/5 animate-pulse rounded-[var(--progress-radius)] motion-reduce:animate-none',
              tones[tone],
            )}
          />
        ) : (
          <div
            className={cx(
              'h-full rounded-[var(--progress-radius)] transition-[width] duration-500 ease-out motion-reduce:transition-none',
              tones[tone],
            )}
            style={{ width: `${percent}%` }}
          />
        )}
      </div>
    </div>
  );
}

export default Progress;
