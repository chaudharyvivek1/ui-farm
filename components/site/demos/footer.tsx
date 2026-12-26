import * as React from 'react';

import { Footer, type FooterColumn, type FooterProps } from '@/components/ui/footer';

const columns: FooterColumn[] = [
  {
    heading: 'Product',
    links: [
      { label: 'Orbit ERP', href: '/products/orbit-erp' },
      { label: 'Orbit Sync', href: '/products/orbit-sync' },
      { label: 'Orbit Payroll', href: '/products/orbit-payroll' },
      { label: 'Pricing', href: '/pricing' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About us', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Press kit', href: '/press' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Documentation', href: '/docs' },
      { label: 'Help centre', href: '/help' },
      { label: 'API reference', href: '/docs/api' },
      { label: 'Status', href: '/status' },
    ],
  },
  {
    heading: 'Offices',
    links: [
      { label: 'Ahmedabad', href: '/offices/ahmedabad' },
      { label: 'Bengaluru', href: '/offices/bengaluru' },
      { label: 'Pune', href: '/offices/pune' },
    ],
  },
];

const legal = [
  { label: 'Privacy policy', href: '/legal/privacy' },
  { label: 'Terms of service', href: '/legal/terms' },
  { label: 'Refund policy', href: '/legal/refunds' },
];

function Brand() {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <span className="grid size-8 place-items-center rounded-[var(--radius-md)] bg-[var(--primary)] text-sm font-bold text-[var(--primary-foreground)]">
          M
        </span>
        <span className="text-sm font-semibold text-[var(--foreground)]">Meridian Retail</span>
      </div>
      <p className="text-sm leading-relaxed text-[var(--muted)]">
        Inventory, billing and payroll for Indian retail chains. Built in Ahmedabad, used across 14
        stores.
      </p>
    </div>
  );
}

function Newsletter() {
  const [done, setDone] = React.useState(false);

  return (
    <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-muted)] p-5 sm:p-6">
      <form
        className="flex flex-col gap-3 sm:flex-row sm:items-end"
        onSubmit={(event) => {
          event.preventDefault();
          setDone(true);
        }}
      >
        <div className="min-w-0 flex-1 space-y-1.5">
          <label
            htmlFor="footer-newsletter-email"
            className="block text-sm font-medium text-[var(--foreground)]"
          >
            Monthly product notes
          </label>
          <input
            id="footer-newsletter-email"
            type="email"
            placeholder="you@company.com"
            className="h-10 w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
          />
        </div>
        <button
          type="submit"
          className="h-10 shrink-0 rounded-full bg-[var(--primary)] px-5 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-muted)]"
        >
          {done ? 'Subscribed' : 'Subscribe'}
        </button>
      </form>
      {done ? (
        <p role="status" className="mt-2 text-xs text-[var(--success)]">
          Thanks — the next issue lands on the 1st.
        </p>
      ) : null}
    </div>
  );
}

/** Four link columns, a newsletter slot and a bottom bar. */
export default function DemoFooter() {
  return (
    <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)]">
      <Footer
        brand={<Brand />}
        columns={columns}
        legal={legal}
        bottom="© 2026 Meridian Retail Pvt Ltd · GSTIN 24AABCM1234C1ZP"
      >
        <Newsletter />
      </Footer>
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel. */
export function Preview(props: Record<string, unknown>) {
  return (
    <Footer
      {...({
        brand: <Brand />,
        bottom: '© 2026 Meridian Retail Pvt Ltd',
        legal,
        ...props,
      } as unknown as FooterProps)}
    />
  );
}
