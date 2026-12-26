import { Component, computed, input } from '@angular/core';

type Variant = 'block' | 'text' | 'circle' | 'card';

const RADIUS: Record<string, string> = {
  none: '0px',
  xs: 'var(--radius-xs)',
  sm: 'var(--radius-sm)',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  xl: 'var(--radius-xl)',
  full: '9999px',
};

const SHAPES: Record<Variant, string> = {
  block: 'h-4 w-full',
  text: 'h-3.5 w-3/4',
  circle: 'size-10',
  card: 'h-40 w-full',
};

/* The radius each shape defaults to when no radius input is given. */
const DEFAULT_RADIUS: Record<Variant, string> = {
  block: 'md',
  text: 'md',
  circle: 'full',
  card: 'xl',
};

@Component({
  selector: 'uif-skeleton',
  standalone: true,
  template: `
    @if (count() > 1) {
      <div aria-hidden="true" class="space-y-2.5" [style.--sk-radius]="radiusValue()">
        @for (line of lines(); track $index) {
          <div [class]="shapeClasses() + (line === lines().length - 1 ? ' w-1/2' : '')"></div>
        }
      </div>
    } @else {
      <div aria-hidden="true" [class]="shapeClasses()" [style.--sk-radius]="radiusValue()"></div>
    }
  `,
})
export class SkeletonComponent {
  /** Prebuilt shapes for common layouts. */
  readonly variant = input<Variant>('block');
  /** Corner rounding: a token name or a number of pixels. Defaults per shape. */
  readonly radius = input<string | number | undefined>(undefined);
  /** Renders this many repeated lines. 1 is a single shape. */
  readonly count = input(1);

  readonly lines = computed(() => Array.from({ length: Math.max(1, this.count()) }));

  readonly radiusValue = computed(() =>
    this.resolveRadius(this.radius() ?? DEFAULT_RADIUS[this.variant()]),
  );

  readonly shapeClasses = computed(() =>
    [
      'animate-pulse bg-[var(--surface-muted)] rounded-[var(--sk-radius)] motion-reduce:animate-none',
      SHAPES[this.variant()],
    ].join(' '),
  );

  private resolveRadius(value: string | number): string {
    return typeof value === 'number' ? `${value}px` : (RADIUS[value] ?? value);
  }
}
