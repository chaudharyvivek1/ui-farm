'use client';

import * as React from 'react';

import {
  cx,
  vars,
  radiusOf,
  heightMap,
  type Radius,
  type Size,
} from '@/lib/ui/props';

export type PaginationVariant = 'outline' | 'ghost' | 'solid';

/** A page number, or an ellipsis that jumps five pages in one direction. */
type Cell = number | 'gap';

export interface PaginationProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  /** Current page, one-based. */
  page?: number;
  /** Total pages. */
  pageCount?: number;
  /** Called with the next page. */
  onPageChange?: (page: number) => void;
  /** Numbers shown on each side of the current page. */
  siblingCount?: number;
  /** Button height. */
  size?: Size;
  /** Corner rounding: a token name or a number of pixels. */
  radius?: Radius | number;
  /** Look of the page buttons. */
  variant?: PaginationVariant;
  /** Shows "Showing 21-40 of 312". Needs `totalItems` and `pageSize`. */
  showRange?: boolean;
  /** Total number of items, for the range label. */
  totalItems?: number;
  /** Items per page, for the range maths. */
  pageSize?: number;
  /** Adds a page-size select. */
  pageSizeOptions?: number[];
  /** Called when the page size changes. */
  onPageSizeChange?: (size: number) => void;
  /** Disables every control. */
  disabled?: boolean;
}

/** The visible window: first page, last page, siblings, ellipses between. */
function windowed(page: number, count: number, siblings: number): Cell[] {
  const span = siblings * 2 + 5;
  if (count <= span) return Array.from({ length: count }, (_, i) => i + 1);

  const start = Math.max(page - siblings, 2);
  const end = Math.min(page + siblings, count - 1);
  const cells: Cell[] = [1];
  if (start > 2) cells.push('gap');
  for (let p = start; p <= end; p += 1) cells.push(p);
  if (end < count - 1) cells.push('gap');
  cells.push(count);
  return cells;
}

const buttonBase =
  'grid h-[var(--pg-h)] min-w-9 place-items-center border px-2 text-sm transition-colors duration-[var(--motion-fast)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:pointer-events-none disabled:opacity-40';

const variantClass: Record<PaginationVariant, string> = {
  outline:
    'border-[var(--border)] bg-transparent text-[var(--foreground)] hover:bg-[var(--surface-muted)]',
  ghost:
    'border-transparent bg-transparent text-[var(--foreground)] hover:bg-[var(--surface-muted)]',
  solid:
    'border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--surface-muted)]',
};

export function Pagination({
  page = 1,
  pageCount = 1,
  onPageChange,
  siblingCount = 1,
  size = 'md',
  radius = 'md',
  variant = 'outline',
  showRange = true,
  totalItems,
  pageSize,
  pageSizeOptions,
  onPageSizeChange,
  disabled = false,
  className = '',
  style,
  ...props
}: PaginationProps) {
  const pages = Math.max(1, Math.floor(pageCount));
  const current = Math.min(Math.max(1, page), pages);
  const cells = windowed(current, pages, Math.max(0, siblingCount));

  const go = (next: number) => {
    if (disabled || next < 1 || next > pages || next === current) return;
    onPageChange?.(next);
  };

  const showRangeLabel = showRange && typeof totalItems === 'number' && typeof pageSize === 'number' && pageSize > 0;
  const from = showRangeLabel ? (current - 1) * pageSize + 1 : 0;
  const to = showRangeLabel ? Math.min(current * pageSize, totalItems) : 0;

  return (
    <nav
      aria-label="Pagination"
      className={cx('flex flex-wrap items-center gap-3', className)}
      style={vars({
        '--pg-h': heightMap[size],
        '--pg-radius': radiusOf(radius),
        ...(style as Record<string, string>),
      })}
      {...props}
    >
      {showRangeLabel ? (
        <p className="text-sm text-[var(--muted)]">
          Showing {from}-{to} of {totalItems}
        </p>
      ) : null}

      {pageSizeOptions && pageSizeOptions.length > 0 ? (
        <label className="flex items-center gap-2 text-sm text-[var(--muted)]">
          <span className="whitespace-nowrap">Rows per page</span>
          <select
            value={pageSize ?? pageSizeOptions[0]}
            disabled={disabled}
            onChange={(event) => onPageSizeChange?.(Number(event.target.value))}
            className="h-[var(--pg-h)] rounded-[var(--pg-radius)] border border-[var(--border-strong)] bg-[var(--surface)] px-2 text-sm text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
          >
            {pageSizeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      ) : null}

      <ul className="ms-auto flex flex-wrap items-center gap-1">
        <li>
          <button
            type="button"
            onClick={() => go(current - 1)}
            disabled={disabled || current === 1}
            aria-label="Previous page"
            className={cx(
              buttonBase,
              variantClass[variant],
              'rounded-[var(--pg-radius)] px-3',
            )}
          >
            <span className="hidden sm:inline">Previous</span>
            <span className="sm:hidden" aria-hidden="true">
              &larr;
            </span>
          </button>
        </li>

        {cells.map((cell, index) => {
          if (cell === 'gap') {
            /* Compare with the nearest page number before this gap — when the
               current page is the last one it is not in `cells` at all. */
            const before = cells
              .slice(0, index)
              .reverse()
              .find((entry): entry is number => typeof entry === 'number');
            const backwards = before !== undefined && before < current;
            const target = backwards ? current - 5 : current + 5;
            const clamped = Math.min(Math.max(target, 1), pages);
            return (
              <li key={`gap-${index}`}>
                <button
                  type="button"
                  onClick={() => go(clamped)}
                  disabled={disabled || clamped === current}
                  aria-label={
                    backwards ? 'Jump back five pages' : 'Jump forward five pages'
                  }
                  className={cx(
                    buttonBase,
                    'border-transparent bg-transparent text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]',
                    'rounded-[var(--pg-radius)]',
                  )}
                >
                  <span aria-hidden="true">&hellip;</span>
                </button>
              </li>
            );
          }

          const active = cell === current;
          return (
            <li key={cell}>
              <button
                type="button"
                onClick={() => go(cell)}
                disabled={disabled}
                aria-current={active ? 'page' : undefined}
                aria-label={`Page ${cell}`}
                className={cx(
                  buttonBase,
                  'rounded-[var(--pg-radius)]',
                  active
                    ? 'border-[var(--primary)] bg-[var(--primary)] font-semibold text-[var(--primary-foreground)]'
                    : variantClass[variant],
                )}
              >
                {cell}
              </button>
            </li>
          );
        })}

        <li>
          <button
            type="button"
            onClick={() => go(current + 1)}
            disabled={disabled || current === pages}
            aria-label="Next page"
            className={cx(
              buttonBase,
              variantClass[variant],
              'rounded-[var(--pg-radius)] px-3',
            )}
          >
            <span className="hidden sm:inline">Next</span>
            <span className="sm:hidden" aria-hidden="true">
              &rarr;
            </span>
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Pagination;
