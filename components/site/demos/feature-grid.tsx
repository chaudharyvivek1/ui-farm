import * as React from 'react';

import { FeatureGrid, type FeatureBlock } from '@/components/ui/feature-grid';

const icons = {
  invoice: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2h12v20l-3-2-3 2-3-2-3 2V2Z" />
      <path d="M9 8h6M9 12h6" />
    </svg>
  ),
  upi: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 10h18" />
    </svg>
  ),
  reports: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </svg>
  ),
  staff: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20a6 6 0 0 1 12 0M17 11h4M19 9v4" />
    </svg>
  ),
  sync: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12a9 9 0 0 1-15.5 6.2M3 12a9 9 0 0 1 15.5-6.2" />
      <path d="M21 4v5h-5M3 20v-5h5" />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3 4 6v6c0 4.4 3.4 8.4 8 9 4.6-.6 8-4.6 8-9V6l-8-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
};

const features: FeatureBlock[] = [
  {
    icon: icons.invoice,
    title: 'GST invoices in seconds',
    description: 'Pull a saved item, pick a rate and print. The return-ready summary is already waiting.',
    href: '#',
  },
  {
    icon: icons.upi,
    title: 'UPI and card payments',
    description: 'Send a payment link on WhatsApp and watch the invoice settle itself.',
  },
  {
    icon: icons.reports,
    title: 'Reports for your CA',
    description: 'GSTR-1, TDS and stock movement exported as one workbook at month end.',
    href: '#',
  },
  {
    icon: icons.staff,
    title: 'Roles for every counter',
    description: 'Cashiers see today’s bills. Owners see margins. Nothing in between.',
  },
  {
    icon: icons.sync,
    title: 'Tally and API sync',
    description: 'Two-way sync with Tally Prime, or push to your own warehouse with the API.',
  },
  {
    icon: icons.shield,
    title: 'Data stays in India',
    description: 'Hosted in Mumbai, encrypted at rest, with a daily export you own.',
  },
];

/** Three columns with icons — the default grid. */
export default function DemoFeatureGrid() {
  return (
    <div className="space-y-14">
      <FeatureGrid
        heading="Built for how Indian shops actually bill"
        subheading="Everything in Orbit Books is there because a retailer asked for it."
        features={features}
        columns={3}
      />

      <FeatureGrid
        heading="Why teams switch"
        subheading="Three things you notice in the first week."
        features={features.slice(0, 3)}
        columns={3}
        variant="bordered"
        align="center"
      />
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel.
 *  The Studio already merged the sample data from samples/feature-grid.json. */
export function Preview(props: Record<string, unknown>) {
  return (
    <FeatureGrid
      {...({
        heading: 'Built for how Indian shops actually bill',
        features,
        ...props,
      } as unknown as React.ComponentProps<typeof FeatureGrid>)}
    />
  );
}
