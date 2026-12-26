import * as React from 'react';

import {
  cx,
  vars,
  radiusOf,
  elevationOf,
  toneVar,
  type Radius,
  type Elevation,
  type Tone,
} from '@/lib/ui/props';
import { Skeleton } from '@/components/ui/skeleton';

export type StatCardSize = 'sm' | 'md' | 'lg';

/** Inner spacing and value size per size token. */
const sizeMap: Record<StatCardSize, { pad: string; value: string }> = {
  sm: { pad: '1rem', value: 'text-xl' },
  md: { pad: '1.25rem', value: 'text-2xl' },
  lg: { pad: '1.5rem', value: 'text-3xl' },
};

const shell =
  'rounded-[var(--sc-radius)] border border-[var(--border)] bg-[var(--sc-bg)] p-[var(--sc-pad)] shadow-[var(--sc-shadow)]';

export type StatCardProps = React.HTMLAttributes<HTMLDivElement> & {
  /** What the number is. */
  label: string;
  /** The metric. Strings allow '12.4k'. */
  value: string | number;
  /** Percentage change, positive or negative. */
  delta?: number;
  /** Comparison text, e.g. 'vs last month'. */
  deltaLabel?: string;
  /** Flips the colour rule for churn-style metrics. */
  upIsGood?: boolean;
  /** Icon tile, top right. */
  icon?: React.ReactNode;
  /** Sparkline slot, under the delta. */
  chart?: React.ReactNode;
  /** Tooltip text on the label. */
  hint?: string;
  /** Padding and value size. */
  size?: StatCardSize;
  /** Renders skeleton bars instead of the metric. */
  loading?: boolean;
  /** Corner rounding: a token name or a number of pixels. */
  radius?: Radius | number;
  /** Shadow depth. */
  elevation?: Elevation;
  /** Background from the token set. */
  tone?: Tone;
};

export function StatCard({
  label,
  value,
  delta,
  deltaLabel,
  upIsGood = true,
  icon,
  chart,
  hint,
  size = 'md',
  loading = false,
  radius = 'lg',
  elevation = 'sm',
  tone = 'neutral',
  className = '',
  style,
  ...props
}: StatCardProps) {
  const shellStyle = vars({
    '--sc-radius': radiusOf(radius),
    '--sc-pad': sizeMap[size].pad,
    '--sc-bg': toneVar(tone),
    '--sc-shadow': elevationOf(elevation),
    ...(style as Record<string, string>),
  });

  if (loading) {
    return (
      <div
        className={cx(shell, className)}
        style={shellStyle}
        aria-busy="true"
        {...props}
      >
        <span className="sr-only">Loading {label}</span>
        <Skeleton variant="text" className="w-20" />
        <Skeleton variant="text" className="mt-3 h-7 w-28" />
        <Skeleton variant="text" className="mt-2 w-16" />
      </div>
    );
  }

  const trend: 'up' | 'down' | 'flat' | null =
    delta === undefined ? null : delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat';

  /* A flat delta is neither good nor bad, so it gets the neutral chip. */
  const good =
    trend === 'up' || trend === 'down'
      ? upIsGood
        ? trend === 'up'
        : trend === 'down'
      : null;

  const chipTone =
    good === null
      ? 'bg-[var(--surface-muted)] text-[var(--muted)]'
      : good
        ? 'bg-[var(--success)]/12 text-[var(--success)]'
        : 'bg-[var(--danger)]/12 text-[var(--danger)]';

  const arrowPath =
    trend === 'up'
      ? 'M12 19V5M5 12l7-7 7 7'
      : trend === 'down'
        ? 'M12 5v14M19 12l-7 7-7-7'
        : 'M5 12h14';

  return (
    <div className={cx(shell, className)} style={shellStyle} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-1.5">
          <p className="truncate text-xs font-medium uppercase tracking-wide text-[var(--muted)]">
            {label}
          </p>
          {hint ? (
            <>
              <span
                aria-hidden="true"
                title={hint}
                className="grid size-4 shrink-0 cursor-help place-items-center rounded-full border border-[var(--border)] text-[9px] text-[var(--muted)]"
              >
                ?
              </span>
              <span className="sr-only">{hint}</span>
            </>
          ) : null}
        </div>
        {icon ? (
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-[var(--radius-sm)] bg-[var(--primary)]/10 text-[var(--primary)] [&_svg]:size-4"
          >
            {icon}
          </span>
        ) : null}
      </div>

      <p
        className={cx(
          'mt-2 truncate font-bold tabular-nums text-[var(--foreground)]',
          sizeMap[size].value,
        )}
        title={typeof value === 'string' ? value : String(value)}
      >
        {value}
      </p>

      {trend ? (
        <p className="mt-1 flex flex-wrap items-center gap-1.5 text-xs">
          <span
            className={cx(
              'inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 font-medium tabular-nums',
              chipTone,
            )}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-3"
            >
              <path d={arrowPath} />
            </svg>
            {trend === 'flat' ? 'no change' : `${trend} ${Math.abs(delta ?? 0)}%`}
          </span>
          {deltaLabel ? (
            <span className="text-[var(--muted)]">{deltaLabel}</span>
          ) : null}
        </p>
      ) : null}

      {chart ? <div className="mt-3 h-10">{chart}</div> : null}
    </div>
  );
}

export default StatCard;
