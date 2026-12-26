'use client';

import * as React from 'react';

import { cx } from '@/lib/ui/props';

export type LightboxImage = {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
};

export type LightboxProps = {
  /** The set. */
  images?: LightboxImage[];
  /** Current image. */
  index?: number;
  /** Controlled visibility. */
  open: boolean;
  /** Called on close. */
  onOpenChange?: (open: boolean) => void;
  /** Called when the image changes. */
  onIndexChange?: (index: number) => void;
  /** Enables zoom and pan. */
  zoom?: boolean;
  /** Upper zoom limit. */
  maxZoom?: number;
  /** Shows the thumbnail strip. */
  thumbnails?: boolean;
  /** Shows the image caption. */
  caption?: boolean;
  className?: string;
};

const controlClass =
  'grid size-9 shrink-0 place-items-center rounded-full text-[var(--foreground)] transition-colors duration-150 hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:pointer-events-none disabled:opacity-40';

const navClass =
  'absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface-raised)]/85 text-[var(--foreground)] shadow-[var(--shadow-md)] transition-colors duration-150 hover:bg-[var(--surface-raised)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]';

export function Lightbox({
  images = [],
  index = 0,
  open,
  onOpenChange,
  onIndexChange,
  zoom = true,
  maxZoom = 4,
  thumbnails = false,
  caption = true,
  className = '',
}: LightboxProps) {
  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const drag = React.useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);

  const [scale, setScale] = React.useState(1);
  const [offset, setOffset] = React.useState({ x: 0, y: 0 });
  const [loaded, setLoaded] = React.useState(false);
  const [failed, setFailed] = React.useState(false);

  const total = images.length;
  const current = images[Math.min(Math.max(index, 0), Math.max(total - 1, 0))];

  /* Open and close the native dialog, which supplies the top layer, the
     focus trap and Escape. */
  React.useEffect(() => {
    const element = dialogRef.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);

  /* A full-screen viewer must not let the page scroll underneath it. */
  React.useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  React.useEffect(() => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
    setLoaded(false);
    setFailed(false);
  }, [index, open]);

  const move = React.useCallback(
    (delta: number) => {
      if (total < 2) return;
      onIndexChange?.(((index + delta) % total + total) % total);
    },
    [index, total, onIndexChange],
  );

  /* Wheel zoom needs a non-passive listener, and it stays out of the way on
     touch devices, where pinch already exists. */
  React.useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !open || !zoom) return;
    const onWheel = (event: WheelEvent) => {
      if (window.matchMedia('(max-width: 767px)').matches) return;
      event.preventDefault();
      setScale((value) =>
        Math.min(maxZoom, Math.max(1, value - event.deltaY * 0.002)),
      );
    };
    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => stage.removeEventListener('wheel', onWheel);
  }, [open, zoom, maxZoom]);

  const setZoom = (value: number) => {
    const next = Math.min(maxZoom, Math.max(1, value));
    setScale(next);
    if (next === 1) setOffset({ x: 0, y: 0 });
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      move(1);
      return;
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      move(-1);
      return;
    }
    if (!zoom) return;
    if (event.key === '+' || event.key === '=') {
      event.preventDefault();
      setZoom(scale + 0.5);
    }
    if (event.key === '-') {
      event.preventDefault();
      setZoom(scale - 0.5);
    }
    if (event.key === '0') {
      event.preventDefault();
      setZoom(1);
    }
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (scale <= 1) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      x: event.clientX,
      y: event.clientY,
      ox: offset.x,
      oy: offset.y,
    };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    if (!start) return;
    setOffset({
      x: start.ox + (event.clientX - start.x),
      y: start.oy + (event.clientY - start.y),
    });
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    drag.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  if (!current) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-label="Image viewer"
      onCancel={(event) => {
        event.preventDefault();
        onOpenChange?.(false);
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onOpenChange?.(false);
      }}
      onKeyDown={onKeyDown}
      className={cx(
        'fixed inset-0 m-0 h-full max-h-none w-full max-w-none border-0 bg-transparent p-0 backdrop:bg-[var(--overlay)] backdrop:backdrop-blur-sm',
        className,
      )}
    >
      <div className="flex h-full w-full flex-col bg-[var(--background)] text-[var(--foreground)]">
        <div className="flex shrink-0 items-center gap-3 border-b border-[var(--border)] px-3 py-2 text-sm">
          <button
            type="button"
            aria-label="Close viewer"
            onClick={() => onOpenChange?.(false)}
            className={controlClass}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              className="size-4"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>

          <span
            aria-live="polite"
            className="flex-1 text-center tabular-nums text-[var(--muted)]"
          >
            {index + 1} / {total}
          </span>

          {zoom ? (
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Zoom out"
                disabled={scale <= 1}
                onClick={() => setZoom(scale - 0.5)}
                className={controlClass}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  className="size-4"
                >
                  <path d="M5 12h14" />
                </svg>
              </button>
              <span className="w-12 text-center text-xs tabular-nums text-[var(--muted)]">
                {Math.round(scale * 100)}%
              </span>
              <button
                type="button"
                aria-label="Zoom in"
                disabled={scale >= maxZoom}
                onClick={() => setZoom(scale + 0.5)}
                className={controlClass}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  className="size-4"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </div>
          ) : null}
        </div>

        <div
          ref={stageRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className={cx(
            'relative flex min-h-0 flex-1 touch-none items-center justify-center overflow-hidden p-4',
            scale > 1 && 'cursor-grab active:cursor-grabbing',
          )}
        >
          {failed ? (
            <div className="max-w-sm text-center text-sm text-[var(--muted)]">
              <p className="font-medium text-[var(--foreground)]">
                This image could not be loaded.
              </p>
              <p className="mt-1 break-words">{current.alt}</p>
            </div>
          ) : (
            <>
              {!loaded ? (
                <span
                  aria-hidden="true"
                  className="absolute size-8 animate-spin rounded-full border-2 border-[var(--border)] border-t-[var(--primary)] motion-reduce:animate-none"
                />
              ) : null}
              <img
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                draggable={false}
                onLoad={() => setLoaded(true)}
                onError={() => setFailed(true)}
                style={{
                  transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
                }}
                className={cx(
                  'max-h-full max-w-full select-none object-contain transition-transform duration-150 motion-reduce:transition-none',
                  loaded ? 'opacity-100' : 'opacity-0',
                )}
              />
            </>
          )}

          {total > 1 ? (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => move(-1)}
                className={cx(navClass, 'start-3')}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-5 rtl:rotate-180"
                >
                  <path d="m15 6-6 6 6 6" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() => move(1)}
                className={cx(navClass, 'end-3')}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-5 rtl:rotate-180"
                >
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </button>
            </>
          ) : null}
        </div>

        {caption && current.caption ? (
          <p className="shrink-0 px-4 pb-2 text-center text-sm text-[var(--muted)]">
            {current.caption}
          </p>
        ) : null}

        {thumbnails && total > 1 ? (
          <div className="flex shrink-0 gap-2 overflow-x-auto border-t border-[var(--border)] p-3">
            {images.map((image, i) => (
              <button
                key={image.id}
                type="button"
                aria-label={`Show image ${i + 1}`}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => {
                  setZoom(1);
                  onIndexChange?.(i);
                }}
                className={cx(
                  'size-14 shrink-0 overflow-hidden rounded-[var(--radius-sm)] border-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
                  i === index
                    ? 'border-[var(--foreground)]'
                    : 'border-transparent opacity-60 hover:opacity-100',
                )}
              >
                <img src={image.src} alt="" className="size-full object-cover" />
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </dialog>
  );
}

export default Lightbox;
