import * as React from 'react';

import { Spinner, type SpinnerProps } from '@/components/ui/spinner';

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <span className="w-28 shrink-0 text-xs uppercase tracking-wider text-[var(--muted)]">
        {label}
      </span>
      <div className="flex flex-1 flex-wrap items-center gap-4">{children}</div>
    </div>
  );
}

export default function DemoSpinner() {
  return (
    <div className="space-y-6 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6">
      <Row label="Sizes">
        <Spinner size="xs" />
        <Spinner size="sm" />
        <Spinner size="md" />
        <Spinner size="lg" />
      </Row>

      <Row label="Tones">
        <Spinner tone="primary" />
        <Spinner tone="accent" />
        <span className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-3 py-1.5 text-sm text-[var(--primary-foreground)]">
          <Spinner tone="current" size="sm" label="Posting invoice" />
          Posting invoice
        </span>
      </Row>

      <Row label="With label">
        <Spinner showLabel label="Loading invoices…" />
        <Spinner showLabel tone="accent" variant="dots" label="Syncing with Tally…" />
      </Row>

      <Row label="Dots and bar">
        <Spinner variant="dots" />
        <Spinner variant="dots" size="lg" tone="accent" />
        <Spinner variant="bar" className="w-full max-w-sm" label="Loading the ledger" />
      </Row>

      <Row label="Delayed">
        <span className="text-sm text-[var(--muted)]">
          A spinner with <code>delay={'{400}'}</code> stays invisible for 400 ms, so a fast
          request shows nothing at all.
        </span>
        <Spinner delay={400} />
      </Row>

      <Row label="Centred">
        <div className="w-full rounded-[var(--radius-md)] border border-dashed border-[var(--border)] py-6">
          <Spinner centered showLabel label="Loading purchase orders…" />
        </div>
      </Row>
    </div>
  );
}

/** Studio preview: the props straight into the component. */
export function Preview(props: Record<string, unknown>) {
  return (
    <div className="flex min-h-[120px] items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] p-6">
      <Spinner {...(props as unknown as SpinnerProps)} />
    </div>
  );
}
