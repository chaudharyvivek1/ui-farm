import * as React from 'react';

import { Timeline, type TimelineItem, type TimelineProps } from '@/components/ui/timeline';

const checkIcon = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m5 13 4 4L19 7" />
  </svg>
);

const alertIcon = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M12 8v5M12 16.5h.01" />
  </svg>
);

const orderItems: TimelineItem[] = [
  {
    id: 'picked',
    title: 'Out for delivery',
    time: '16/12/2026, 9:40 am',
    dateTime: '2026-12-16T09:40',
    description: 'Rohit Sharma picked up the parcel from the Bandra hub.',
    tone: 'primary',
  },
  {
    id: 'packed',
    title: 'Packed at the warehouse',
    time: '15/12/2026, 6:15 pm',
    dateTime: '2026-12-15T18:15',
    description: '3 items · 4.2 kg · Awb 7712 4410 9921.',
    tone: 'success',
    icon: checkIcon,
  },
  {
    id: 'payment',
    title: 'Payment received',
    time: '15/12/2026, 2:05 pm',
    dateTime: '2026-12-15T14:05',
    description: '₹48,200 paid by UPI from priya.nair@okhdfcbank.',
    tone: 'success',
  },
  {
    id: 'retry',
    title: 'Card payment declined',
    time: '15/12/2026, 1:52 pm',
    dateTime: '2026-12-15T13:52',
    description: 'The bank declined the card. The customer paid by UPI instead.',
    tone: 'danger',
    icon: alertIcon,
  },
  {
    id: 'created',
    title: 'Order created',
    time: '15/12/2026, 1:40 pm',
    dateTime: '2026-12-15T13:40',
    description: 'Order ORD-4412 raised by Priya Nair for Meridian Retail.',
  },
];

export default function DemoTimeline() {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6">
        <h3 className="mb-4 text-sm font-semibold text-[var(--foreground)]">
          Order ORD-4412
        </h3>
        <Timeline items={orderItems} />
      </div>

      <div className="space-y-8">
        <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6">
          <h3 className="mb-4 text-sm font-semibold text-[var(--foreground)]">
            Compact, dashed connector
          </h3>
          <Timeline items={orderItems.slice(0, 3)} size="sm" line="dashed" />
        </div>

        <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6">
          <h3 className="mb-4 text-sm font-semibold text-[var(--foreground)]">
            Markers on the right
          </h3>
          <Timeline items={orderItems.slice(0, 3)} size="sm" align="right" line="solid" />
        </div>
      </div>
    </div>
  );
}

/** Studio preview: the props straight into the component, with sample items. */
export function Preview(props: Record<string, unknown>) {
  return (
    <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6">
      <Timeline {...({ items: orderItems, ...props } as unknown as TimelineProps)} />
    </div>
  );
}
