import * as React from 'react';

import { Breadcrumbs, type BreadcrumbItem, type BreadcrumbsProps } from '@/components/ui/breadcrumbs';

const short: BreadcrumbItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Inventory', href: '/inventory' },
  { label: 'Purchase orders' },
];

const long: BreadcrumbItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Inventory', href: '/inventory' },
  { label: 'Warehouses', href: '/inventory/warehouses' },
  { label: 'Ahmedabad', href: '/inventory/warehouses/ahmedabad' },
  { label: 'Goods received', href: '/inventory/warehouses/ahmedabad/grn' },
  { label: 'GRN-2041' },
];

/** Default trail, a collapsed long trail and slash separators. */
export default function DemoBreadcrumbs() {
  return (
    <div className="space-y-6">
      <Breadcrumbs items={short} />
      <Breadcrumbs items={long} maxItems={4} />
      <Breadcrumbs items={short} separator="slash" size="md" />
      <Breadcrumbs items={short} separator="dot" />
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel. */
export function Preview(props: Record<string, unknown>) {
  return (
    <Breadcrumbs
      {...({ items: long, ...props } as unknown as BreadcrumbsProps)}
    />
  );
}
