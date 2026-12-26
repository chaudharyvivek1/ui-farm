'use client';

import * as React from 'react';

import {
  DatePicker,
  type DatePickerProps,
  type DatePickerValue,
} from '@/components/ui/date-picker';

/** Docs demo: an invoice date, a reporting window and a date with a floor. */
export default function DemoDatePicker() {
  const [invoiceDate, setInvoiceDate] = React.useState<DatePickerValue>(new Date(2026, 11, 18));
  const [period, setPeriod] = React.useState<DatePickerValue>([
    new Date(2026, 10, 1),
    new Date(2026, 10, 30),
  ]);

  return (
    <div className="max-w-sm space-y-6">
      <DatePicker
        label="Invoice date"
        value={invoiceDate}
        onValueChange={setInvoiceDate}
        locale="en-IN"
        weekStartsOn={1}
      />

      <DatePicker
        label="Reporting period"
        mode="range"
        value={period}
        onValueChange={setPeriod}
        locale="en-IN"
        min={new Date(2026, 0, 1)}
        max={new Date(2026, 11, 31)}
      />

      <DatePicker
        label="Delivery date (from today)"
        min={new Date()}
        placeholder="dd/mm/yyyy"
        size="sm"
        weekStartsOn={0}
      />

      <DatePicker
        label="GST registration date"
        invalid
        defaultValue={null}
        placeholder="Not set"
      />
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel. */
export function Preview(props: Record<string, unknown>) {
  return <DatePicker {...(props as unknown as DatePickerProps)} />;
}
