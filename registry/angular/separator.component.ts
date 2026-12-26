import { Component, computed, input } from '@angular/core';

type SeparatorLabelAlign = 'start' | 'center' | 'end';

const GAP: Record<string, string> = {
  none: '0',
  xs: '0.25rem',
  sm: '0.5rem',
  md: '0.75rem',
  lg: '1rem',
};

@Component({
  selector: 'uif-separator',
  standalone: true,
  template: `
    @if (orientation() === 'vertical') {
      <div
        role="separator"
        aria-orientation="vertical"
        [class]="verticalClasses()"
        [style.--sep-gap]="spacingValue()"
      ></div>
    } @else if (label()) {
      <div
        role="separator"
        [class]="labelClasses()"
        [style.--sep-gap]="spacingValue()"
      >
        @if (labelAlign() !== 'start') {
          <span class="h-px flex-1 bg-[var(--border)]"></span>
        }
        <span class="shrink-0">{{ label() }}</span>
        @if (labelAlign() !== 'end') {
          <span class="h-px flex-1 bg-[var(--border)]"></span>
        }
      </div>
    } @else {
      <div
        role="separator"
        aria-orientation="horizontal"
        [class]="horizontalClasses()"
        [style.--sep-gap]="spacingValue()"
      ></div>
    }
  `,
})
export class SeparatorComponent {
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  /** Optional label, e.g. "or". Only used for horizontal separators. */
  readonly label = input('');
  /** Space around the rule: a token name or a number of pixels. */
  readonly spacing = input<string | number>('none');
  /** Where the label sits when the rule is horizontal. */
  readonly labelAlign = input<SeparatorLabelAlign>('center');
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly verticalClasses = computed(() =>
    ['h-full w-px shrink-0 bg-[var(--border)] mx-[var(--sep-gap)]', this.extraClass()]
      .filter(Boolean)
      .join(' '),
  );

  readonly labelClasses = computed(() =>
    [
      'flex items-center gap-3 my-[var(--sep-gap)] text-xs uppercase tracking-wider text-[var(--muted)]',
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' '),
  );

  readonly horizontalClasses = computed(() =>
    ['h-px w-full bg-[var(--border)] my-[var(--sep-gap)]', this.extraClass()]
      .filter(Boolean)
      .join(' '),
  );

  spacingValue(): string {
    const value = this.spacing();
    if (typeof value === 'number') return `${value}px`;
    return GAP[value] ?? value;
  }
}
