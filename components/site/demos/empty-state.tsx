import * as React from 'react';

import { EmptyState, type EmptyStateProps } from '@/components/ui/empty-state';

const button =
  'inline-flex h-9 items-center justify-center rounded-full border border-[var(--border-strong)] px-4 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]';

const primary =
  'inline-flex h-9 items-center justify-center rounded-full bg-[var(--primary)] px-4 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]';

const inboxIcon = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3 12h5l1.5 3h5L16 12h5" />
    <path d="M5 5h14l2 7v7H3v-7l2-7Z" />
  </svg>
);

const searchIcon = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    aria-hidden="true"
  >
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

const lockIcon = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

export default function DemoEmptyState() {
  return (
    <div className="space-y-6">
      <EmptyState
        icon={inboxIcon}
        title="No invoices yet"
        description="Raise your first invoice for a client and it will show up here."
        action={
          <button type="button" className={primary}>
            Raise an invoice
          </button>
        }
        secondaryAction={
          <button type="button" className={button}>
            Import from Tally
          </button>
        }
      />

      <EmptyState
        icon={searchIcon}
        size="sm"
        title="No matches for “Kavya Textiles”"
        description="Try a shorter client name, or clear the date filter."
        action={
          <button type="button" className={button}>
            Clear filters
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <EmptyState
          icon={lockIcon}
          size="sm"
          bordered={false}
          title="You do not have access to payroll"
          description="Ask Priya Nair, the workspace owner, for the Payroll role."
          action={
            <button type="button" className={button}>
              Request access
            </button>
          }
        />
        <EmptyState
          tone="danger"
          size="sm"
          bordered={false}
          title="Could not load the ledger"
          description="The server did not respond in time. Your data is safe."
          action={
            <button type="button" className={primary}>
              Retry
            </button>
          }
        />
      </div>
    </div>
  );
}

/** Studio preview: the props straight into the component, with one icon. */
export function Preview(props: Record<string, unknown>) {
  return (
    <EmptyState
      {...({
        icon: inboxIcon,
        action: (
          <button type="button" className={primary}>
            Raise an invoice
          </button>
        ),
        ...props,
      } as unknown as EmptyStateProps)}
    />
  );
}
