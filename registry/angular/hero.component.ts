import { Component, computed, input } from '@angular/core';

type Align = 'left' | 'center';
type MediaPosition = 'right' | 'bottom' | 'none';
type Tone = 'background' | 'surface' | 'gradient';
type Size = 'sm' | 'md' | 'lg';

const SIZE: Record<Size, { pad: string; title: string; gap: string }> = {
  sm: { pad: 'clamp(2.5rem, 6vw, 3.5rem)', title: 'clamp(1.75rem, 3.5vw, 2.25rem)', gap: '1.25rem' },
  md: { pad: 'clamp(3.5rem, 8vw, 5rem)', title: 'clamp(2.25rem, 5vw, 3rem)', gap: '1.25rem' },
  lg: { pad: 'clamp(5rem, 11vw, 8rem)', title: 'clamp(2.75rem, 7vw, 4rem)', gap: '1.5rem' },
};

const TONE: Record<Tone, string> = {
  background: 'bg-[var(--background)]',
  surface: 'bg-[var(--surface)]',
  gradient:
    'bg-[radial-gradient(60%_60%_at_50%_0%,color-mix(in_oklab,var(--primary)_14%,transparent),transparent)]',
};

@Component({
  selector: 'uif-hero',
  standalone: true,
  template: `
    <section
      [class]="classes()"
      [style.--hero-pad]="s().pad"
      [style.--hero-title]="s().title"
      [style.--hero-gap]="s().gap"
    >
      <div [class]="gridClass()">
        <div [class]="bodyClass()">
          @if (eyebrow()) {
            <p
              class="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--muted)]"
            >
              {{ eyebrow() }}
            </p>
          }
          <h1
            class="text-[length:var(--hero-title)] font-bold leading-[1.05] tracking-tight text-balance text-[var(--foreground)]"
          >
            {{ title() }}
          </h1>
          @if (description()) {
            <p [class]="descClass()">{{ description() }}</p>
          }
          <div class="flex flex-wrap items-center gap-3 pt-1" [class.justify-center]="centered()">
            <ng-content select="[hero-actions]" />
          </div>
          <div class="pt-4"><ng-content select="[hero-proof]" /></div>
        </div>
        @if (showMedia()) {
          <div class="relative min-w-0"><ng-content select="[hero-media]" /></div>
        }
      </div>
    </section>
  `,
})
export class HeroComponent {
  readonly eyebrow = input('');
  readonly title = input.required<string>();
  readonly description = input('');
  readonly align = input<Align>('left');
  readonly mediaPosition = input<MediaPosition>('right');
  readonly tone = input<Tone>('background');
  readonly size = input<Size>('md');
  /** True when the consumer projected a [hero-media] element. */
  readonly hasMedia = input(false);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly s = computed(() => SIZE[this.size()]);
  readonly centered = computed(() => this.align() === 'center');
  readonly showMedia = computed(() => this.hasMedia() && this.mediaPosition() !== 'none');

  readonly classes = computed(() =>
    [
      'relative w-full overflow-hidden py-[var(--hero-pad)]',
      TONE[this.tone()],
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' '),
  );

  readonly gridClass = computed(() =>
    [
      'mx-auto grid w-full max-w-6xl items-center gap-10 px-6',
      this.showMedia() && this.mediaPosition() === 'right' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1',
      this.centered() ? 'text-center' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );

  readonly bodyClass = computed(() =>
    ['min-w-0 space-y-[var(--hero-gap)]', this.centered() ? 'mx-auto max-w-2xl' : '']
      .filter(Boolean)
      .join(' '),
  );

  readonly descClass = computed(() =>
    [
      'max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg',
      this.centered() ? 'mx-auto' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );
}
