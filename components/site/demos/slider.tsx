'use client';

import * as React from 'react';

import { Slider, type SliderProps } from '@/components/ui/slider';

/** Docs demo: a budget slider with marks, a volume slider and a disabled one. */
export default function DemoSlider() {
  const [budget, setBudget] = React.useState(4500);
  const [volume, setVolume] = React.useState(60);

  return (
    <div className="max-w-md space-y-8">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-[var(--foreground)]">Monthly ad budget</span>
          <span className="tabular-nums text-[var(--muted)]">
            ₹{budget.toLocaleString('en-IN')}
          </span>
        </div>
        <Slider
          value={budget}
          onValueChange={setBudget}
          min={0}
          max={20000}
          step={500}
          tone="success"
          tooltip="drag"
          label="Monthly ad budget"
          format={(value) => `₹${value.toLocaleString('en-IN')}`}
          marks={[
            { value: 0, label: '₹0' },
            { value: 10000, label: '₹10k' },
            { value: 20000, label: '₹20k' },
          ]}
        />
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium text-[var(--foreground)]">
          Call recording volume
        </p>
        <Slider
          value={volume}
          onValueChange={setVolume}
          min={0}
          max={100}
          step={5}
          size="sm"
          tone="primary"
          tooltip="always"
          label="Call recording volume"
          format={(value) => `${value}%`}
        />
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium text-[var(--foreground)]">
          Late fee (locked by policy)
        </p>
        <Slider defaultValue={2} min={0} max={12} size="lg" tone="accent" disabled label="Late fee" />
      </div>
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel. */
export function Preview(props: Record<string, unknown>) {
  return <Slider {...(props as unknown as SliderProps)} />;
}
