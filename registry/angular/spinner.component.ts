import { CommonModule } from '@angular/common';
import { Component, computed, effect, input, signal } from '@angular/core';

export type SpinnerSize = 'xs' | 'sm' | 'md' | 'lg';
export type SpinnerTone = 'primary' | 'accent' | 'current';
export type SpinnerVariant = 'ring' | 'dots' | 'bar';

const RING_SIZE: Record<SpinnerSize, string> = {
  xs: 'size-3 border',
  sm: 'size-4 border-2',
  md: 'size-6 border-2',
  lg: 'size-8 border-[3px]',
};

const DOT_SIZE: Record<SpinnerSize, string> = {
  xs: 'size-1',
  sm: 'size-1.5',
  md: 'size-2',
  lg: 'size-2.5',
};

const BAR_HEIGHT: Record<SpinnerSize, string> = {
  xs: 'h-0.5',
  sm: 'h-1',
  md: 'h-1.5',
  lg: 'h-2',
};

const TONE_COLOR: Record<SpinnerTone, string> = {
  primary: 'var(--primary)',
  accent: 'var(--accent)',
  current: 'currentColor',
};

@Component({
  selector: 'uif-spinner',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (visible()) {
      <span role="status" [class]="classes()" [style.--sp-color]="colorValue()">
        @if (variant() === 'ring') {
          <span aria-hidden="true" [class]="ringClasses()"></span>
        }

        @if (variant() === 'dots') {
          <span aria-hidden="true" class="inline-flex items-center gap-1">
            @for (dot of dots; track dot) {
              <span
                [class]="dotClasses()"
                [style.animation-delay]="dot * 160 + 'ms'"
              ></span>
            }
          </span>
        }

        @if (variant() === 'bar') {
          <span aria-hidden="true" [class]="barClasses()">
            <span
              class="block h-full w-2/5 animate-pulse rounded-full bg-[var(--sp-color)] motion-reduce:animate-none"
            ></span>
          </span>
        }

        @if (showLabel()) {
          <span class="text-sm text-[var(--muted)]">{{ label() }}</span>
        } @else {
          <span class="sr-only">{{ label() }}</span>
        }
      </span>
    }
  `,
})
export class SpinnerComponent {
  /** 12, 16, 24 or 32 px. */
  readonly size = input<SpinnerSize>('md');
  /** `current` inherits the text colour. */
  readonly tone = input<SpinnerTone>('primary');
  /** `ring` is the default; `dots` for inline use, `bar` for page transitions. */
  readonly variant = input<SpinnerVariant>('ring');
  /** Screen-reader text, or a visible label when `showLabel` is set. */
  readonly label = input('Loading');
  /** Renders the label next to the ring. */
  readonly showLabel = input(false);
  /** Milliseconds before the spinner appears. A fast request shows nothing. */
  readonly delay = input(0);
  /** Centres the spinner in its parent. */
  readonly centered = input(false);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly dots = [0, 1, 2];

  /** Stays false until `delay` has passed. */
  readonly visible = signal(true);

  readonly colorValue = computed(() => TONE_COLOR[this.tone()]);

  readonly classes = computed(() =>
    [
      'inline-flex items-center gap-2 text-[var(--sp-color)]',
      this.centered() ? 'w-full justify-center' : '',
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' '),
  );

  readonly ringClasses = computed(() =>
    [
      'shrink-0 animate-spin rounded-full border-t-transparent border-[var(--sp-color)] motion-reduce:animate-none',
      RING_SIZE[this.size()],
    ].join(' '),
  );

  readonly dotClasses = computed(() =>
    [
      'animate-pulse rounded-full bg-[var(--sp-color)] motion-reduce:animate-none',
      DOT_SIZE[this.size()],
    ].join(' '),
  );

  readonly barClasses = computed(() =>
    [
      'w-full overflow-hidden rounded-full bg-[var(--sp-color)]/20',
      BAR_HEIGHT[this.size()],
    ].join(' '),
  );

  constructor() {
    effect(
      (onCleanup) => {
        const delay = this.delay();
        if (delay <= 0) {
          this.visible.set(true);
          return;
        }
        this.visible.set(false);
        const timer = setTimeout(() => this.visible.set(true), delay);
        onCleanup(() => clearTimeout(timer));
      },
      { allowSignalWrites: true },
    );
  }
}
