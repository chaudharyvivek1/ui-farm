'use client';

import * as React from 'react';

import { TagInput, type TagInputProps } from '@/components/ui/tag-input';

const skillPool = [
  'GST filing',
  'TDS returns',
  'Payroll',
  'Audit',
  'ROC compliance',
  'Bookkeeping',
  'Transfer pricing',
];

/** Docs demo: skills with suggestions, a capped label field and a disabled field. */
export default function DemoTagInput() {
  const [skills, setSkills] = React.useState<string[]>(['GST filing', 'Payroll']);
  const [labels, setLabels] = React.useState<string[]>(['priority-client', 'north-zone']);

  return (
    <div className="max-w-md space-y-8">
      <div className="space-y-2">
        <TagInput
          label="Skills required"
          value={skills}
          onValueChange={setSkills}
          suggestions={skillPool}
          max={6}
          maxLength={24}
          placeholder="Add a skill..."
          hint="Press Enter or comma to add. Backspace removes the last one."
        />
        <p className="text-xs text-[var(--muted)]">
          {skills.length} of 6 added
        </p>
      </div>

      <TagInput
        label="Client labels"
        value={labels}
        onValueChange={setLabels}
        size="sm"
        max={8}
        placeholder="Add a label..."
      />

      <TagInput
        label="Excluded branches"
        defaultValue={['Kochi', 'Guwahati']}
        disabled
        placeholder="Locked by the regional admin"
      />
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel. */
export function Preview(props: Record<string, unknown>) {
  return <TagInput {...(props as unknown as TagInputProps)} />;
}
