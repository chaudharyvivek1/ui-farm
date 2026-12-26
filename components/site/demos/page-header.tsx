import * as React from 'react';

import { PageHeader, type PageHeaderProps } from '@/components/ui/page-header';

const tabs = ['All orders', 'Awaiting approval', 'In transit', 'Received'];

function Actions() {
  return (
    <>
      <button
        type="button"
        className="h-9 rounded-full border border-[var(--border-strong)] px-4 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
      >
        Export CSV
      </button>
      <button
        type="button"
        className="h-9 rounded-full bg-[var(--primary)] px-4 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
      >
        New purchase order
      </button>
    </>
  );
}

/** With breadcrumbs, actions and a tab strip, then a centred variant. */
export default function DemoPageHeader() {
  return (
    <div className="space-y-12">
      <PageHeader
        title="Purchase orders"
        description="Every order raised with your vendors, from approval to goods received at the Ahmedabad warehouse."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Inventory', href: '/inventory' },
          { label: 'Purchase orders' },
        ]}
        actions={<Actions />}
        divider
      >
        <div className="flex flex-wrap gap-1">
          {tabs.map((tab, index) => (
            <button
              key={tab}
              type="button"
              className={[
                'rounded-full px-3.5 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
                index === 0
                  ? 'bg-[var(--primary)]/12 font-medium text-[var(--foreground)]'
                  : 'text-[var(--muted-foreground)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              {tab}
            </button>
          ))}
        </div>
      </PageHeader>

      <PageHeader
        title="Settings"
        description="Manage your stores, tax profiles and team access."
        align="center"
        divider
        headingLevel={2}
      />
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel. */
export function Preview(props: Record<string, unknown>) {
  return (
    <PageHeader
      {...({
        title: 'Purchase orders',
        actions: <Actions />,
        ...props,
      } as unknown as PageHeaderProps)}
    />
  );
}
