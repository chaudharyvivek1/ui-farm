import * as React from 'react';

import { Navbar, type NavLink, type NavbarProps } from '@/components/ui/navbar';

const links: NavLink[] = [
  {
    label: 'Products',
    href: '/products',
    children: [
      { label: 'Orbit ERP', href: '/products/orbit-erp' },
      { label: 'Orbit Sync', href: '/products/orbit-sync' },
      { label: 'Orbit Payroll', href: '/products/orbit-payroll' },
    ],
  },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Docs', href: '/docs' },
  { label: 'Customers', href: '/customers' },
];

function Brand() {
  return (
    <a href="/" className="flex items-center gap-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]">
      <span className="grid size-8 place-items-center rounded-[var(--radius-md)] bg-[var(--primary)] text-sm font-bold text-[var(--primary-foreground)]">
        O
      </span>
      <span className="text-sm font-semibold tracking-tight text-[var(--foreground)]">
        Orbit&nbsp;Cloud
      </span>
    </a>
  );
}

function Actions() {
  return (
    <>
      <a
        href="/login"
        className="hidden rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] sm:block"
      >
        Sign in
      </a>
      <a
        href="/signup"
        className="rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
      >
        Start free trial
      </a>
    </>
  );
}

/** Solid application bar, then a translucent header over a hero. */
export default function DemoNavbar() {
  return (
    <div className="flex flex-col gap-8">
      <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)]">
        <Navbar
          brand={<Brand />}
          links={links}
          actions={<Actions />}
          activeHref="/pricing"
          sticky={false}
          elevation="sm"
        />
      </div>

      <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-muted)] p-6">
        <Navbar
          brand={<Brand />}
          links={links}
          actions={<Actions />}
          tone="transparent"
          blur
          align="center"
          bordered={false}
          sticky={false}
        />
        <p className="mt-8 max-w-md text-sm leading-relaxed text-[var(--muted)]">
          A translucent header for a hero: the links sit centred and the bar picks up the colour
          behind it. Below 768 px the same links move into the menu button.
        </p>
      </div>
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel. */
export function Preview(props: Record<string, unknown>) {
  return (
    <Navbar
      {...({
        brand: <Brand />,
        actions: <Actions />,
        sticky: false,
        ...props,
      } as unknown as NavbarProps)}
    />
  );
}
