'use client';

import * as React from 'react';

import { cx } from '@/lib/ui/props';

export type BreadcrumbItem = {
  label: string;
  /** Omit on the last item: it is the current page. */
  href?: string;
};

export type BreadcrumbsSeparator = 'chevron' | 'slash' | 'dot';

export type BreadcrumbsSize = 'sm' | 'md';

export type BreadcrumbsProps = React.HTMLAttributes<HTMLElement> & {
  /** Trail, root first. */
  items?: BreadcrumbItem[];
  /** Beyond this the middle collapses to an ellipsis. */
  maxItems?: number;
  /** Glyph between items. */
  separator?: BreadcrumbsSeparator;
  /** Text size. */
  size?: BreadcrumbsSize;
};

const itemLink =
  'max-w-[16rem] truncate rounded-sm transition-colors duration-150 motion-reduce:transition-none hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]';

export function Breadcrumbs({
  items = [],
  maxItems = 4,
  separator = 'chevron',
  size = 'sm',
  className = '',
  ...props
}: BreadcrumbsProps) {
  const [expanded, setExpanded] = React.useState(false);

  React.useEffect(() => {
    setExpanded(false);
  }, [items.length, maxItems]);

  if (items.length === 0) return null;

  const collapsed = !expanded && maxItems >= 2 && items.length > maxItems;
  const tailCount = Math.max(1, maxItems - 2);
  const tailStart = Math.max(1, items.length - tailCount);
  const visible: number[] = collapsed
    ? [0, ...items.slice(tailStart).map((_, offset) => tailStart + offset)]
    : items.map((_, index) => index);
  const hiddenCount = items.length - visible.length;

  const separatorNode = (
    <span aria-hidden="true" className="flex shrink-0 items-center text-[var(--border-strong)]">
      {separator === 'slash' ? (
        '/'
      ) : separator === 'dot' ? (
        '\u00b7'
      ) : (
        <svg
          viewBox="0 0 24 24"
          className="size-3"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M9 6l6 6-6 6" />
        </svg>
      )}
    </span>
  );

  return (
    <nav aria-label="Breadcrumb" className={className} {...props}>
      <ol
        className={cx(
          'flex flex-wrap items-center gap-1.5',
          size === 'sm' ? 'text-xs' : 'text-sm',
          'text-[var(--muted)]',
        )}
      >
        {visible.map((index, position) => {
          const item = items[index];
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex min-w-0 items-center gap-1.5">
              {position > 0 ? separatorNode : null}
              {isLast || !item.href ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className="max-w-[16rem] truncate font-medium text-[var(--foreground)]"
                >
                  {item.label}
                </span>
              ) : (
                <a href={item.href} className={itemLink}>
                  {item.label}
                </a>
              )}
              {collapsed && position === 0 ? (
                <button
                  type="button"
                  onClick={() => setExpanded(true)}
                  aria-label={`Show ${hiddenCount} hidden breadcrumbs`}
                  className={cx(
                    'rounded-sm px-1 leading-none text-[var(--muted)]',
                    'transition-colors duration-150 motion-reduce:transition-none hover:text-[var(--foreground)]',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
                  )}
                >
                  <span aria-hidden="true">&hellip;</span>
                </button>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumbs;
