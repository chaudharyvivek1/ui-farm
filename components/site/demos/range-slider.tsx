'use client';

import * as React from 'react';

import { RangeSlider, type RangeSliderProps } from '@/components/ui/range-slider';

/** Docs demo: a price window filter and an age band, both with a live span. */
export default function DemoRangeSlider() {
  const [price, setPrice] = React.useState<[number, number]>([1200, 6800]);
  const [age, setAge] = React.useState<[number, number]>([24, 45]);

  return (
    <div className="max-w-md space-y-8">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-[var(--foreground)]">Order value</span>
          <span className="tabular-nums text-[var(--muted)]">
            ₹{price[0].toLocaleString('en-IN')} – ₹{price[1].toLocaleString('en-IN')}
          </span>
        </div>
        <RangeSlider
          value={price}
          onValueChange={setPrice}
          min={0}
          max={10000}
          step={100}
          minGap={500}
          label="Order value"
          format={(value) => `₹${value.toLocaleString('en-IN')}`}
          marks={[
            { value: 0, label: '₹0' },
            { value: 5000, label: '₹5k' },
            { value: 10000, label: '₹10k' },
          ]}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-[var(--foreground)]">Customer age band</span>
          <span className="tabular-nums text-[var(--muted)]">
            {age[0]} – {age[1]} years
          </span>
        </div>
        <RangeSlider
          value={age}
          onValueChange={setAge}
          min={18}
          max={70}
          step={1}
          minGap={5}
          size="sm"
          tone="accent"
          showValues={false}
          label="Customer age band"
        />
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium text-[var(--foreground)]">Discount band (read only)</p>
        <RangeSlider defaultValue={[10, 25]} min={0} max={50} disabled label="Discount band" />
      </div>
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel. */
export function Preview(props: Record<string, unknown>) {
  return <RangeSlider {...(props as unknown as RangeSliderProps)} />;
}
