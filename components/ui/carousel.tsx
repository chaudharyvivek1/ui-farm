'use client';

import * as React from 'react';

import {
  cx,
  vars,
  radiusOf,
  gapOf,
  type Radius,
  type Gap,
} from '@/lib/ui/props';

export type Slide = {
  id: string;
  content: React.ReactNode;
  /** Alt text or a caption for the slide. */
  label?: string;
};

export type CarouselAspect = 'auto' | 'square' | 'video' | 'wide';

const aspectMap: Record<CarouselAspect, string> = {
  auto: '',
  square: 'aspect-square',
  video: 'aspect-video',
  wide: 'aspect-[21/9]',
};

const reducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export type CarouselProps = React.HTMLAttributes<HTMLElement> & {
  /** Slides: id, content, label. */
  slides?: Slide[];
  /** Slides visible at once. A fraction gives a peek at the next one. */
  slidesPerView?: number;
  /** Space between slides. */
  gap?: Gap;
  /** Prev and next buttons. */
  arrows?: boolean;
  /** Dot navigation. */
  dots?: boolean;
  /** Advance on a timer, paused on hover, focus and reduced motion. */
  autoplay?: boolean;
  /** Autoplay interval in milliseconds. */
  interval?: number;
  /** Wrap from the last slide to the first. */
  loop?: boolean;
  /** Slide corner rounding. */
  radius?: Radius;
  /** Slide aspect ratio. */
  aspect?: CarouselAspect;
  /** Prints '2 / 6'. */
  showCounter?: boolean;
  /** Accessible name of the region. */
  label?: string;
};

export function Carousel({
  slides = [],
  slidesPerView = 1,
  gap = 'md',
  arrows = true,
  dots = true,
  autoplay = false,
  interval = 5000,
  loop = false,
  radius = 'lg',
  aspect = 'auto',
  showCounter = false,
  label = 'Carousel',
  className = '',
  style,
  ...props
}: CarouselProps) {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const [edges, setEdges] = React.useState({ start: true, end: false });

  /* In RTL the track scrolls to negative offsets, so a slide's scroll position
     is measured from the end rather than the start. */
  const offsetOf = (track: HTMLElement, slide: HTMLElement) =>
    getComputedStyle(track).direction === 'rtl'
      ? -(track.scrollWidth - (slide.offsetLeft + slide.offsetWidth))
      : slide.offsetLeft - track.offsetLeft;

  const goTo = React.useCallback(
    (target: number) => {
      const track = trackRef.current;
      if (!track) return;
      const next = Math.max(0, Math.min(slides.length - 1, target));
      const slide = track.children[next] as HTMLElement | undefined;
      if (!slide) return;
      track.scrollTo({
        left: offsetOf(track, slide),
        behavior: reducedMotion() ? 'auto' : 'smooth',
      });
      setIndex(next);
    },
    [slides.length],
  );

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    const scrolled = Math.abs(track.scrollLeft);
    setEdges({
      start: scrolled < 8,
      end: scrolled >= max - 8,
    });
    let nearest = 0;
    let best = Number.POSITIVE_INFINITY;
    Array.from(track.children).forEach((child, i) => {
      const distance = Math.abs(offsetOf(track, child as HTMLElement) - track.scrollLeft);
      if (distance < best) {
        best = distance;
        nearest = i;
      }
    });
    setIndex(nearest);
  };

  /* Autoplay never fights the user: it stops on hover, on focus and when
     the operating system asks for reduced motion. */
  React.useEffect(() => {
    if (!autoplay || paused || slides.length < 2 || reducedMotion()) return;
    const timer = window.setInterval(() => {
      const atEnd = index + 1 >= slides.length;
      if (atEnd && !loop) return;
      goTo(atEnd ? 0 : index + 1);
    }, interval);
    return () => window.clearInterval(timer);
  }, [autoplay, paused, interval, index, loop, slides.length, goTo]);

  const canPrev = loop || !edges.start;
  const canNext = loop || !edges.end;

  const step = (delta: number) => {
    const next = index + delta;
    if (next < 0) {
      if (loop) goTo(slides.length - 1);
      return;
    }
    if (next > slides.length - 1) {
      if (loop) goTo(0);
      return;
    }
    goTo(next);
  };

  const arrowClass =
    'absolute top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface-raised)]/90 text-[var(--foreground)] shadow-[var(--shadow-md)] transition-opacity duration-150 hover:bg-[var(--surface-raised)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:pointer-events-none disabled:opacity-0';

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      className={cx('relative w-full', className)}
      style={vars({
        '--cr-radius': radiusOf(radius),
        '--cr-gap': gapOf(gap),
        '--cr-per': String(slidesPerView),
        ...(style as Record<string, string>),
      })}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      {...props}
    >
      {slides.length === 0 ? (
        <div className="grid place-items-center rounded-[var(--cr-radius)] border border-dashed border-[var(--border)] px-4 py-10 text-sm text-[var(--muted)]">
          No slides yet.
        </div>
      ) : (
        <div className="relative">
          <div
            ref={trackRef}
            tabIndex={0}
            role="group"
            aria-roledescription="carousel"
            aria-label={`${label} slides`}
            onScroll={onScroll}
            className="flex snap-x snap-mandatory gap-[var(--cr-gap)] overflow-x-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] motion-safe:scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {slides.map((slide, i) => (
              <div
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={slide.label ?? `${i + 1} of ${slides.length}`}
                className={cx(
                  'shrink-0 snap-start overflow-hidden rounded-[var(--cr-radius)]',
                  aspectMap[aspect],
                )}
                style={{
                  flexBasis:
                    'calc((100% - (var(--cr-per) - 1) * var(--cr-gap)) / var(--cr-per))',
                }}
              >
                {slide.content}
              </div>
            ))}
          </div>

          {arrows && slides.length > 1 ? (
            <>
              <button
                type="button"
                aria-label="Previous slide"
                disabled={!canPrev}
                onClick={() => step(-1)}
                className={cx(arrowClass, 'start-2')}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-4 rtl:rotate-180"
                >
                  <path d="m15 6-6 6 6 6" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next slide"
                disabled={!canNext}
                onClick={() => step(1)}
                className={cx(arrowClass, 'end-2')}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-4 rtl:rotate-180"
                >
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </button>
            </>
          ) : null}
        </div>
      )}

      {dots || showCounter ? (
        <div className="mt-3 flex items-center justify-center gap-3">
          {dots && slides.length > 1 ? (
            <div className="flex items-center gap-1.5">
              {slides.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === index ? 'true' : undefined}
                  className={cx(
                    'h-2 rounded-full transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
                    i === index
                      ? 'w-5 bg-[var(--primary)]'
                      : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--muted)]',
                  )}
                />
              ))}
            </div>
          ) : null}
          {showCounter ? (
            <p
              aria-live="polite"
              className="text-xs tabular-nums text-[var(--muted)]"
            >
              {Math.min(index + 1, slides.length)} / {slides.length}
            </p>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}

export default Carousel;
