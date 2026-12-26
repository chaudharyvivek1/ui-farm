'use client';

import * as React from 'react';

import { cx, radiusOf, vars, type Radius } from '@/lib/ui/props';

export type RangeSliderSize = 'sm' | 'md' | 'lg';
export type RangeSliderTone = 'primary' | 'accent';

/** A low/high pair. The low handle never passes the high one. */
export type RangeValue = [number, number];

export type RangeSliderMark = {
  value: number;
  label?: string;
};

export type RangeSliderProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'onChange'
> & {
  /** Controlled pair, low and high. */
  value?: RangeValue;
  /** Uncontrolled starting pair. */
  defaultValue?: RangeValue;
  /** Fires with the pair on every change. */
  onValueChange?: (value: RangeValue) => void;
  /** Lower bound of the rail. */
  min?: number;
  /** Upper bound of the rail. */
  max?: number;
  /** Increment per key or drag step. */
  step?: number;
  /** Smallest allowed distance between the handles. */
  minGap?: number;
  /** Track height: 4, 6 or 10 px. */
  size?: RangeSliderSize;
  /** Filled span colour. */
  tone?: RangeSliderTone;
  /** Prints both values above the rail. */
  showValues?: boolean;
  /** Formats the printed values and the aria-valuetext. */
  format?: (value: number) => string;
  /** Shared tick marks under the rail. */
  marks?: RangeSliderMark[];
  /** Accessible name; the handles are named "<label> minimum" / "maximum". */
  label?: string;
  /** Forwarded to the range inputs so the pair submits with a form. */
  name?: string;
  /** Corner rounding of the rail and the thumbs: a token name or pixels. */
  radius?: Radius | number;
  /** Disables both handles. */
  disabled?: boolean;
};

const trackHeight: Record<RangeSliderSize, string> = {
  sm: '0.25rem',
  md: '0.375rem',
  lg: '0.625rem',
};

const thumbSize: Record<RangeSliderSize, string> = {
  sm: '0.875rem',
  md: '1rem',
  lg: '1.25rem',
};

const fillTone: Record<RangeSliderTone, string> = {
  primary: 'var(--primary)',
  accent: 'var(--accent)',
};

/* The two inputs are stacked: the input itself takes no pointer events so the
   thumb of the input underneath stays reachable. */
const rangeInput = cx(
  'pointer-events-none absolute inset-x-0 top-1/2 h-[var(--rsl-thumb)] w-full -translate-y-1/2 appearance-none bg-transparent',
  'focus-visible:outline-none',
  '[&::-webkit-slider-runnable-track]:bg-transparent',
  '[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-[var(--rsl-thumb)]',
  '[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-[var(--rsl-radius)]',
  '[&::-webkit-slider-thumb]:border-0 [&::-webkit-slider-thumb]:bg-[var(--surface)]',
  '[&::-webkit-slider-thumb]:shadow-[var(--shadow-sm)] [&::-webkit-slider-thumb]:ring-2',
  '[&::-webkit-slider-thumb]:ring-[var(--rsl-fill)]',
  '[&::-moz-range-track]:bg-transparent',
  '[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-[var(--rsl-thumb)]',
  '[&::-moz-range-thumb]:rounded-[var(--rsl-radius)] [&::-moz-range-thumb]:border-0',
  '[&::-moz-range-thumb]:bg-[var(--surface)] [&::-moz-range-thumb]:shadow-[var(--shadow-sm)]',
  '[&::-moz-range-thumb]:ring-2 [&::-moz-range-thumb]:ring-[var(--rsl-fill)]',
  'focus-visible:[&::-webkit-slider-thumb]:ring-4 focus-visible:[&::-moz-range-thumb]:ring-4',
  'focus-visible:[&::-webkit-slider-thumb]:ring-[var(--ring)] focus-visible:[&::-moz-range-thumb]:ring-[var(--ring)]',
  'disabled:cursor-not-allowed disabled:opacity-60',
);

/** Two-handle range input: a low and a high bound on one rail. */
export function RangeSlider({
  value,
  defaultValue = [0, 100],
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  minGap = 0,
  size = 'md',
  tone = 'primary',
  showValues = true,
  format,
  marks,
  label = 'Range',
  name,
  radius = 'full',
  disabled = false,
  className = '',
  style,
  ...props
}: RangeSliderProps) {
  const [inner, setInner] = React.useState<RangeValue>(defaultValue);
  const [low, high] = value ?? inner;

  const span = max - min || 1;
  const pct = (v: number) => Math.min(100, Math.max(0, ((v - min) / span) * 100));
  const text = (v: number) => (format ? format(v) : String(v));

  const set = (next: RangeValue) => {
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };

  return (
    <div
      className={cx('w-full', disabled && 'opacity-70', className)}
      style={vars({
        '--rsl-track': trackHeight[size],
        '--rsl-thumb': thumbSize[size],
        '--rsl-fill': fillTone[tone],
        '--rsl-radius': radiusOf(radius),
        ...(style as Record<string, string>),
      })}
      {...props}
    >
      {showValues ? (
        <div className="mb-1 flex justify-between gap-2 text-xs text-[var(--muted)]">
          <span>{text(low)}</span>
          <span>{text(high)}</span>
        </div>
      ) : null}

      <div className="relative">
        <div className="relative h-[var(--rsl-track)] w-full overflow-hidden rounded-[var(--rsl-radius)] bg-[var(--surface-muted)]">
          <span
            aria-hidden="true"
            className="absolute inset-y-0 rounded-[var(--rsl-radius)] bg-[var(--rsl-fill)] motion-safe:transition-[inset-inline-start,inset-inline-end] motion-safe:duration-150"
            style={{
              insetInlineStart: `${pct(low)}%`,
              insetInlineEnd: `${100 - pct(high)}%`,
            }}
          />
        </div>

        {(['low', 'high'] as const).map((which) => {
          const current = which === 'low' ? low : high;
          return (
            <input
              key={which}
              type="range"
              name={name ? `${name}-${which}` : undefined}
              min={min}
              max={max}
              step={step}
              value={current}
              disabled={disabled}
              aria-label={which === 'low' ? `${label} minimum` : `${label} maximum`}
              aria-valuetext={text(current)}
              onChange={(event) => {
                const next = Number(event.target.value);
                if (which === 'low') set([Math.max(min, Math.min(next, high - minGap)), high]);
                else set([low, Math.min(max, Math.max(next, low + minGap))]);
              }}
              className={rangeInput}
            />
          );
        })}
      </div>

      {marks && marks.length > 0 ? (
        <div className="relative mt-1 h-4" aria-hidden="true">
          {marks.map((mark) => (
            <span
              key={mark.value}
              className="absolute top-0 -translate-x-1/2 whitespace-nowrap text-[10px] text-[var(--muted)] rtl:translate-x-1/2"
              style={{ insetInlineStart: `${pct(mark.value)}%` }}
            >
              {mark.label ?? mark.value}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default RangeSlider;
