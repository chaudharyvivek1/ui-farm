import * as React from 'react';

import { Carousel, type CarouselProps, type Slide } from '@/components/ui/carousel';

function Panel({
  title,
  note,
  tone,
}: {
  title: string;
  note: string;
  tone: string;
}) {
  return (
    <div
      className="flex h-full w-full flex-col justify-end gap-1 p-6"
      style={{ background: `linear-gradient(140deg, ${tone}, transparent 85%)` }}
    >
      <p className="text-lg font-semibold text-[var(--foreground)]">{title}</p>
      <p className="text-sm text-[var(--muted)]">{note}</p>
    </div>
  );
}

const slides: Slide[] = [
  {
    id: 'store-1',
    label: 'Meridian Retail flagship, Indiranagar',
    content: (
      <Panel
        title="Meridian Retail"
        note="Flagship store, Indiranagar — Bengaluru"
        tone="var(--chart-1)"
      />
    ),
  },
  {
    id: 'store-2',
    label: 'Sharma Supermart, Baner',
    content: (
      <Panel
        title="Sharma Supermart"
        note="Baner — Pune, ₹2.8L this month"
        tone="var(--chart-2)"
      />
    ),
  },
  {
    id: 'store-3',
    label: 'Iyer Textiles, T. Nagar',
    content: (
      <Panel
        title="Iyer Textiles"
        note="T. Nagar — Chennai, ₹1.9L this month"
        tone="var(--chart-3)"
      />
    ),
  },
  {
    id: 'store-4',
    label: 'Kohli Electronics, Karol Bagh',
    content: (
      <Panel
        title="Kohli Electronics"
        note="Karol Bagh — Delhi, ₹3.4L this month"
        tone="var(--chart-4)"
      />
    ),
  },
];

/** Shown on the docs page. */
export default function DemoCarousel() {
  return (
    <div className="space-y-8">
      <Carousel
        slides={slides}
        aspect="video"
        showCounter
        radius="lg"
        label="Store highlights"
      />

      <Carousel
        slides={slides}
        slidesPerView={1.5}
        gap="sm"
        arrows={false}
        aspect="video"
        radius="md"
        label="Store highlights, peek"
      />
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel. */
export function Preview(props: Record<string, unknown>) {
  return <Carousel {...(props as unknown as CarouselProps)} />;
}
