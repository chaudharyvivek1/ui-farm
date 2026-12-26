'use client';

import * as React from 'react';

import { Lightbox, type LightboxImage, type LightboxProps } from '@/components/ui/lightbox';

/** A stand-in photo, so the demo needs no network. */
function shot(label: string, from: string, to: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="1200" height="800" fill="url(#g)"/><text x="600" y="430" font-family="sans-serif" font-size="72" fill="#ffffff" text-anchor="middle">${label}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const photos: LightboxImage[] = [
  {
    id: 'store-1',
    src: shot('Meridian Retail', '#1d4ed8', '#0f766e'),
    alt: 'Meridian Retail flagship store front, Indiranagar',
    caption: 'Meridian Retail — flagship store, Indiranagar, Bengaluru',
    width: 1200,
    height: 800,
  },
  {
    id: 'store-2',
    src: shot('Sharma Supermart', '#b45309', '#0f766e'),
    alt: 'Sharma Supermart aisle end cap, Baner',
    caption: 'Sharma Supermart — Baner, Pune (₹2.8L this month)',
    width: 1200,
    height: 800,
  },
  {
    id: 'store-3',
    src: shot('Iyer Textiles', '#9333ea', '#1d4ed8'),
    alt: 'Iyer Textiles saree display, T. Nagar',
    caption: 'Iyer Textiles — T. Nagar, Chennai (₹1.9L this month)',
    width: 1200,
    height: 800,
  },
  {
    id: 'store-4',
    src: shot('Kohli Electronics', '#be123c', '#7c3aed'),
    alt: 'Kohli Electronics counter, Karol Bagh',
    caption: 'Kohli Electronics — Karol Bagh, Delhi (₹3.4L this month)',
    width: 1200,
    height: 800,
  },
];

/** Shown on the docs page. */
export default function DemoLightbox() {
  const [open, setOpen] = React.useState(false);
  const [index, setIndex] = React.useState(0);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {photos.map((photo, i) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => {
              setIndex(i);
              setOpen(true);
            }}
            aria-label={`Open ${photo.alt}`}
            className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
          >
            <img src={photo.src} alt="" className="aspect-video w-full object-cover" />
          </button>
        ))}
      </div>

      <p className="text-xs text-[var(--muted)]">
        Click a photo. Use the arrow keys to move, + and − to zoom, Escape to close.
      </p>

      <Lightbox
        images={photos}
        index={index}
        open={open}
        onOpenChange={setOpen}
        onIndexChange={setIndex}
        thumbnails
        caption
        zoom
        maxZoom={4}
      />
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel. */
export function Preview(props: Record<string, unknown>) {
  /* The canvas opens the gallery; Escape or the close button must be able to
     close it, so `open` is local state that follows the control. */
  const propOpen = typeof props.open === 'boolean' ? props.open : true;
  const [open, setOpen] = React.useState(propOpen);
  React.useEffect(() => setOpen(propOpen), [propOpen]);

  return (
    <Lightbox
      {...(props as unknown as LightboxProps)}
      open={open}
      onOpenChange={setOpen}
    />
  );
}
