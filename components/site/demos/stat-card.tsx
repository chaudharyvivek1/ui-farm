import * as React from 'react';

import { StatCard, type StatCardProps } from '@/components/ui/stat-card';

function IconRupee() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 4h12M6 9h12M16 4c0 5-4 5-8 5l8 11" />
    </svg>
  );
}

function Sparkline() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 40"
      preserveAspectRatio="none"
      className="size-full text-[var(--primary)]"
    >
      <polyline
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        points="2,32 18,26 34,28 50,18 66,22 82,12 98,15 118,4"
      />
    </svg>
  );
}

/** Shown on the docs page. */
export default function DemoStatCard() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        label="Revenue this month"
        value="₹18.4L"
        delta={12.4}
        deltaLabel="vs last month"
        hint="Net of refunds and GST"
        icon={<IconRupee />}
      />
      <StatCard
        label="Active stores"
        value="1,284"
        delta={3.1}
        deltaLabel="vs last month"
        chart={<Sparkline />}
      />
      <StatCard
        label="Churn rate"
        value="3.2%"
        delta={-0.6}
        deltaLabel="vs last month"
        upIsGood={false}
      />
      <StatCard label="Average order value" value="₹2,340" loading />
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel. */
export function Preview(props: Record<string, unknown>) {
  return <StatCard {...(props as unknown as StatCardProps)} />;
}
