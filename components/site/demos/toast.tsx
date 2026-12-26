'use client';

import * as React from 'react';

import {
  Toast,
  ToastProvider,
  useToast,
  type ToastProviderProps,
  type ToastProps,
} from '@/components/ui/toast';

const button =
  'inline-flex h-9 items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] px-4 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]';

const placement: Record<string, string> = {
  'top-right': 'absolute end-4 top-4',
  'top-center': 'absolute start-1/2 top-4 -translate-x-1/2 rtl:translate-x-1/2',
  'bottom-right': 'absolute end-4 bottom-4',
  'bottom-center': 'absolute start-1/2 bottom-4 -translate-x-1/2 rtl:translate-x-1/2',
};

/** Three calls to the same hook: a save, a failure with an action, and a
 *  long-running upload that stays until it is dismissed. */
function ToastActions() {
  const toast = useToast();

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        className={button}
        onClick={() =>
          toast({
            tone: 'success',
            title: 'Invoice INV-2041 marked paid',
            description: '₹1,24,000 received from Meridian Retail.',
          })
        }
      >
        Save invoice
      </button>
      <button
        type="button"
        className={button}
        onClick={() =>
          toast({
            tone: 'danger',
            title: 'Could not sync with Tally',
            description: 'The connection timed out at 4:20 pm.',
            action: { label: 'Retry', onClick: () => toast({ title: 'Retrying sync…' }) },
          })
        }
      >
        Fail a sync
      </button>
      <button
        type="button"
        className={button}
        onClick={() =>
          toast({
            tone: 'loading',
            title: 'Uploading 3 invoices',
            description: 'This one stays until you close it.',
          })
        }
      >
        Start upload
      </button>
    </div>
  );
}

export default function DemoToast() {
  return (
    <ToastProvider position="bottom-right">
      <div className="space-y-6">
        <ToastActions />
        <p className="text-xs text-[var(--muted)]">
          Toasts stack in the bottom-right corner and pause while hovered or focused.
        </p>

        <div className="grid gap-3 sm:grid-cols-2">
          <Toast
            title="Payment reminder sent"
            description="Rohit Sharma was emailed at rohit@kavyatextiles.in."
            tone="info"
            duration={0}
          />
          <Toast
            title="GST filing due on 20/01/2027"
            description="Two returns are still unfiled for December 2026."
            tone="warning"
            duration={0}
          />
          <Toast
            title="Uploading 12 bank statements"
            description="Stays open until the job finishes."
            tone="loading"
            duration={0}
          />
          <Toast
            title="Could not delete the ledger"
            description="Priya Nair owns this ledger. Ask her to transfer it first."
            tone="danger"
            duration={0}
            action={{ label: 'Request access', onClick: () => {} }}
          />
        </div>
      </div>
    </ToastProvider>
  );
}

/** Studio preview: one toast, positioned by the `position` control. */
export function Preview(props: Record<string, unknown>) {
  const { position = 'bottom-right', ...rest } = props;

  return (
    <div className="relative min-h-[200px] w-full overflow-hidden rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] p-4">
      <div className={placement[String(position)] ?? placement['bottom-right']}>
        <Toast
          {...({ duration: 0, ...rest } as unknown as ToastProps)}
          duration={0}
        />
      </div>
    </div>
  );
}
