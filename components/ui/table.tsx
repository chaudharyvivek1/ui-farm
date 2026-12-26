import * as React from 'react';

import { cx, vars, radiusOf, type Radius } from '@/lib/ui/props';

export type TableDensity = 'sm' | 'md' | 'lg';

/* One density scale, shared with DataTable. The header and the cells keep
   separate vertical padding so the header stays a little tighter. */
export const tableDensity: Record<
  TableDensity,
  { padX: string; padY: string; headPadY: string; text: string }
> = {
  sm: { padX: '0.75rem', padY: '0.5rem', headPadY: '0.5rem', text: '0.75rem' },
  md: { padX: '1rem', padY: '0.875rem', headPadY: '0.75rem', text: '0.875rem' },
  lg: { padX: '1.25rem', padY: '1rem', headPadY: '0.875rem', text: '1rem' },
};

/** The custom properties a table root writes for its parts to read. */
export const tableDensityVars = (density: TableDensity = 'md') => ({
  '--tbl-pad-x': tableDensity[density].padX,
  '--tbl-pad-y': tableDensity[density].padY,
  '--tbl-head-pad-y': tableDensity[density].headPadY,
  '--tbl-text': tableDensity[density].text,
});

/** Shared with DataTable: cell alignment. */
export const tableAlign = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
} as const;

/** Shared with DataTable: hide a column below a breakpoint. */
export const tableHideBelow = {
  sm: 'hidden sm:table-cell',
  md: 'hidden md:table-cell',
  lg: 'hidden lg:table-cell',
} as const;

export interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  /** Row height and text size. */
  density?: TableDensity;
  /** Corner rounding of the frame: a token name or a number of pixels. */
  radius?: Radius | number;
  /** Keeps the header row pinned while the body scrolls. */
  stickyHeader?: boolean;
}

export function Table({
  density = 'md',
  radius = 'lg',
  stickyHeader = false,
  className = '',
  style,
  ...props
}: TableProps) {
  return (
    <div
      className="w-full overflow-x-auto rounded-[var(--tbl-radius)] border border-[var(--border)]"
      style={vars({
        '--tbl-radius': radiusOf(radius),
        ...tableDensityVars(density),
        '--tbl-head-pos': stickyHeader ? 'sticky' : 'static',
        ...(style as Record<string, string>),
      })}
    >
      <table
        className={cx(
          'w-full border-collapse text-left text-[length:var(--tbl-text)]',
          className,
        )}
        {...props}
      />
    </div>
  );
}

export function TableHeader({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <thead
      className={cx(
        'bg-[var(--surface-muted)]/60 [position:var(--tbl-head-pos,static)] top-0 z-10',
        className,
      )}
      {...props}
    />
  );
}

export function TableBody({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <tbody
      className={cx('divide-y divide-[var(--border)]', className)}
      {...props}
    />
  );
}

export function TableRow({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr
      className={cx('transition-colors hover:bg-[var(--surface-muted)]/50', className)}
      {...props}
    />
  );
}

export function TableHead({
  className = '',
  ...props
}: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      className={cx(
        'whitespace-nowrap px-[var(--tbl-pad-x,1rem)] py-[var(--tbl-head-pad-y,0.75rem)] text-xs font-semibold uppercase tracking-wider text-[var(--muted)]',
        className,
      )}
      {...props}
    />
  );
}

export function TableCell({
  className = '',
  ...props
}: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td
      className={cx(
        'px-[var(--tbl-pad-x,1rem)] py-[var(--tbl-pad-y,0.875rem)] text-[var(--muted-foreground)]',
        className,
      )}
      {...props}
    />
  );
}

export function TableCaption({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLTableCaptionElement>) {
  return (
    <caption
      className={cx(
        'px-[var(--tbl-pad-x,1rem)] py-3 text-left text-xs text-[var(--muted)]',
        className,
      )}
      {...props}
    />
  );
}

export default Table;
