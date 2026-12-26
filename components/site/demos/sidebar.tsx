import * as React from 'react';

import { Sidebar, type SidebarItem, type SidebarProps } from '@/components/ui/sidebar';

function icon(path: string) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}

const items: SidebarItem[] = [
  { id: 'dashboard', label: 'Dashboard', href: '/dashboard', icon: icon('M3 12l9-9 9 9v9H3z') },
  {
    id: 'orders',
    label: 'Orders',
    href: '/orders',
    icon: icon('M4 6h16M4 12h16M4 18h10'),
    badge: 12,
    badgeTone: 'primary',
  },
  {
    id: 'inventory',
    label: 'Inventory',
    href: '/inventory',
    icon: icon('M3 7l9-4 9 4-9 4-9-4zm0 6l9 4 9-4M3 19l9 4 9-4'),
    children: [
      { id: 'stock', label: 'Stock levels', href: '/inventory/stock' },
      { id: 'purchase', label: 'Purchase orders', href: '/inventory/purchase-orders' },
      { id: 'vendors', label: 'Vendors', href: '/inventory/vendors' },
    ],
  },
  {
    id: 'customers',
    label: 'Customers',
    href: '/customers',
    icon: icon('M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 7a4 4 0 108 0 4 4 0 10-8 0'),
    badge: 3,
    badgeTone: 'accent',
  },
  {
    id: 'invoices',
    label: 'Invoices',
    href: '/invoices',
    icon: icon('M6 2h9l5 5v15H6zM9 12h8M9 16h5'),
    badge: 2,
    badgeTone: 'danger',
  },
  { id: 'reports', label: 'Reports', href: '/reports', icon: icon('M4 20V10M10 20V4M16 20v-8'), disabled: true },
];

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 px-1">
      <span className="grid size-8 shrink-0 place-items-center rounded-[var(--radius-md)] bg-[var(--primary)] text-sm font-bold text-[var(--primary-foreground)]">
        M
      </span>
      {compact ? null : (
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-[var(--foreground)]">
            Meridian Retail
          </span>
          <span className="block truncate text-xs text-[var(--muted)]">14 stores · Ahmedabad</span>
        </span>
      )}
    </div>
  );
}

function UserCard() {
  return (
    <div className="flex items-center gap-2.5 rounded-[var(--radius-md)] border border-[var(--border)] p-2">
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-xs font-semibold text-[var(--accent-foreground)]">
        PN
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-medium text-[var(--foreground)]">
          Priya Nair
        </span>
        <span className="block truncate text-xs text-[var(--muted)]">Operations lead</span>
      </span>
    </div>
  );
}

/** Expanded rail with a brand header, badges and a user card. */
export default function DemoSidebar() {
  return (
    <div className="flex flex-wrap items-start gap-6">
      <Sidebar
        items={items}
        header={<Brand />}
        footer={<UserCard />}
        activeHref="/orders"
        collapsible
        aria-label="Primary navigation"
      />
      <Sidebar
        items={items}
        collapsed
        header={<Brand compact />}
        activeHref="/orders"
        aria-label="Compact navigation"
        className="h-[420px]"
      />
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel. */
export function Preview(props: Record<string, unknown>) {
  return (
    <Sidebar
      {...({
        header: <Brand />,
        footer: <UserCard />,
        activeHref: '/orders',
        ...props,
      } as unknown as SidebarProps)}
    />
  );
}
