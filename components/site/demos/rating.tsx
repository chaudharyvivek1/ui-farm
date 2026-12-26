'use client';

import * as React from 'react';

import { Rating, type RatingProps } from '@/components/ui/rating';

/** Docs demo: a rating input, a half-step score with a review count and a read-only readout. */
export default function DemoRating() {
  const [score, setScore] = React.useState(4);
  const [service, setService] = React.useState(4.5);

  return (
    <div className="max-w-md space-y-8">
      <div className="space-y-2">
        <p className="text-sm font-medium text-[var(--foreground)]">
          How was the onboarding call with Priya Nair?
        </p>
        <Rating value={score} onValueChange={setScore} label="Onboarding call rating" />
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium text-[var(--foreground)]">Delivery experience</p>
        <Rating
          value={service}
          onValueChange={setService}
          step={0.5}
          tone="primary"
          size="lg"
          label="Delivery experience rating"
        />
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium text-[var(--foreground)]">
          Meridian Retail — average review
        </p>
        <Rating
          value={4.5}
          step={0.5}
          readOnly
          count={1284}
          size="md"
          tone="warning"
          label="Average review"
        />
        <Rating value={3} readOnly showValue={false} size="sm" tone="primary" label="Warehouse rating" />
      </div>
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel. */
export function Preview(props: Record<string, unknown>) {
  return <Rating {...(props as unknown as RatingProps)} />;
}
