import { Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

type Size = 'sm' | 'md' | 'lg';

export type SwitchTone =
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger';

/* Track height, knob size and travel move together. */
const SIZES: Record<Size, { h: string; w: string; knob: string; travel: string }> = {
  sm: { h: '1.25rem', w: '2.25rem', knob: '0.875rem', travel: '1rem' },
  md: { h: '1.5rem', w: '2.75rem', knob: '1.125rem', travel: '1.25rem' },
  lg: { h: '1.75rem', w: '3.5rem', knob: '1.25rem', travel: '1.75rem' },
};

const TONE: Record<SwitchTone, string> = {
  primary: 'var(--primary)',
  secondary: 'var(--secondary)',
  accent: 'var(--accent)',
  success: 'var(--success)',
  warning: 'var(--warning)',
  danger: 'var(--danger)',
};

@Component({
  selector: 'uif-switch',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SwitchComponent),
      multi: true,
    },
  ],
  template: `
    <div [class]="wrapperClasses()">
      <button
        type="button"
        role="switch"
        [attr.aria-checked]="checked()"
        [attr.aria-busy]="loading() || null"
        [attr.aria-labelledby]="label() ? labelId : null"
        [attr.aria-label]="label() ? null : ariaLabel() || null"
        [disabled]="isDisabled() || loading()"
        (click)="toggle()"
        [class]="trackClasses()"
        [style.--switch-h]="sizeStyle().h"
        [style.--switch-w]="sizeStyle().w"
        [style.--switch-knob]="sizeStyle().knob"
        [style.--switch-travel]="sizeStyle().travel"
        [style.--switch-on]="toneValue()"
        [style.--switch-on-fg]="'var(--primary-foreground)'"
      >
        <span aria-hidden="true" [class]="knobClasses()">
          @if (loading()) {
            <span
              class="size-2.5 animate-spin rounded-full border-2 border-[var(--muted)] border-t-transparent"
            ></span>
          }
        </span>
      </button>

      @if (label() || description()) {
        <div class="space-y-0.5">
          @if (label()) {
            <p [id]="labelId" class="text-sm font-medium text-[var(--foreground)]">{{ label() }}</p>
          }
          @if (description()) {
            <p class="text-xs leading-relaxed text-[var(--muted)]">{{ description() }}</p>
          }
        </div>
      }
    </div>
  `,
})
export class SwitchComponent implements ControlValueAccessor {
  /** Visible text next to the control; also becomes its accessible name. */
  readonly label = input('');
  readonly description = input('');
  /** Track size. */
  readonly size = input<Size>('md');
  /** Colour family of the track when it is on. */
  readonly tone = input<SwitchTone>('primary');
  /** Shows a spinner in the knob and blocks the toggle. */
  readonly loading = input(false);
  /** Used when there is no visible label. */
  readonly ariaLabel = input('');
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');
  readonly checked = model(false);

  readonly isDisabled = signal(false);
  readonly labelId = `uif-switch-${Math.random().toString(36).slice(2, 9)}-label`;

  private onChange: (value: boolean) => void = () => {};
  onTouched: () => void = () => {};

  readonly wrapperClasses = computed(() =>
    ['flex items-start gap-3', this.extraClass()].filter(Boolean).join(' '),
  );

  readonly trackClasses = computed(() =>
    [
      'relative inline-flex shrink-0 items-center rounded-full border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:cursor-not-allowed disabled:opacity-50',
      'h-[var(--switch-h)] w-[var(--switch-w)]',
      this.checked()
        ? 'border-[var(--switch-on)] bg-[var(--switch-on)]'
        : 'border-[var(--border)] bg-[var(--surface-muted)]',
    ]
      .filter(Boolean)
      .join(' '),
  );

  readonly knobClasses = computed(() =>
    [
      'pointer-events-none ml-0.5 flex items-center justify-center rounded-full bg-[var(--switch-on-fg)] shadow-sm transition-transform duration-200 motion-reduce:transition-none',
      'size-[var(--switch-knob)]',
      this.checked() ? 'translate-x-[var(--switch-travel)]' : 'translate-x-0',
    ]
      .filter(Boolean)
      .join(' '),
  );

  sizeStyle() {
    return SIZES[this.size()];
  }

  toneValue(): string {
    return TONE[this.tone()];
  }

  toggle(): void {
    if (this.loading() || this.isDisabled()) return;
    const next = !this.checked();
    this.checked.set(next);
    this.onChange(next);
    this.onTouched();
  }

  writeValue(value: boolean | null): void {
    this.checked.set(Boolean(value));
  }

  registerOnChange(fn: (value: boolean) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled.set(isDisabled);
  }
}
