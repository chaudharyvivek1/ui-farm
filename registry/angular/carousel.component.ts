import { Component, ElementRef, ViewChild, computed, input, signal } from '@angular/core';

export interface CarouselSlide {
  id: string;
  label?: string;
  src?: string;
}

type Gap = 'none' | 'sm' | 'md' | 'lg';
type Aspect = 'auto' | 'square' | 'video' | 'wide';

const GAP: Record<Gap, string> = { none: '0', sm: '0.5rem', md: '1rem', lg: '1.5rem' };
const RADIUS: Record<string, string> = {
  none: '0px',
  xs: 'var(--radius-xs)',
  sm: 'var(--radius-sm)',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  xl: 'var(--radius-xl)',
};
const ASPECT: Record<Aspect, string> = {
  auto: '',
  square: 'aspect-square',
  video: 'aspect-video',
  wide: 'aspect-[21/9]',
};

@Component({
  selector: 'uif-carousel',
  standalone: true,
  template: `
    <section
      aria-roledescription="carousel"
      [attr.aria-label]="label()"
      class="relative w-full"
      [class]="extraClass()"
      [style]="styleVars()"
      (mouseenter)="paused.set(true)"
      (mouseleave)="paused.set(false)"
    >
      @if (slides().length === 0) {
        <div
          class="grid place-items-center rounded-[var(--cr-radius)] border border-dashed border-[var(--border)] px-4 py-10 text-sm text-[var(--muted)]"
        >
          No slides yet.
        </div>
      } @else {
        <div class="relative">
          <div
            #track
            tabindex="0"
            [attr.aria-label]="label() + ' slides'"
            (scroll)="onScroll($event)"
            class="flex snap-x snap-mandatory gap-[var(--cr-gap)] overflow-x-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] motion-safe:scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            @for (slide of slides(); track slide.id; let i = $index) {
              <div
                role="group"
                aria-roledescription="slide"
                [attr.aria-label]="slide.label ?? i + 1 + ' of ' + slides().length"
                [class]="slideClass()"
                [style.flex-basis]="'calc((100% - (var(--cr-per) - 1) * var(--cr-gap)) / var(--cr-per))'"
              >
                @if (slide.src) {
                  <img [src]="slide.src" [attr.alt]="slide.label ?? ''" class="size-full object-cover" />
                } @else {
                  <div
                    class="grid h-full min-h-40 place-items-center bg-[var(--surface-muted)] text-sm text-[var(--muted)]"
                  >
                    {{ slide.label }}
                  </div>
                }
              </div>
            }
          </div>

          @if (arrows() && slides().length > 1) {
            <button
              type="button"
              aria-label="Previous slide"
              [disabled]="!loop() && edges().start"
              (click)="step(-1)"
              [class]="arrowClass() + ' start-2'"
            >
              <span aria-hidden="true">‹</span>
            </button>
            <button
              type="button"
              aria-label="Next slide"
              [disabled]="!loop() && edges().end"
              (click)="step(1)"
              [class]="arrowClass() + ' end-2'"
            >
              <span aria-hidden="true">›</span>
            </button>
          }
        </div>
      }

      @if ((dots() || showCounter()) && slides().length > 0) {
        <div class="mt-3 flex items-center justify-center gap-3">
          @if (dots() && slides().length > 1) {
            <div class="flex items-center gap-1.5">
              @for (slide of slides(); track slide.id; let i = $index) {
                <button
                  type="button"
                  (click)="goTo(i)"
                  [attr.aria-label]="'Go to slide ' + (i + 1)"
                  [attr.aria-current]="i === index() ? 'true' : null"
                  [class]="dotClass(i)"
                ></button>
              }
            </div>
          }
          @if (showCounter()) {
            <p aria-live="polite" class="text-xs tabular-nums text-[var(--muted)]">
              {{ index() + 1 }} / {{ slides().length }}
            </p>
          }
        </div>
      }
    </section>
  `,
})
export class CarouselComponent {
  @ViewChild('track') track?: ElementRef<HTMLDivElement>;

  readonly slides = input<CarouselSlide[]>([]);
  readonly slidesPerView = input(1);
  readonly gap = input<Gap>('md');
  readonly arrows = input(true);
  readonly dots = input(true);
  readonly loop = input(false);
  readonly radius = input<string>('lg');
  readonly aspect = input<Aspect>('auto');
  readonly showCounter = input(false);
  readonly label = input('Carousel');
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly index = signal(0);
  readonly paused = signal(false);
  readonly edges = signal({ start: true, end: false });

  readonly styleVars = computed<Record<string, string>>(() => ({
    '--cr-radius': RADIUS[this.radius()] ?? this.radius(),
    '--cr-gap': GAP[this.gap()],
    '--cr-per': String(this.slidesPerView()),
  }));

  readonly slideClass = computed(() =>
    [
      'shrink-0 snap-start overflow-hidden rounded-[var(--cr-radius)]',
      ASPECT[this.aspect()],
    ]
      .filter(Boolean)
      .join(' '),
  );

  arrowClass(): string {
    return 'absolute top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface-raised)]/90 text-[var(--foreground)] shadow-[var(--shadow-md)] transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:pointer-events-none disabled:opacity-0';
  }

  dotClass(i: number): string {
    return [
      'h-2 rounded-full transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
      i === this.index() ? 'w-5 bg-[var(--primary)]' : 'w-2 bg-[var(--border-strong)]',
    ].join(' ');
  }

  onScroll(event: Event): void {
    const track = event.target as HTMLDivElement;
    const max = track.scrollWidth - track.clientWidth;
    this.edges.set({ start: track.scrollLeft < 8, end: track.scrollLeft >= max - 8 });
    let nearest = 0;
    let best = Number.POSITIVE_INFINITY;
    Array.from(track.children).forEach((child, i) => {
      const offset = (child as HTMLElement).offsetLeft - track.offsetLeft;
      const distance = Math.abs(offset - track.scrollLeft);
      if (distance < best) {
        best = distance;
        nearest = i;
      }
    });
    this.index.set(nearest);
  }

  goTo(target: number): void {
    const track = this.track?.nativeElement;
    if (!track) return;
    const next = Math.max(0, Math.min(this.slides().length - 1, target));
    const slide = track.children[next] as HTMLElement | undefined;
    if (!slide) return;
    track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: 'smooth' });
    this.index.set(next);
  }

  step(delta: number): void {
    const next = this.index() + delta;
    if (next < 0) {
      if (this.loop()) this.goTo(this.slides().length - 1);
      return;
    }
    if (next > this.slides().length - 1) {
      if (this.loop()) this.goTo(0);
      return;
    }
    this.goTo(next);
  }
}
