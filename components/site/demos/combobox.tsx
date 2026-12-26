'use client';

import * as React from 'react';

import { Combobox, type ComboboxOption, type ComboboxProps } from '@/components/ui/combobox';

const clients: ComboboxOption[] = [
  { value: 'meridian', label: 'Meridian Retail', description: 'GSTIN 27AABCM1234K1Z5', group: 'Retail' },
  { value: 'kavya', label: 'Kavya Textiles', description: 'GSTIN 33AAECK5678P1Z2', group: 'Retail' },
  { value: 'orbit', label: 'Orbit Logistics', description: 'GSTIN 07AAACO9012R1Z9', group: 'Logistics' },
  { value: 'sunrise', label: 'Sunrise Foods', description: 'GSTIN 29AAACS3456M1Z7', group: 'FMCG' },
  { value: 'vidhya', label: 'Vidhya Diagnostics', description: 'GSTIN 32AAACV7890N1Z4', group: 'Healthcare' },
  { value: 'ganga', label: 'Ganga Cement Works', description: 'GSTIN 09AAACG2345L1Z1', group: 'Manufacturing' },
];

const states = [
  { value: '27', label: '27 — Maharashtra' },
  { value: '29', label: '29 — Karnataka' },
  { value: '33', label: '33 — Tamil Nadu' },
  { value: '07', label: '07 — Delhi' },
  { value: '24', label: '24 — Gujarat' },
];

const assignees: ComboboxOption[] = [
  { value: 'priya', label: 'Priya Nair' },
  { value: 'rohit', label: 'Rohit Sharma' },
  { value: 'ananya', label: 'Ananya Deshmukh' },
  { value: 'vikram', label: 'Vikram Iyer' },
  { value: 'meera', label: 'Meera Krishnan', disabled: true },
  { value: 'arjun', label: 'Arjun Sethi' },
];

/** Docs demo: a single searchable select, a multi-select and an invalid one. */
export default function DemoCombobox() {
  const [client, setClient] = React.useState('meridian');
  const [team, setTeam] = React.useState<string[]>(['priya', 'rohit']);

  return (
    <div className="max-w-sm space-y-6">
      <Combobox
        label="Billing client"
        options={clients}
        value={client}
        onValueChange={(next) => setClient(Array.isArray(next) ? next[0] ?? '' : next)}
        placeholder="Search clients..."
        emptyText="No client matches that name."
      />

      <Combobox
        label="Reviewers"
        options={assignees}
        multiple
        value={team}
        onValueChange={(next) => setTeam(Array.isArray(next) ? next : [next])}
        placeholder="Add reviewers..."
        emptyText="Everyone is already added."
      />

      <Combobox
        label="GST state code"
        options={states}
        invalid
        placeholder="Pick a state"
        emptyText="No state matches that code."
      />
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel. */
export function Preview(props: Record<string, unknown>) {
  return <Combobox {...(props as unknown as ComboboxProps)} />;
}
