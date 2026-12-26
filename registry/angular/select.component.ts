import { Component, computed, forwardRef, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

type Size = 'sm' | 'md' | 'lg';

const RADIUS: Record<string, string> = {
  none: '0px',
  xs: 'var(--radius-xs)',
  sm: 'var(--radius-sm)',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  xl: 'var(--radius-xl)',
  full: '9999px',
};

/* Padding, text size and the chevron offset move together, so the chevron
   always sits the same distance from the text as the field's own padding. */
const SIZES: Record<Size, { padX: string; padY: string; text: string; chevron: string }> = {
  sm: { padX: '0.75rem', padY: '0.375rem', text: '0.75rem', chevron: '0.625rem' },
  md: { padX: '1rem', padY: '0.625rem', text: '0.875rem', chevron: '0.75rem' },
  lg: { padX: '1.25rem', padY: '0.75rem', text: '1rem', chevron: '1rem' },
};

@Component({
  selector: 'uif-select',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectComponent),
      multi: true,
    },
  ],
  template: `
    <div class="relative">
      <select
        [class]="classes()"
        [value]="value()"
        [disabled]="isDisabled()"
        [attr.aria-invalid]="invalid() || null"
        [style.--select-radius]="radiusValue()"
        [style.--select-pad-x]="sizeStyle().padX"
        [style.--select-pad-y]="sizeStyle().padY"
        [style.--select-text]="sizeStyle().text"
        [style.--select-chevron]="sizeStyle().chevron"
        (change)="onSelect($event)"
        (blur)="onTouched()"
      >
        @if (placeholder()) {
          <option value="" [disabled]="placeholderDisabled()">{{ placeholder() }}</option>
        }
        @for (option of options(); track option.value) {
          <option [value]="option.value" [disabled]="!!option.disabled">
            {{ option.label }}
          </option>
        }
        <ng-content />
      </select>

      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="pointer-events-none absolute right-[var(--select-chevron)] top-1/2 size-4 -translate-y-1/2 text-[var(--muted)]"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  `,
})
export class SelectComponent implements ControlValueAccessor {
  readonly options = input<SelectOption[]>([]);
  readonly invalid = input(false);
  /** Text shown for an empty value, e.g. "Choose a plan". */
  readonly placeholder = input('');
  /** Control padding and text size. */
  readonly size = input<Size>('md');
  /** Corner rounding: a token name or a number of pixels. */
  readonly radius = input<string | number>('xl');
  /** Disables the placeholder row, so a value must be chosen. */
  readonly placeholderDisabled = input(false);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly value = signal('');
  readonly isDisabled = signal(false);

  private onChange: (value: string) => void = () => {};
  onTouched: () => void = () => {};

  private readonly base =
    'w-full appearance-none rounded-[var(--select-radius)] border bg-[var(--surface)] py-[var(--select-pad-y)] pl-[var(--select-pad-x)] pr-[calc(var(--select-pad-x)_+_1.5rem)] text-[length:var(--select-text)] text-[var(--foreground)] transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60';

  readonly classes = computed(() =>
    [
      this.base,
      this.invalid()
        ? 'border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30'
        : 'border-[var(--border-strong)] focus:border-[var(--ring)] focus:ring-[var(--ring)]/30',
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' '),
  );

  sizeStyle() {
    return SIZES[this.size()];
  }

  radiusValue(): string {
    const value = this.radius();
    if (typeof value === 'number') return `${value}px`;
    return RADIUS[value] ?? value;
  }

  onSelect(event: Event): void {
    const next = (event.target as HTMLSelectElement).value;
    this.value.set(next);
    this.onChange(next);
  }

  writeValue(value: string | null): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled.set(isDisabled);
  }
}
