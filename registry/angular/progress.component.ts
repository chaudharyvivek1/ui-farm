import { Component, computed, input } from '@angular/core';

type Tone = 'primary' | 'accent' | 'success' | 'warning' | 'danger';
type Size = 'sm' | 'md';

const RADIUS: Record<string, string> = {
  none: '0px',
  xs: 'var(--radius-xs)',
  sm: 'var(--radius-sm)',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  xl: 'var(--radius-xl)',
  full: '9999px',
};

const HEIGHTS: Record<Size, string> = {
  sm: '0.375rem',
  md: '0.625rem',
};

@Component({
  selector: 'uif-progress',
  standalone: true,
  template: `
    <div [style.--progress-radius]="radiusValue()" [style.--progress-h]="height()">
      @if (showValue() || label()) {
        <div class="mb-1.5 flex items-center justify-between text-xs font-medium text-[var(--muted)]">
          <span>{{ label() }}</span>
          @if (showValue() && !indeterminate()) {
            <span>{{ roundedPercent() }}%</span>
          }
        </div>
      }

      <div
        role="progressbar"
        [attr.aria-valuenow]="indeterminate() ? null : value()"
        [attr.aria-valuemin]="0"
        [attr.aria-valuemax]="max()"
        [attr.aria-busy]="indeterminate() || null"
        [attr.aria-label]="label() || 'Progress'"
        class="h-[var(--progress-h)] w-full overflow-hidden rounded-[var(--progress-radius)] bg-[var(--surface-muted)]"
      >
        @if (indeterminate()) {
          <div [class]="indeterminateClasses()"></div>
        } @else {
          <div [class]="barClasses()" [style.width.%]="percent()"></div>
        }
      </div>
    </div>
  `,
})
export class ProgressComponent {
  readonly value = input(0);
  readonly max = input(100);
  readonly tone = input<Tone>('primary');
  /** Shows "value%" on the right. */
  readonly showValue = input(false);
  /** Accessible label; falls back to the value. */
  readonly label = input('');
  readonly size = input<Size>('md');
  /** Corner rounding: a token name or a number of pixels. */
  readonly radius = input<string | number>('full');
  /** The total is unknown: a moving bar with no aria-valuenow. */
  readonly indeterminate = input(false);

  private readonly tones: Record<Tone, string> = {
    primary: 'bg-[var(--primary)]',
    accent: 'bg-[var(--accent)]',
    success: 'bg-[var(--success)]',
    warning: 'bg-[var(--warning)]',
    danger: 'bg-[var(--danger)]',
  };

  readonly percent = computed(() =>
    Math.min(100, Math.max(0, (this.value() / this.max()) * 100)),
  );

  readonly roundedPercent = computed(() => Math.round(this.percent()));

  readonly height = computed(() => HEIGHTS[this.size()]);

  readonly radiusValue = computed(() => this.resolveRadius(this.radius()));

  readonly barClasses = computed(() =>
    [
      'h-full rounded-[var(--progress-radius)] transition-[width] duration-500 ease-out motion-reduce:transition-none',
      this.tones[this.tone()],
    ].join(' '),
  );

  readonly indeterminateClasses = computed(() =>
    [
      'h-full w-2/5 animate-pulse rounded-[var(--progress-radius)] motion-reduce:animate-none',
      this.tones[this.tone()],
    ].join(' '),
  );

  private resolveRadius(value: string | number): string {
    return typeof value === 'number' ? `${value}px` : (RADIUS[value] ?? value);
  }
}
