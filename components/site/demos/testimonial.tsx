import * as React from 'react';

import { Testimonial } from '@/components/ui/testimonial';

const logo = (
  <svg viewBox="0 0 120 24" fill="none" aria-hidden="true" className="h-6 w-auto">
    <rect x="1" y="4" width="16" height="16" rx="4" fill="var(--primary)" opacity="0.18" />
    <path d="M5 12h8M9 8v8" stroke="var(--primary)" strokeWidth="1.6" strokeLinecap="round" />
    <text x="24" y="17" fill="currentColor" fontSize="11" fontWeight="600">
      Meridian Retail
    </text>
  </svg>
);

/** Card, large quote and compact strip. */
export default function DemoTestimonial() {
  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Testimonial
          quote="We used to close the month on the 9th. With Orbit Books the reconciliation is done by the 2nd, and I have stopped chasing cashiers for slips."
          author="Priya Nair"
          role="Finance Controller"
          company="Meridian Retail"
          rating={5}
          logo={logo}
          href="#"
        />

        <Testimonial
          quote="Our three counters in Pune all bill into one GSTIN now. The e-way bill step alone saves us about four hours a week."
          author="Rohit Sharma"
          role="Owner"
          company="Kavya Textiles"
          rating={4}
        />
      </div>

      <Testimonial
        variant="quote"
        quote="It is the first billing tool our staff asked to keep after the trial."
        author="Anjali Deshmukh"
        role="Operations Head"
        company="Orbit Logistics"
        rating={5}
      />

      <div className="divide-y divide-[var(--border)] rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]">
        {[
          {
            quote: 'Closed 1,200 invoices in a day without a single mismatch.',
            author: 'Vikram Iyer',
            role: 'Accounts Manager',
            company: 'Sunrise Foods',
          },
          {
            quote: 'The UPI link gets paid before the customer leaves the counter.',
            author: 'Sneha Patil',
            role: 'Store Manager',
            company: 'Meridian Retail',
          },
        ].map((row) => (
          <div key={row.author} className="p-4">
            <Testimonial variant="compact" {...row} />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel.
 *  The quote and author get defaults so the preview never renders empty. */
export function Preview(props: Record<string, unknown>) {
  return (
    <Testimonial
      {...({
        quote:
          'We used to close the month on the 9th. With Orbit Books the reconciliation is done by the 2nd.',
        author: 'Priya Nair',
        ...props,
      } as unknown as React.ComponentProps<typeof Testimonial>)}
    />
  );
}
