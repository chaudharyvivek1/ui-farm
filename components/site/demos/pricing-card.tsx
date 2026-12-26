import * as React from 'react';

import { PricingCard, type PricingFeature } from '@/components/ui/pricing-card';

const ctaBase =
  'inline-flex h-10 w-full items-center justify-center rounded-full px-6 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]';

const ctaSolid = `${ctaBase} bg-[var(--primary)] text-[var(--primary-foreground)] hover:brightness-110`;
const ctaOutline = `${ctaBase} border border-[var(--border-strong)] text-[var(--foreground)] hover:bg-[var(--surface-muted)]`;

const starter: PricingFeature[] = [
  { label: '1 store, 2 users' },
  { label: 'GST invoices', note: 'up to 200 a month' },
  { label: 'UPI payment link' },
  { label: 'E-way bills', included: false },
];

const growth: PricingFeature[] = [
  { label: '5 stores, 12 users', note: 'add more at ₹299 each' },
  { label: 'GST invoices', note: 'unlimited' },
  { label: 'UPI, cards and net banking' },
  { label: 'E-way bills and TDS reports' },
];

const enterprise: PricingFeature[] = [
  { label: 'Unlimited stores and users' },
  { label: 'Multi-GSTIN consolidation' },
  { label: 'API and Tally sync' },
  { label: 'Dedicated account manager', note: 'named contact, 4-hour SLA' },
];

/** Three plans on a pricing page, one of them featured. */
export default function DemoPricingCard() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      <PricingCard
        name="Starter"
        price="₹499"
        period="/month"
        description="For a single shop getting off paper."
        features={starter}
        cta={
          <a href="#" className={ctaOutline}>
            Start free trial
          </a>
        }
        footnote="GST extra. Cancel anytime."
      />

      <PricingCard
        name="Growth"
        price="₹1,499"
        period="/month"
        originalPrice="₹1,999"
        description="For retailers billing across a few counters."
        features={growth}
        featured
        badge="Popular"
        cta={
          <a href="#" className={ctaSolid}>
            Start free trial
          </a>
        }
        footnote="14 days free, no card needed."
      />

      <PricingCard
        name="Enterprise"
        price="Custom"
        period=""
        description="For chains and CA practices with many entities."
        features={enterprise}
        current
        cta={
          <a href="#" className={ctaOutline}>
            Manage plan
          </a>
        }
        footnote="Annual billing only."
      />
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel.
 *  The Studio already merged the sample data from samples/pricing-card.json. */
export function Preview(props: Record<string, unknown>) {
  return (
    <PricingCard
      {...({
        cta: (
          <a href="#" className={ctaSolid}>
            Start free trial
          </a>
        ),
        ...props,
      } as unknown as React.ComponentProps<typeof PricingCard>)}
    />
  );
}
