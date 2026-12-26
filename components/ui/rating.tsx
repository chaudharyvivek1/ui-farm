'use client';

import * as React from 'react';

import { cx, vars } from '@/lib/ui/props';

export type RatingSize = 'sm' | 'md' | 'lg';
export type RatingTone = 'warning' | 'primary';
export type RatingStep = 0.5 | 1;

export type RatingProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'onChange' | 'defaultValue'
> & {
  /** Controlled rating. */
  value?: number;
  /** Uncontrolled starting rating. */
  defaultValue?: number;
  /** Fires on pick. */
  onValueChange?: (value: number) => void;
  /** Number of stars. */
  max?: number;
  /** Half steps or whole stars. */
  step?: RatingStep;
  /** Star size: 16, 20 or 24 px. */
  size?: RatingSize;
  /** Star colour. */
  tone?: RatingTone;
  /** Display only: no hover, no keyboard. */
  readOnly?: boolean;
  /** Prints "4 of 5" after the stars. */
  showValue?: boolean;
  /** Review count shown after the value, e.g. 1240 -> "1,240 reviews". */
  count?: number;
  /** Accessible group name. */
  label?: string;
  /** Disables the input. */
  disabled?: boolean;
};

const starSize: Record<RatingSize, string> = {
  sm: '1rem',
  md: '1.25rem',
  lg: '1.5rem',
};

const starTone: Record<RatingTone, string> = {
  warning: 'var(--warning)',
  primary: 'var(--primary)',
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const Star = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={cx('size-[var(--rt-star)] max-w-none shrink-0', className)}
    aria-hidden="true"
  >
    <path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9L12 2.5z" />
  </svg>
);

/** Star rating with half steps, a review count and a read-only mode. */
export function Rating({
  value,
  defaultValue = 0,
  onValueChange,
  max = 5,
  step = 1,
  size = 'md',
  tone = 'warning',
  readOnly = false,
  showValue = true,
  count,
  label = 'Rating',
  disabled = false,
  className = '',
  style,
  ...props
}: RatingProps) {
  const [inner, setInner] = React.useState(defaultValue);
  const [hover, setHover] = React.useState<number | null>(null);

  const current = clamp(value ?? inner, 0, max);
  const shown = hover ?? current;
  const locked = disabled || readOnly;

  const commit = (next: number) => {
    if (readOnly || disabled) return;
    const rounded = step === 0.5 ? Math.round(next * 2) / 2 : Math.round(next);
    const clamped = clamp(rounded, 0, max);
    if (value === undefined) setInner(clamped);
    onValueChange?.(clamped);
  };

  const valueText = Number.isInteger(current) ? String(current) : current.toFixed(1);
  const summary = count !== undefined
    ? `${valueText} of ${max} - ${count.toLocaleString('en-IN')} reviews`
    : `${valueText} of ${max}`;

  const stars = Array.from({ length: max }, (_, index) => index + 1);
  const tabbable = Math.max(1, Math.ceil(current));

  const groupRef = React.useRef<HTMLDivElement>(null);

  /** Move focus to the star button for a value, after an arrow key. */
  const focusStar = (next: number) => {
    const buttons = groupRef.current?.querySelectorAll<HTMLButtonElement>('button[role="radio"]');
    const target = Math.min(max, Math.max(1, Math.ceil(next)));
    buttons?.[target - 1]?.focus();
  };

  const nudge = (delta: number) => {
    const next = clamp(current + delta, 0, max);
    commit(next);
    focusStar(next);
  };

  return (
    <div
      className={cx('flex flex-wrap items-center gap-2', className)}
      style={vars({
        '--rt-star': starSize[size],
        '--rt-fill': starTone[tone],
        ...(style as Record<string, string>),
      })}
      {...props}
    >
      <div
        ref={groupRef}
        role={readOnly ? 'img' : 'radiogroup'}
        aria-label={readOnly ? `${label}: ${summary}` : label}
        aria-disabled={disabled || undefined}
        className="flex items-center gap-0.5"
      >
        {stars.map((star) => {
          const fill = clamp(shown - (star - 1), 0, 1);
          const checked = Math.ceil(current) === star && current > 0;
          const starLabel = step === 0.5 ? `${star - 0.5} or ${star} of ${max}` : `${star} of ${max}`;

          if (locked) {
            return (
              <span key={star} className="relative inline-flex">
                <Star className="text-[var(--border-strong)]" />
                {fill > 0 ? (
                  <span
                    className="absolute inset-y-0 start-0 overflow-hidden"
                    style={{ inlineSize: `${fill * 100}%` }}
                    aria-hidden="true"
                  >
                    <Star className="text-[var(--rt-fill)]" />
                  </span>
                ) : null}
              </span>
            );
          }

          return (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={checked}
              aria-label={starLabel}
              tabIndex={star === tabbable ? 0 : -1}
              onMouseMove={(event) => {
                if (step === 0.5) {
                  const box = event.currentTarget.getBoundingClientRect();
                  const leftHalf = event.clientX - box.left < box.width / 2;
                  setHover(leftHalf ? star - 0.5 : star);
                } else {
                  setHover(star);
                }
              }}
              onMouseLeave={() => setHover(null)}
              onClick={() => commit(current === star && step === 1 ? 0 : star)}
              onKeyDown={(event) => {
                if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
                  event.preventDefault();
                  nudge(step);
                } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
                  event.preventDefault();
                  nudge(-step);
                } else if (event.key === 'Home') {
                  event.preventDefault();
                  commit(0);
                } else if (event.key === 'End') {
                  event.preventDefault();
                  commit(max);
                }
              }}
              className="relative inline-flex rounded-[var(--radius-xs)] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] motion-safe:active:scale-95"
            >
              <Star className="text-[var(--border-strong)]" />
              {fill > 0 ? (
                <span
                  className="pointer-events-none absolute inset-y-0 start-0 overflow-hidden"
                  style={{ inlineSize: `${fill * 100}%` }}
                  aria-hidden="true"
                >
                  <Star className="text-[var(--rt-fill)]" />
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {showValue ? (
        <span className="text-xs text-[var(--muted)]">
          {summary}
        </span>
      ) : null}
    </div>
  );
}

export default Rating;
