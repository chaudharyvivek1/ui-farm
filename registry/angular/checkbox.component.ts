import { Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

type Size = 'sm' | 'md' | 'lg';

export type CheckboxTone =
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger';

/* Box, tick and dash scale together. */
const SIZES: Record<Size, { box: string; icon: string }> = {
  sm: { box: '1rem', icon: '0.625rem' },
  md: { box: '1.125rem', icon: '0.75rem' },
  lg: { box: '1.375rem', icon: '0.875rem' },
};

const TONE: Record<CheckboxTone, string> = {
  primary: 'var(--primary)',
  secondary: 'var(--secondary)',
  accent: 'var(--accent)',
  success: 'var(--success)',
  warning: 'var(--warning)',
  danger: 'var(--danger)',
};

@Component({
  selector: 'uif-checkbox',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CheckboxComponent),
      multi: true,
    },
  ],
  template: `
    <div [class]="wrapperClasses()">
      <span class="relative mt-0.5 inline-flex">
        <input
          type="checkbox"
          [id]="inputId"
          [checked]="checked()"
          [indeterminate]="indeterminate()"
          [disabled]="isDisabled()"
          (change)="onChangeEvent($event)"
          class="peer size-[var(--cb-size)] cursor-pointer appearance-none rounded-md border border-[var(--border)] bg-[var(--surface)] transition-colors checked:border-[var(--cb-tone)] checked:bg-[var(--cb-tone)] indeterminate:border-[var(--cb-tone)] indeterminate:bg-[var(--cb-tone)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:cursor-not-allowed disabled:opacity-50"
          [style.--cb-size]="sizeStyle().box"
          [style.--cb-icon]="sizeStyle().icon"
          [style.--cb-tone]="toneValue()"
          [style.--cb-fg]="'var(--primary-foreground)'"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="pointer-events-none absolute left-1/2 top-1/2 size-[var(--cb-icon)] -translate-x-1/2 -translate-y-1/2 stroke-[var(--cb-fg)] opacity-0 peer-checked:opacity-100 peer-indeterminate:opacity-0"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
        <span
          aria-hidden="true"
          class="pointer-events-none absolute left-1/2 top-1/2 h-0.5 w-[var(--cb-icon)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--cb-fg)] opacity-0 peer-indeterminate:opacity-100"
        ></span>
      </span>

      @if (label() || description()) {
        <label [for]="inputId" class="cursor-pointer space-y-0.5">
          @if (label()) {
            <span class="block text-sm font-medium text-[var(--foreground)]">{{ label() }}</span>
          }
          @if (description()) {
            <span class="block text-xs leading-relaxed text-[var(--muted)]">{{ description() }}</span>
          }
        </label>
      }
    </div>
  `,
})
export class CheckboxComponent implements ControlValueAccessor {
  readonly label = input('');
  readonly description = input('');
  /** Renders an indeterminate dash instead of a tick. */
  readonly indeterminate = input(false);
  /** Box size. */
  readonly size = input<Size>('md');
  /** Colour when checked or indeterminate. */
  readonly tone = input<CheckboxTone>('primary');
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');
  readonly checked = model(false);

  readonly isDisabled = signal(false);
  readonly inputId = `uif-checkbox-${Math.random().toString(36).slice(2, 9)}`;

  private onChange: (value: boolean) => void = () => {};
  onTouched: () => void = () => {};

  readonly wrapperClasses = computed(() =>
    ['flex items-start gap-3', this.extraClass()].filter(Boolean).join(' '),
  );

  sizeStyle() {
    return SIZES[this.size()];
  }

  toneValue(): string {
    return TONE[this.tone()];
  }

  onChangeEvent(event: Event): void {
    const next = (event.target as HTMLInputElement).checked;
    this.checked.set(next);
    this.onChange(next);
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
