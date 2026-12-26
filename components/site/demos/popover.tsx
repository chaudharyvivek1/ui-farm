import * as React from 'react';

import { Popover, type PopoverProps } from '@/components/ui/popover';

const trigger =
  'inline-flex h-9 items-center gap-2 rounded-full border border-[var(--border-strong)] px-4 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]';

const field =
  'h-9 w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]';

export default function DemoPopover() {
  return (
    <div className="flex flex-wrap items-start gap-4">
      <Popover
        side="bottom"
        align="start"
        arrow
        width={280}
        label="Filter invoices"
        trigger={
          <button type="button" className={trigger}>
            Filters
          </button>
        }
      >
        <div className="space-y-3">
          <p className="text-sm font-semibold text-[var(--foreground)]">Filter invoices</p>
          <label className="block space-y-1 text-xs text-[var(--muted)]">
            <span>Client</span>
            <input className={field} defaultValue="Meridian Retail" />
          </label>
          <label className="block space-y-1 text-xs text-[var(--muted)]">
            <span>Raised after</span>
            <input className={field} type="date" defaultValue="2026-12-01" />
          </label>
          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              className="rounded-full px-3 py-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
            >
              Clear
            </button>
            <button
              type="button"
              className="rounded-full bg-[var(--primary)] px-3 py-1.5 text-xs font-medium text-[var(--primary-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
            >
              Apply
            </button>
          </div>
        </div>
      </Popover>

      <Popover
        side="right"
        align="center"
        modal
        label="Share the ledger"
        trigger={
          <button type="button" className={trigger}>
            Share
          </button>
        }
      >
        <div className="w-56 space-y-2">
          <p className="text-sm font-semibold text-[var(--foreground)]">Share this ledger</p>
          <p className="text-xs leading-relaxed text-[var(--muted)]">
            Anyone with the link can view the October 2026 ledger.
          </p>
          <input
            className={field}
            readOnly
            aria-label="Shareable ledger link"
            defaultValue="uifarm.app/l/9f2c41"
          />
        </div>
      </Popover>

      <Popover
        side="top"
        align="end"
        label="Colour"
        trigger={
          <button type="button" className={trigger}>
            Colour
          </button>
        }
      >
        <div className="flex items-center gap-2 p-1">
          {['--chart-1', '--chart-2', '--chart-3', '--chart-4', '--chart-5'].map((token) => (
            <button
              key={token}
              type="button"
              aria-label={`Use ${token}`}
              className="size-6 rounded-full border border-[var(--border)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
              style={{ background: `var(${token})` }}
            />
          ))}
        </div>
      </Popover>
    </div>
  );
}

/** Studio preview: the panel starts open so the controls have something to move. */
export function Preview(props: Record<string, unknown>) {
  return (
    <div className="flex min-h-[260px] items-start justify-center pt-4">
      <Popover
        {...({
          trigger: (
            <button type="button" className={trigger}>
              Open panel
            </button>
          ),
          children: (
            <div className="w-56 space-y-2">
              <p className="text-sm font-semibold text-[var(--foreground)]">Filter invoices</p>
              <p className="text-xs leading-relaxed text-[var(--muted)]">
                A popover holds a small form: filters, share, colour picker.
              </p>
            </div>
          ),
          defaultOpen: true,
          ...props,
        } as unknown as PopoverProps)}
      />
    </div>
  );
}
