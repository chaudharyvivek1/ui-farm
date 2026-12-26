import * as React from 'react';

import { cx, vars, radiusOf, type Radius } from '@/lib/ui/props';

export type PricingFeature = {
  label: string;
  /** false renders a muted cross instead of a check. */
  included?: boolean;
  /** Secondary line, e.g. 'up to 5 seats'. */
  note?: string;
};

/** Alias kept for the name the plan gives the feature shape. */
export type Feature = PricingFeature;

export type PricingCardRadius = Extract<Radius, 'none' | 'md' | 'lg' | 'xl'>;

export type PricingCardProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Plan name. */
  name: string;
  /** Amount, pre-formatted or numeric. */
  price: string | number;
  /** Billing period suffix. */
  period?: string;
  /** Strike-through price for a discount. */
  originalPrice?: string;
  /** One line under the name. */
  description?: string;
  /** Feature rows. */
  features?: PricingFeature[];
  /** The action, usually a Button. */
  cta?: React.ReactNode;
  /** Small line under the CTA. */
  footnote?: string;
  /** Ring, badge and a raised shadow. */
  featured?: boolean;
  /** Text of the featured badge. */
  badge?: string;
  /** Marks the plan the user is on. */
  current?: boolean;
  /** Corner rounding: a token name or a number of pixels. */
  radius?: PricingCardRadius | number;
};

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-2.5"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-2.5"
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function PricingCard({
  name,
  price,
  period = '/month',
  originalPrice,
  description,
  features = [],
  cta,
  footnote,
  featured = false,
  badge = 'Popular',
  current = false,
  radius = 'xl',
  className = '',
  style,
  ...props
}: PricingCardProps) {
  return (
    <div
      className={cx(
        'relative flex min-w-0 flex-col gap-4 border bg-[var(--surface)] p-6',
        'rounded-[var(--pc-radius)] shadow-[var(--pc-shadow)]',
        featured
          ? 'border-[var(--primary)] ring-1 ring-[var(--primary)]'
          : 'border-[var(--border)]',
        className,
      )}
      style={vars({
        '--pc-radius': radiusOf(radius),
        '--pc-shadow': featured ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
        ...(style as Record<string, string>),
      })}
      {...props}
    >
      {featured ? (
        <span className="absolute -top-3 start-6 rounded-full bg-[var(--primary)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--primary-foreground)]">
          {badge}
        </span>
      ) : null}

      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-base font-semibold text-[var(--foreground)]">{name}</h3>
          {current ? (
            <span className="rounded-full bg-[var(--success)]/12 px-2 py-0.5 text-[10px] font-medium text-[var(--success)]">
              Current plan
            </span>
          ) : null}
        </div>
        {description ? (
          <p className="text-sm leading-relaxed text-[var(--muted)]">{description}</p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-baseline gap-1.5">
        <span className="text-3xl font-bold tabular-nums text-[var(--foreground)]">{price}</span>
        {period ? <span className="text-sm text-[var(--muted)]">{period}</span> : null}
        {originalPrice ? (
          <span className="text-sm text-[var(--muted)] line-through">{originalPrice}</span>
        ) : null}
      </div>

      {features.length ? (
        <ul className="space-y-2 border-t border-[var(--border)] pt-4">
          {features.map((f, i) => {
            const missing = f.included === false;
            return (
              <li
                key={`${f.label}-${i}`}
                className={cx(
                  'flex items-start gap-2 text-sm',
                  missing ? 'text-[var(--muted)]' : 'text-[var(--foreground)]',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cx(
                    'mt-0.5 grid size-4 shrink-0 place-items-center rounded-full',
                    missing
                      ? 'bg-[var(--surface-muted)] text-[var(--muted)]'
                      : 'bg-[var(--success)]/15 text-[var(--success)]',
                  )}
                >
                  {missing ? <CrossIcon /> : <CheckIcon />}
                </span>
                <span className="min-w-0">
                  {f.label}
                  {f.note ? (
                    <span className="block text-xs text-[var(--muted)]">{f.note}</span>
                  ) : null}
                </span>
              </li>
            );
          })}
        </ul>
      ) : null}

      <div className="mt-auto space-y-2 pt-2">
        {cta}
        {footnote ? (
          <p className="text-center text-xs text-[var(--muted)]">{footnote}</p>
        ) : null}
      </div>
    </div>
  );
}

export default PricingCard;
