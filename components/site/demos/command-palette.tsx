'use client';

import * as React from 'react';

import {
  CommandPalette,
  type Command,
  type CommandPaletteProps,
} from '@/components/ui/command-palette';

const docIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
    <path d="M14 3v5h5" />
  </svg>
);

const peopleIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
  </svg>
);

const chartIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
    <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
  </svg>
);

const commands: Command[] = [
  {
    id: 'new-invoice',
    label: 'Raise a new invoice',
    group: 'Actions',
    icon: docIcon,
    hint: 'Invoices',
    shortcut: ['Ctrl', 'N'],
    keywords: ['create', 'bill', 'gst'],
  },
  {
    id: 'new-client',
    label: 'Add a client',
    group: 'Actions',
    icon: peopleIcon,
    hint: 'Clients',
    keywords: ['customer', 'party'],
  },
  {
    id: 'export',
    label: 'Export the October ledger',
    group: 'Actions',
    icon: chartIcon,
    hint: 'CSV',
    keywords: ['download', 'ledger'],
  },
  {
    id: 'go-invoices',
    label: 'Go to invoices',
    group: 'Go to',
    hint: 'Invoices',
    shortcut: ['G', 'I'],
    keywords: ['list', 'bills'],
  },
  {
    id: 'go-clients',
    label: 'Go to clients',
    group: 'Go to',
    hint: 'Clients',
    shortcut: ['G', 'C'],
    keywords: ['customers'],
  },
  {
    id: 'go-payroll',
    label: 'Go to payroll',
    group: 'Go to',
    hint: 'Payroll',
    keywords: ['salary', 'payslips'],
    disabled: true,
  },
  {
    id: 'theme',
    label: 'Switch to light theme',
    group: 'Settings',
    hint: 'Appearance',
  },
];

const trigger =
  'inline-flex h-9 items-center gap-2 rounded-full border border-[var(--border-strong)] px-4 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]';

export default function DemoCommandPalette() {
  const [open, setOpen] = React.useState(false);
  const [last, setLast] = React.useState('Nothing yet');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={trigger} onClick={() => setOpen(true)}>
          Open command palette
          <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5 text-[10px] text-[var(--muted)]">
            Ctrl K
          </kbd>
        </button>
        <span className="text-xs text-[var(--muted)]">Last run: {last}</span>
      </div>

      <div className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] p-4 text-xs leading-relaxed text-[var(--muted)]">
        Press <kbd className="rounded border border-[var(--border)] px-1 py-0.5">Ctrl</kbd> or{' '}
        <kbd className="rounded border border-[var(--border)] px-1 py-0.5">⌘</kbd> +{' '}
        <kbd className="rounded border border-[var(--border)] px-1 py-0.5">K</kbd> anywhere on this
        page. Type to filter, arrow keys to move, Enter to run. Disabled commands are skipped.
      </div>

      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        commands={commands}
        recent={['new-invoice', 'go-invoices']}
        onSelect={(command) => setLast(command.label)}
      />
    </div>
  );
}

/** Studio preview: the palette opens on the canvas and can be reopened. */
export function Preview(props: Record<string, unknown>) {
  const [open, setOpen] = React.useState(true);

  return (
    <div className="flex min-h-[160px] items-center justify-center">
      <button type="button" className={trigger} onClick={() => setOpen(true)}>
        Open command palette
      </button>
      <CommandPalette
        {...({ commands, ...props } as unknown as CommandPaletteProps)}
        open={open}
        onOpenChange={setOpen}
      />
    </div>
  );
}
