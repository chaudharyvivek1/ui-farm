import * as React from 'react';

import { Container, type ContainerProps } from '@/components/ui/container';

const samples = [
  { size: 'prose' as const, label: 'prose · max-w-2xl', note: 'Long-form text: policies, guides.' },
  { size: 'content' as const, label: 'content · max-w-4xl', note: 'Docs and articles.' },
  { size: 'page' as const, label: 'page · max-w-6xl', note: 'The default page column.' },
  { size: 'wide' as const, label: 'wide · max-w-screen-2xl', note: 'Dashboards and tables.' },
];

/** The five widths side by side, each with a visible gutter. */
export default function DemoContainer() {
  return (
    <div className="space-y-4">
      {samples.map((sample) => (
        <Container
          key={sample.size}
          size={sample.size}
          gutter="md"
          paddingY="sm"
          className="rounded-[var(--radius-md)] border border-dashed border-[var(--border-strong)] bg-[var(--surface-muted)]"
        >
          <p className="text-sm font-medium text-[var(--foreground)]">{sample.label}</p>
          <p className="text-xs text-[var(--muted)]">{sample.note}</p>
        </Container>
      ))}

      <Container
        as="section"
        size="page"
        maxWidth={520}
        gutter="lg"
        paddingY="md"
        className="rounded-[var(--radius-md)] border border-[var(--border)]"
      >
        <p className="text-sm text-[var(--foreground)]">
          Escape hatch: <code className="text-[var(--muted)]">maxWidth={'{520}'}</code> wins over the
          named size.
        </p>
      </Container>
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel. */
export function Preview(props: Record<string, unknown>) {
  return (
    <Container
      {...({
        gutter: 'md',
        paddingY: 'sm',
        className:
          'rounded-[var(--radius-md)] border border-dashed border-[var(--border-strong)] bg-[var(--surface-muted)]',
        ...props,
      } as unknown as ContainerProps)}
    >
      <p className="text-sm text-[var(--foreground)]">Container contents</p>
      <p className="text-xs text-[var(--muted)]">Meridian Retail · 14 stores · Ahmedabad</p>
    </Container>
  );
}
