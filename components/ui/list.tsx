'use client';

import * as React from 'react';

import {
  cx,
  vars,
  radiusOf,
  gapOf,
  type Radius,
  type Gap,
} from '@/lib/ui/props';
import { Skeleton } from '@/components/ui/skeleton';

export type ListItem = {
  id: string;
  title: string;
  subtitle?: string;
  href?: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  disabled?: boolean;
};

export type ListVariant = 'plain' | 'cards' | 'dense';

export type ListProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> & {
  /** Rows. */
  items?: ListItem[];
  /** Row treatment: divided rows, cards with a gap, or tighter rows. */
  variant?: ListVariant;
  /** Hairline between rows. */
  dividers?: boolean;
  /** Rows become buttons with a selected state. */
  selectable?: boolean;
  /** Currently selected row. */
  selectedId?: string;
  /** Called when a row is chosen. */
  onSelect?: (item: ListItem) => void;
  /** Replaces the default row body. */
  renderItem?: (item: ListItem) => React.ReactNode;
  /** Slot above the rows. */
  header?: React.ReactNode;
  /** Shown when items is empty. */
  empty?: React.ReactNode;
  /** Skeleton rows instead of the items. */
  loading?: boolean;
  /** Corner rounding of card rows: a token name or a number of pixels. */
  radius?: Radius | number;
  /** Gap between the row slots: a token name or a number of pixels. */
  gap?: Gap | number;
};

export function List({
  items = [],
  variant = 'plain',
  dividers = true,
  selectable = false,
  selectedId,
  onSelect,
  renderItem,
  header,
  empty,
  loading = false,
  radius = 'lg',
  gap = 'sm',
  className = '',
  style,
  ...props
}: ListProps) {
  const cards = variant === 'cards';

  const rowClass = (item: ListItem) =>
    cx(
      'flex w-full items-center gap-[var(--ls-gap)] text-left transition-colors duration-150',
      variant === 'dense' ? 'px-3 py-2' : 'px-4 py-3',
      cards &&
        'rounded-[var(--ls-radius)] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-sm)]',
      cards && 'hover:border-[var(--primary)]/40',
      !cards && 'hover:bg-[var(--surface-muted)]',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
      selectedId === item.id && 'bg-[var(--primary)]/10',
      item.disabled && 'pointer-events-none opacity-50',
    );

  const rowBody = (item: ListItem) => (
    <>
      {item.leading ? <span className="shrink-0">{item.leading}</span> : null}
      <span className="min-w-0 flex-1 space-y-0.5">
        <span className="block truncate text-sm font-medium text-[var(--foreground)]">
          {item.title}
        </span>
        {item.subtitle ? (
          <span className="block truncate text-xs text-[var(--muted)]">
            {item.subtitle}
          </span>
        ) : null}
      </span>
      {item.trailing ? (
        <span className="shrink-0 text-xs text-[var(--muted)]">{item.trailing}</span>
      ) : null}
    </>
  );

  const listClass = cx(
    'w-full',
    cards
      ? 'space-y-[var(--ls-gap)]'
      : dividers
        ? 'divide-y divide-[var(--border)]'
        : '',
  );

  const skeleton = (
    <ul className={listClass} aria-hidden="true">
      {Array.from({ length: 3 }).map((_, index) => (
        <li
          key={index}
          className={cx(
            'flex items-center gap-[var(--ls-gap)]',
            variant === 'dense' ? 'px-3 py-2' : 'px-4 py-3',
            cards &&
              'rounded-[var(--ls-radius)] border border-[var(--border)] bg-[var(--surface)]',
          )}
        >
          <Skeleton variant="block" className="size-8 rounded-full" />
          <span className="flex-1 space-y-1.5">
            <Skeleton variant="text" className="w-1/3" />
            <Skeleton variant="text" className="w-1/2" />
          </span>
        </li>
      ))}
    </ul>
  );

  const emptyState = (
    <div className="grid place-items-center gap-1 rounded-[var(--ls-radius)] border border-dashed border-[var(--border)] px-4 py-10 text-center">
      <p className="text-sm font-medium text-[var(--foreground)]">Nothing to show</p>
      <p className="text-xs text-[var(--muted)]">Items will appear here.</p>
    </div>
  );

  return (
    <div
      className={cx('w-full', className)}
      style={vars({
        '--ls-radius': radiusOf(radius),
        '--ls-gap': gapOf(gap),
        ...(style as Record<string, string>),
      })}
      aria-busy={loading || undefined}
      {...props}
    >
      {header ? (
        <div className="mb-2 flex items-center justify-between gap-3">{header}</div>
      ) : null}

      {loading ? (
        skeleton
      ) : items.length === 0 ? (
        (empty ?? emptyState)
      ) : (
        <ul className={listClass}>
          {items.map((item) => (
            <li key={item.id}>
              {selectable ? (
                <button
                  type="button"
                  className={rowClass(item)}
                  aria-current={selectedId === item.id ? 'true' : undefined}
                  disabled={item.disabled}
                  onClick={() => onSelect?.(item)}
                >
                  {renderItem ? renderItem(item) : rowBody(item)}
                </button>
              ) : item.href ? (
                <a
                  href={item.href}
                  className={rowClass(item)}
                  aria-current={selectedId === item.id ? 'true' : undefined}
                  aria-disabled={item.disabled || undefined}
                  tabIndex={item.disabled ? -1 : undefined}
                  onClick={(event) => {
                    if (item.disabled) event.preventDefault();
                  }}
                >
                  {renderItem ? renderItem(item) : rowBody(item)}
                </a>
              ) : (
                <div className={rowClass(item)} aria-disabled={item.disabled || undefined}>
                  {renderItem ? renderItem(item) : rowBody(item)}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default List;
