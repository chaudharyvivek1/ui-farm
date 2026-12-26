'use client';

import * as React from 'react';

import {
  RadioGroup,
  type RadioGroupProps,
  type RadioOption,
} from '@/components/ui/radio-group';

const plans: RadioOption[] = [
  { value: 'starter', label: 'Starter', description: '₹499 per month — one branch, five users.' },
  { value: 'growth', label: 'Growth', description: '₹1,499 per month — five branches, unlimited users.' },
  { value: 'enterprise', label: 'Enterprise', description: 'Custom pricing — SSO, audit log and a dedicated manager.' },
];

const slots: RadioOption[] = [
  { value: 'morning', label: '9 am – 12 pm' },
  { value: 'afternoon', label: '12 pm – 4 pm' },
  { value: 'evening', label: '4 pm – 8 pm' },
];

/** Docs demo: selectable plan cards, an inline delivery slot and an error state. */
export default function DemoRadioGroup() {
  const [plan, setPlan] = React.useState('growth');
  const [slot, setSlot] = React.useState('afternoon');

  return (
    <div className="max-w-2xl space-y-8">
      <RadioGroup
        label="Choose a plan"
        hint="Switch or cancel any time from the billing page."
        variant="cards"
        columns={3}
        options={plans}
        value={plan}
        onValueChange={setPlan}
        name="plan"
      />

      <RadioGroup
        label="Delivery slot"
        orientation="horizontal"
        options={slots}
        value={slot}
        onValueChange={setSlot}
        name="slot"
      />

      <RadioGroup
        label="Payment method"
        hint="We accept UPI, cards and net banking."
        options={[
          { value: 'upi', label: 'UPI', description: 'Pay with any UPI app.' },
          { value: 'card', label: 'Card', description: 'Visa, Mastercard, RuPay.' },
          { value: 'netbanking', label: 'Net banking', description: 'Temporarily unavailable.', disabled: true },
        ]}
        error="Pick a payment method to continue."
        required
        name="payment"
      />
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel. */
export function Preview(props: Record<string, unknown>) {
  return <RadioGroup {...(props as unknown as RadioGroupProps)} />;
}
