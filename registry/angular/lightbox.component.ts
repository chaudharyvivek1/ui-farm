import { CommonModule } from '@angular/common';
import { Component, ElementRef, computed, effect, input, model, signal, viewChild } from '@angular/core';

export type LightboxImage = {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
};

const CONTROL_CLASS =
  'grid size-9 shrink-0 place-items-center rounded-full text-[var(--foreground)] transition-colors duration-150 hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:pointer-events-none disabled:opacity-40';

const NAV_CLASS =
  'absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface-raised)]/85 text-[var(--foreground)] shadow-[var(--shadow-md)] transition-colors duration-150 hover:bg-[var(--surface-raised)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]';

@Component({
  selector: 'uif-lightbox',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (current(); as image) {
      <dialog
        #dialog
        aria-label="Image viewer"
        [class]="dialogClasses()"
        (cancel)="onCancel($event)"
        (click)="onDialogClick($event)"
        (keydown)="onKeyDown($event)"
      >
        <div class="flex h-full w-full flex-col bg-[var(--background)] text-[var(--foreground)]">
          <div class="flex shrink-0 items-center gap-3 border-b border-[var(--border)] px-3 py-2 text-sm">
            <button type="button" aria-label="Close viewer" (click)="close()" [class]="controlClass">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                class="size-4"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>

            <span aria-live="polite" class="flex-1 text-center tabular-nums text-[var(--muted)]">
              {{ index() + 1 }} / {{ total() }}
            </span>

            @if (zoom()) {
              <div class="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Zoom out"
                  [disabled]="scale() <= 1"
                  (click)="setZoom(scale() - 0.5)"
                  [class]="controlClass"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    class="size-4"
                  >
                    <path d="M5 12h14" />
                  </svg>
                </button>
                <span class="w-12 text-center text-xs tabular-nums text-[var(--muted)]">
                  {{ zoomPercent() }}%
                </span>
                <button
                  type="button"
                  aria-label="Zoom in"
                  [disabled]="scale() >= maxZoom()"
                  (click)="setZoom(scale() + 0.5)"
                  [class]="controlClass"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    class="size-4"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </button>
              </div>
            }
          </div>

          <div
            #stage
            [class]="stageClasses()"
            (wheel)="onWheel($event)"
            (pointerdown)="onPointerDown($event)"
            (pointermove)="onPointerMove($event)"
            (pointerup)="endDrag($event)"
            (pointercancel)="endDrag($event)"
          >
            @if (failed()) {
              <div class="max-w-sm text-center text-sm text-[var(--muted)]">
                <p class="font-medium text-[var(--foreground)]">This image could not be loaded.</p>
                <p class="mt-1 break-words">{{ image.alt }}</p>
              </div>
            } @else {
              @if (!loaded()) {
                <span
                  aria-hidden="true"
                  class="absolute size-8 animate-spin rounded-full border-2 border-[var(--border)] border-t-[var(--primary)] motion-reduce:animate-none"
                ></span>
              }
              <img
                [src]="image.src"
                [attr.alt]="image.alt"
                [attr.width]="image.width ?? null"
                [attr.height]="image.height ?? null"
                draggable="false"
                (load)="loaded.set(true)"
                (error)="failed.set(true)"
                [style.transform]="imageTransform()"
                [class]="imageClasses()"
              />
            }

            @if (total() > 1) {
              <button
                type="button"
                aria-label="Previous image"
                (click)="move(-1)"
                [class]="navClasses('start-3')"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="size-5 rtl:rotate-180"
                >
                  <path d="m15 6-6 6 6 6" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next image"
                (click)="move(1)"
                [class]="navClasses('end-3')"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="size-5 rtl:rotate-180"
                >
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </button>
            }
          </div>

          @if (caption() && image.caption) {
            <p class="shrink-0 px-4 pb-2 text-center text-sm text-[var(--muted)]">
              {{ image.caption }}
            </p>
          }

          @if (thumbnails() && total() > 1) {
            <div class="flex shrink-0 gap-2 overflow-x-auto border-t border-[var(--border)] p-3">
              @for (thumb of images(); track thumb.id; let i = $index) {
                <button
                  type="button"
                  [attr.aria-label]="'Show image ' + (i + 1)"
                  [attr.aria-current]="i === index() ? 'true' : null"
                  (click)="pick(i)"
                  [class]="thumbClasses(i)"
                >
                  <img [src]="thumb.src" alt="" class="size-full object-cover" />
                </button>
              }
            </div>
          }
        </div>
      </dialog>
    }
  `,
})
export class LightboxComponent {
  /** The set. */
  readonly images = input<LightboxImage[]>([]);
  /** Controlled visibility. */
  readonly open = model(false);
  /** Current image. */
  readonly index = model(0);
  /** Enables zoom and pan. */
  readonly zoom = input(true);
  /** Upper zoom limit. */
  readonly maxZoom = input(4);
  /** Shows the thumbnail strip. */
  readonly thumbnails = input(false);
  /** Shows the image caption. */
  readonly caption = input(true);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly scale = signal(1);
  readonly offset = signal({ x: 0, y: 0 });
  readonly loaded = signal(false);
  readonly failed = signal(false);

  readonly controlClass = CONTROL_CLASS;

  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');
  private drag: { x: number; y: number; ox: number; oy: number } | null = null;

  readonly total = computed(() => this.images().length);

  /** The image on screen; undefined when the set is empty. */
  readonly current = computed(() => {
    const images = this.images();
    if (images.length === 0) return undefined;
    const index = Math.min(Math.max(this.index(), 0), images.length - 1);
    return images[index];
  });

  readonly zoomPercent = computed(() => Math.round(this.scale() * 100));

  readonly dialogClasses = computed(() =>
    [
      'fixed inset-0 m-0 h-full max-h-none w-full max-w-none border-0 bg-transparent p-0 backdrop:bg-[var(--overlay)] backdrop:backdrop-blur-sm',
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' '),
  );

  readonly stageClasses = computed(() =>
    [
      'relative flex min-h-0 flex-1 touch-none items-center justify-center overflow-hidden p-4',
      this.scale() > 1 ? 'cursor-grab active:cursor-grabbing' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );

  readonly imageClasses = computed(() =>
    [
      'max-h-full max-w-full select-none object-contain transition-transform duration-150 motion-reduce:transition-none',
      this.loaded() ? 'opacity-100' : 'opacity-0',
    ].join(' '),
  );

  readonly imageTransform = computed(
    () => `translate(${this.offset().x}px, ${this.offset().y}px) scale(${this.scale()})`,
  );

  constructor() {
    /* Open and close the native dialog, which supplies the top layer, the
       focus trap and Escape. */
    effect(() => {
      const element = this.dialog()?.nativeElement;
      if (!element) return;
      if (this.open() && !element.open) element.showModal();
      if (!this.open() && element.open) element.close();
    });

    /* A full-screen viewer must not let the page scroll underneath it. */
    effect((onCleanup) => {
      if (!this.open()) return;
      const previous = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      onCleanup(() => {
        document.body.style.overflow = previous;
      });
    });

    /* A new image starts fresh: no zoom, no pan, nothing loaded yet. */
    effect(
      () => {
        this.index();
        this.open();
        this.scale.set(1);
        this.offset.set({ x: 0, y: 0 });
        this.loaded.set(false);
        this.failed.set(false);
      },
      { allowSignalWrites: true },
    );
  }

  navClasses(side: 'start-3' | 'end-3'): string {
    return [NAV_CLASS, side].join(' ');
  }

  thumbClasses(i: number): string {
    return [
      'size-14 shrink-0 overflow-hidden rounded-[var(--radius-sm)] border-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
      i === this.index()
        ? 'border-[var(--foreground)]'
        : 'border-transparent opacity-60 hover:opacity-100',
    ].join(' ');
  }

  /** Move by `delta`, wrapping around the set. */
  move(delta: number): void {
    const total = this.total();
    if (total < 2) return;
    this.index.set((((this.index() + delta) % total) + total) % total);
  }

  pick(i: number): void {
    this.setZoom(1);
    this.index.set(i);
  }

  setZoom(value: number): void {
    const next = Math.min(this.maxZoom(), Math.max(1, value));
    this.scale.set(next);
    if (next === 1) this.offset.set({ x: 0, y: 0 });
  }

  close(): void {
    this.open.set(false);
  }

  onCancel(event: Event): void {
    event.preventDefault();
    this.open.set(false);
  }

  onDialogClick(event: MouseEvent): void {
    if (event.target === this.dialog()?.nativeElement) this.open.set(false);
  }

  onWheel(event: WheelEvent): void {
    if (!this.zoom()) return;
    if (window.matchMedia('(max-width: 767px)').matches) return;
    event.preventDefault();
    this.setZoom(this.scale() - event.deltaY * 0.002);
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.move(1);
      return;
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.move(-1);
      return;
    }
    if (!this.zoom()) return;
    if (event.key === '+' || event.key === '=') {
      event.preventDefault();
      this.setZoom(this.scale() + 0.5);
    }
    if (event.key === '-') {
      event.preventDefault();
      this.setZoom(this.scale() - 0.5);
    }
    if (event.key === '0') {
      event.preventDefault();
      this.setZoom(1);
    }
  }

  onPointerDown(event: PointerEvent): void {
    if (this.scale() <= 1) return;
    const target = event.currentTarget as HTMLElement;
    target.setPointerCapture(event.pointerId);
    this.drag = {
      x: event.clientX,
      y: event.clientY,
      ox: this.offset().x,
      oy: this.offset().y,
    };
  }

  onPointerMove(event: PointerEvent): void {
    const start = this.drag;
    if (!start) return;
    this.offset.set({
      x: start.ox + (event.clientX - start.x),
      y: start.oy + (event.clientY - start.y),
    });
  }

  endDrag(event: PointerEvent): void {
    this.drag = null;
    const target = event.currentTarget as HTMLElement;
    if (target.hasPointerCapture(event.pointerId)) {
      target.releasePointerCapture(event.pointerId);
    }
  }
}
