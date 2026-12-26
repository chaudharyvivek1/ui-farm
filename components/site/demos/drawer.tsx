'use client';

import * as React from 'react';

import { Drawer, type DrawerProps } from '@/components/ui/drawer';

const button =
  'inline-flex h-9 items-center justify-center rounded-full border border-[var(--border-strong)] px-4 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]';

const primary =
  'inline-flex h-9 items-center justify-center rounded-full bg-[var(--primary)] px-4 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]';

const options = [
  { label: 'Meridian Retail', value: 'meridian', count: 42 },
  { label: 'Kavya Textiles', value: 'kavya', count: 18 },
  { label: 'Orbit Logistics', value: 'orbit', count: 9 },
  { label: 'Sunrise Foods', value: 'sunrise', count: 4 },
];

export default function DemoDrawer() {
  const [filtersOpen, setFiltersOpen] = React.useState(false);
  const [detailOpen, setDetailOpen] = React.useState(false);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" className={button} onClick={() => setFiltersOpen(true)}>
        Open filters
      </button>
      <button type="button" className={button} onClick={() => setDetailOpen(true)}>
        Open invoice detail
      </button>

      <Drawer
        open={filtersOpen}
        onOpenChange={setFiltersOpen}
        side="right"
        size="md"
        title="Filter invoices"
        description="Narrow the list by client, status and date."
        footer={
          <>
            <button type="button" className={button} onClick={() => setFiltersOpen(false)}>
              Clear
            </button>
            <button type="button" className={primary} onClick={() => setFiltersOpen(false)}>
              Apply filters
            </button>
          </>
        }
      >
        <fieldset className="space-y-3">
          <legend className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
            Client
          </legend>
          {options.map((option) => (
            <label
              key={option.value}
              className="flex items-center gap-3 rounded-[var(--radius-sm)] px-1 py-1.5 text-sm text-[var(--foreground)]"
            >
              <input
                type="checkbox"
                className="size-4 accent-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
              />
              <span className="flex-1">{option.label}</span>
              <span className="text-xs text-[var(--muted)]">{option.count}</span>
            </label>
          ))}
        </fieldset>
      </Drawer>

      <Drawer
        open={detailOpen}
        onOpenChange={setDetailOpen}
        side="bottom"
        size="md"
        title="INV-2041 · Meridian Retail"
        description="Raised 12/12/2026 · ₹1,24,000 · Paid"
      >
        <dl className="grid gap-4 sm:grid-cols-3">
          {[
            ['Raised on', '12/12/2026'],
            ['Due on', '27/12/2026'],
            ['GST (18%)', '₹22,320'],
          ].map(([label, value]) => (
            <div key={label} className="space-y-0.5">
              <dt className="text-xs text-[var(--muted)]">{label}</dt>
              <dd className="text-sm font-medium text-[var(--foreground)]">{value}</dd>
            </div>
          ))}
        </dl>
      </Drawer>
    </div>
  );
}

/** Studio preview: the drawer is open, and can be reopened from the canvas. */
export function Preview(props: Record<string, unknown>) {
  const [open, setOpen] = React.useState(true);

  return (
    <div className="flex min-h-[160px] items-center justify-center">
      <button type="button" className={button} onClick={() => setOpen(true)}>
        Open drawer
      </button>
      <Drawer
        title="Filter invoices"
        description="Narrow the list by client, status and date."
        {...(props as unknown as DrawerProps)}
        open={open}
        onOpenChange={setOpen}
      >
        <div className="space-y-3">
          <p className="text-sm text-[var(--foreground)]">
            The header and footer stay put while the body scrolls.
          </p>
          <p className="text-xs leading-relaxed text-[var(--muted)]">
            Escape closes the panel and the browser returns focus to the button that opened it.
          </p>
        </div>
      </Drawer>
    </div>
  );
}
