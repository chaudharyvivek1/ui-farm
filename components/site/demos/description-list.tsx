import * as React from 'react';

import {
  DescriptionList,
  type DescriptionListProps,
} from '@/components/ui/description-list';

/** Shown on the docs page. */
export default function DemoDescriptionList() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <DescriptionList
        copyable
        dividers
        items={[
          { term: 'Invoice number', value: 'INV-2041', copyValue: 'INV-2041' },
          { term: 'Client', value: 'Meridian Retail' },
          { term: 'GSTIN', value: '29ABCDE1234F1Z5', copyValue: '29ABCDE1234F1Z5' },
          { term: 'Issued', value: '18/11/2026' },
          { term: 'Due', value: '18/12/2026' },
          { term: 'Amount', value: '₹1,24,500.00' },
          { term: 'Notes', value: null }
        ]}
      />

      <DescriptionList
        columns={2}
        dividers
        layout="stacked"
        items={[
          { term: 'Plan', value: 'Growth — 25 seats' },
          { term: 'Billing cycle', value: 'Monthly' },
          { term: 'Next charge', value: '₹38,400 on 01/01/2027' },
          { term: 'Payment method', value: 'UPI — priya@okhdfcbank' },
          { term: 'Owner', value: 'Priya Nair' },
          { term: 'Support tier', value: 'Priority, 4-hour response' }
        ]}
      />
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel. */
export function Preview(props: Record<string, unknown>) {
  return <DescriptionList {...(props as unknown as DescriptionListProps)} />;
}
