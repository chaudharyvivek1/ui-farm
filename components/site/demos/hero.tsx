import * as React from 'react';

import { Hero, type HeroProps } from '@/components/ui/hero';

const primaryBtn =
  'inline-flex h-11 items-center justify-center rounded-full bg-[var(--primary)] px-6 text-sm font-semibold text-[var(--primary-foreground)] shadow-md shadow-[var(--primary)]/25 transition-colors hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]';

const quietBtn =
  'inline-flex h-11 items-center justify-center rounded-full border border-[var(--border-strong)] px-6 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]';

function DashboardArt() {
  return (
    <div
      aria-hidden="true"
      className="rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow-lg)]"
    >
      <div className="flex items-center gap-1.5">
        <span className="size-2.5 rounded-full bg-[var(--danger)]/60" />
        <span className="size-2.5 rounded-full bg-[var(--warning)]/60" />
        <span className="size-2.5 rounded-full bg-[var(--success)]/60" />
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {[
          { label: 'Collected', value: '₹18.4L' },
          { label: 'Pending', value: '₹2.1L' },
          { label: 'Overdue', value: '₹46,200' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-muted)] p-3"
          >
            <p className="text-[11px] text-[var(--muted)]">{stat.label}</p>
            <p className="mt-1 text-base font-semibold tabular-nums text-[var(--foreground)]">
              {stat.value}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        {[
          ['INV-2041', 'Meridian Retail', '₹1,24,000'],
          ['INV-2042', 'Kavya Textiles', '₹86,500'],
          ['INV-2043', 'Orbit Logistics', '₹2,10,000'],
        ].map(([id, client, amount]) => (
          <div
            key={id}
            className="flex items-center justify-between gap-3 rounded-[var(--radius-md)] border border-[var(--border)] px-3 py-2 text-xs"
          >
            <span className="font-medium text-[var(--foreground)]">{id}</span>
            <span className="min-w-0 truncate text-[var(--muted)]">{client}</span>
            <span className="tabular-nums text-[var(--foreground)]">{amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Split hero — the default. */
export default function DemoHero() {
  return (
    <div className="space-y-16">
      <Hero
        eyebrow="New · GST-ready invoicing"
        title="Bill, collect and reconcile in one place"
        description="Orbit Books turns a week of paperwork into an afternoon. Send invoices on WhatsApp, take UPI payments, and close the month before the chai gets cold."
        primaryAction={
          <a href="#" className={primaryBtn}>
            Start a free trial
          </a>
        }
        secondaryAction={
          <a href="#" className={quietBtn}>
            See how it works
          </a>
        }
        media={<DashboardArt />}
        proof={
          <div className="flex flex-wrap items-center gap-3 text-sm text-[var(--muted)]">
            <span className="font-semibold text-[var(--foreground)]">4.8 / 5</span>
            <span aria-hidden="true">·</span>
            <span>Trusted by 4,200+ Indian retailers</span>
          </div>
        }
      />

      <Hero
        align="center"
        mediaPosition="none"
        tone="gradient"
        size="lg"
        headingLevel={2}
        eyebrow="For CA practices"
        title="One workspace for every client filing"
        description="Deadlines, documents and approvals in a single queue — so nothing slips past the 20th."
        primaryAction={
          <a href="#" className={primaryBtn}>
            Book a walkthrough
          </a>
        }
        secondaryAction={
          <a href="#" className={quietBtn}>
            Compare plans
          </a>
        }
      />
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel.
 *  The media and proof slots are not controllable there, so they get defaults. */
export function Preview(props: Record<string, unknown>) {
  return (
    <Hero
      {...({
        media: <DashboardArt />,
        proof: (
          <p className="text-sm text-[var(--muted)]">Trusted by 4,200+ Indian retailers</p>
        ),
        ...props,
      } as unknown as HeroProps)}
    />
  );
}
