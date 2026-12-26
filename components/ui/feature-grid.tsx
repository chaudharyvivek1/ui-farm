import * as React from 'react';

import { cx, vars } from '@/lib/ui/props';

export type FeatureGridColumns = 2 | 3 | 4;
export type FeatureGridVariant = 'default' | 'inline' | 'bordered';
export type FeatureGridGap = 'sm' | 'md' | 'lg';
export type FeatureGridAlign = 'left' | 'center';

export type FeatureBlock = {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  href?: string;
};

export type FeatureGridProps = React.HTMLAttributes<HTMLElement> & {
  /** Section title. */
  heading?: string;
  /** Line under the heading. */
  subheading?: string;
  /** The blocks. */
  features?: FeatureBlock[];
  /** Columns on desktop. */
  columns?: FeatureGridColumns;
  /** Block layout. */
  variant?: FeatureGridVariant;
  /** Space between blocks. */
  gap?: FeatureGridGap;
  /** Text alignment inside a block. */
  align?: FeatureGridAlign;
};

/* Written out, never built from a template string — Tailwind has to see the class. */
const colsMap: Record<FeatureGridColumns, string> = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
};

const gapMap: Record<FeatureGridGap, string> = { sm: '1rem', md: '1.5rem', lg: '2rem' };

export function FeatureGrid({
  heading,
  subheading,
  features = [],
  columns = 3,
  variant = 'default',
  gap = 'md',
  align = 'left',
  className = '',
  style,
  ...props
}: FeatureGridProps) {
  const centered = align === 'center';

  return (
    <section
      className={cx('w-full', className)}
      style={vars({
        '--fg-gap': gapMap[gap],
        ...(style as Record<string, string>),
      })}
      {...props}
    >
      {heading ? (
        <div className={cx('mb-8 max-w-2xl space-y-2', centered && 'mx-auto text-center')}>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
            {heading}
          </h2>
          {subheading ? (
            <p className="text-sm text-[var(--muted)] sm:text-base">{subheading}</p>
          ) : null}
        </div>
      ) : null}

      {features.length ? (
        <ul className={cx('grid grid-cols-1', colsMap[columns], 'gap-[var(--fg-gap)]')}>
          {features.map((f, i) => {
            const inner = (
              <>
                {f.icon ? (
                  <span
                    aria-hidden="true"
                    className="grid size-10 shrink-0 place-items-center rounded-[var(--radius-md)] bg-[var(--primary)]/10 text-[var(--primary)] [&_svg]:size-5"
                  >
                    {f.icon}
                  </span>
                ) : null}
                <div className="min-w-0 space-y-1">
                  <h3 className="text-sm font-semibold text-[var(--foreground)]">{f.title}</h3>
                  {f.description ? (
                    <p className="line-clamp-2 text-sm leading-relaxed text-[var(--muted)]">
                      {f.description}
                    </p>
                  ) : null}
                </div>
              </>
            );

            const shell = cx(
              'flex min-w-0 gap-3',
              variant === 'inline' ? 'flex-row' : 'flex-col',
              centered ? 'items-center text-center' : variant === 'inline' ? 'items-start' : '',
              variant === 'bordered' &&
                'rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5',
              f.href && 'transition-colors hover:border-[var(--primary)]/40',
            );

            return (
              <li key={`${f.title}-${i}`} className="min-w-0">
                {f.href ? (
                  <a
                    href={f.href}
                    className={cx(
                      shell,
                      'block rounded-[var(--radius-md)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
                    )}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={shell}>{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] bg-[var(--surface-muted)] px-4 py-10 text-center text-sm text-[var(--muted)]">
          No features yet — pass a features array to fill this grid.
        </p>
      )}
    </section>
  );
}

export default FeatureGrid;
