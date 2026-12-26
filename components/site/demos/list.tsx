'use client';

import * as React from 'react';

import { List, type ListItem, type ListProps } from '@/components/ui/list';

function Initials({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);
  return (
    <span
      aria-hidden="true"
      className="grid size-8 place-items-center rounded-full bg-[var(--primary)]/12 text-[11px] font-semibold text-[var(--primary)]"
    >
      {initials}
    </span>
  );
}

const conversations: ListItem[] = [
  {
    id: 'c-2041',
    title: 'Priya Nair',
    subtitle: 'Invoice INV-2041 is ready for review',
    trailing: '10:42',
    leading: <Initials name="Priya Nair" />,
  },
  {
    id: 'c-2040',
    title: 'Rohit Sharma',
    subtitle: 'Meridian Retail — 14 stores pending dispatch',
    trailing: '09:15',
    leading: <Initials name="Rohit Sharma" />,
  },
  {
    id: 'c-2039',
    title: 'Ananya Iyer',
    subtitle: 'GST filing for November is done',
    trailing: 'Yesterday',
    leading: <Initials name="Ananya Iyer" />,
  },
  {
    id: 'c-2038',
    title: 'Kabir Malhotra',
    subtitle: 'Archived thread',
    trailing: '24/11/2026',
    leading: <Initials name="Kabir Malhotra" />,
    disabled: true,
  },
];

const stores: ListItem[] = [
  { id: 's-1', title: 'Meridian Retail — Indiranagar', subtitle: 'Bengaluru · ₹4.2L this month' },
  { id: 's-2', title: 'Sharma Supermart — Baner', subtitle: 'Pune · ₹2.8L this month' },
  { id: 's-3', title: 'Iyer Textiles — T. Nagar', subtitle: 'Chennai · ₹1.9L this month' },
];

/** Shown on the docs page. */
export default function DemoList() {
  const [selected, setSelected] = React.useState('c-2041');

  return (
    <div className="space-y-6">
      <List
        items={conversations}
        selectable
        selectedId={selected}
        onSelect={(item) => setSelected(item.id)}
        header={
          <>
            <span className="text-sm font-semibold text-[var(--foreground)]">Inbox</span>
            <span className="text-xs text-[var(--muted)]">4 conversations</span>
          </>
        }
      />

      <List
        variant="cards"
        dividers={false}
        items={stores}
        header={
          <span className="text-sm font-semibold text-[var(--foreground)]">
            Top stores this month
          </span>
        }
      />

      <List
        variant="dense"
        items={[]}
        empty={
          <p className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] px-4 py-6 text-center text-sm text-[var(--muted)]">
            No drafts yet. Start a conversation and it will appear here.
          </p>
        }
      />
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel. */
export function Preview(props: Record<string, unknown>) {
  return <List {...(props as unknown as ListProps)} />;
}
