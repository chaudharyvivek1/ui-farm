import { Component, computed, input } from '@angular/core';

type Size = 'sm' | 'md' | 'lg';

type Tone =
  | 'neutral'
  | 'muted'
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'danger'
  | 'success'
  | 'warning';

const SIZES: Record<Size, string> = {
  sm: '0.75rem',
  md: '0.875rem',
  lg: '1rem',
};

const TONE: Record<Tone, string> = {
  neutral: 'var(--surface)',
  muted: 'var(--surface-muted)',
  primary: 'var(--primary)',
  secondary: 'var(--secondary)',
  accent: 'var(--accent)',
  danger: 'var(--danger)',
  success: 'var(--success)',
  warning: 'var(--warning)',
};

@Component({
  selector: 'uif-label',
  standalone: true,
  template: `
    <label
      [attr.for]="for() || null"
      [class]="classes()"
      [style.--label-text]="sizeValue()"
      [style.--label-tone]="toneValue()"
    >
      <span>
        <ng-content />
        @if (required()) {
          <span aria-hidden="true" class="ml-1 text-[var(--label-tone)]">*</span>
        }
      </span>
      @if (hint()) {
        <span class="text-xs font-normal text-[var(--muted)]">{{ hint() }}</span>
      }
    </label>
  `,
})
export class LabelComponent {
  /** Id of the field it labels. */
  readonly for = input('');
  /** Appends an asterisk for required fields. */
  readonly required = input(false);
  /** Muted hint shown to the right of the label. */
  readonly hint = input('');
  /** Label text size. */
  readonly size = input<Size>('md');
  /** Colour of the required marker. */
  readonly tone = input<Tone>('danger');
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly classes = computed(() =>
    [
      'flex items-center justify-between gap-3 text-[length:var(--label-text)] font-medium text-[var(--foreground)]',
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' '),
  );

  sizeValue(): string {
    return SIZES[this.size()];
  }

  toneValue(): string {
    return TONE[this.tone()];
  }
}
