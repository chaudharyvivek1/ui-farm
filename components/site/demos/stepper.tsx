'use client';

import * as React from 'react';

import { Stepper, type Step, type StepperProps } from '@/components/ui/stepper';

const steps: Step[] = [
  {
    id: 'cart',
    label: 'Cart',
    description: '3 items · ₹48,200',
  },
  {
    id: 'address',
    label: 'Delivery address',
    description: 'Bandra West, Mumbai 400050',
  },
  {
    id: 'payment',
    label: 'Payment',
    description: 'UPI or card',
  },
  {
    id: 'review',
    label: 'Review',
    description: 'Place the order',
  },
];

const button =
  'inline-flex h-9 items-center justify-center rounded-full border border-[var(--border-strong)] px-4 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]';

const primary =
  'inline-flex h-9 items-center justify-center rounded-full bg-[var(--primary)] px-4 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]';

export default function DemoStepper() {
  const [current, setCurrent] = React.useState(2);

  return (
    <div className="space-y-8">
      <div className="space-y-4 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6">
        <Stepper
          steps={steps}
          current={current}
          clickable
          onStepClick={(index) => setCurrent(index)}
        />
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <p className="text-sm text-[var(--muted)]">
            Step {current + 1} of {steps.length} · completed steps are clickable
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              className={button}
              onClick={() => setCurrent((value) => Math.max(0, value - 1))}
            >
              Back
            </button>
            <button
              type="button"
              className={primary}
              onClick={() => setCurrent((value) => Math.min(steps.length - 1, value + 1))}
            >
              Continue
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6">
        <Stepper
          orientation="vertical"
          steps={[
            { id: 'kyc', label: 'KYC documents', description: 'PAN and GSTIN verified', status: 'complete' },
            { id: 'bank', label: 'Bank account', description: 'HDFC ••••4412', status: 'complete' },
            {
              id: 'gst',
              label: 'GST filing',
              description: 'Return rejected: GSTIN does not match PAN',
              status: 'error',
            },
            { id: 'live', label: 'Go live', description: 'Publish your storefront' },
          ]}
          current={2}
          tone="accent"
          size="sm"
        />
      </div>

      <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6">
        <Stepper
          steps={[
            { id: 'one', label: 'Upload' },
            { id: 'two', label: 'Map columns' },
            { id: 'three', label: 'Import' },
          ]}
          current={1}
          size="sm"
          showDescriptions={false}
          tone="primary"
        />
      </div>
    </div>
  );
}

/** Studio preview: the props straight into the component. */
export function Preview(props: Record<string, unknown>) {
  return (
    <Stepper
      {...({
        steps,
        current: 2,
        ...props,
      } as unknown as StepperProps)}
    />
  );
}
