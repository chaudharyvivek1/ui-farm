import { Component, OnInit, computed, forwardRef, input, output, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

type FieldSize = 'sm' | 'md' | 'lg';
type NumberGrouping = 'indian' | 'western';
type Radius = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

const RADIUS: Record<Radius, string> = {
  none: '0px',
  xs: 'var(--radius-xs)',
  sm: 'var(--radius-sm)',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  xl: 'var(--radius-xl)',
  full: '9999px',
};

const FIELD_SIZES: Record<FieldSize, string> = {
  sm: 'px-3 py-1.5 text-[13px]',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-5 py-3 text-base',
};

const clampNumber = (value: number, min?: number, max?: number) => {
  let next = value;
  if (typeof min === 'number') next = Math.max(min, next);
  if (typeof max === 'number') next = Math.min(max, next);
  return next;
};

const sanitizeNumber = (value: string, decimals = 0, allowNegative = false) => {
  let cleaned = value.replace(decimals > 0 ? /[^\d.-]/g : /[^\d-]/g, '');
  if (allowNegative) {
    const negative = cleaned.startsWith('-');
    cleaned = (negative ? '-' : '') + cleaned.replace(/-/g, '');
  } else {
    cleaned = cleaned.replace(/-/g, '');
  }
  if (decimals > 0) {
    const [whole, ...rest] = cleaned.split('.');
    if (rest.length === 0) return whole;
    return `${whole}.${rest.join('').slice(0, decimals)}`;
  }
  return cleaned;
};

const toNumber = (value: string, decimals = 0): number | null => {
  if (value === '' || value === '-' || value === '.') return null;
  const parsed = Number.parseFloat(value);
  if (Number.isNaN(parsed)) return null;
  const factor = 10 ** decimals;
  return Math.round(parsed * factor) / factor;
};

const formatIndianNumber = (value: number | string, decimals = 0): string => {
  const numeric = typeof value === 'string' ? Number.parseFloat(value) : value;
  if (Number.isNaN(numeric)) return '';

  const negative = numeric < 0;
  const fixed = Math.abs(numeric).toFixed(decimals);
  const [whole, fraction] = fixed.split('.');

  let grouped = whole;
  if (whole.length > 3) {
    const last3 = whole.slice(-3);
    const rest = whole.slice(0, -3);
    grouped = `${rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',')},${last3}`;
  }

  const sign = negative ? '-' : '';
  return fraction ? `${sign}${grouped}.${fraction}` : `${sign}${grouped}`;
};

const formatNumber = (value: number | string, decimals = 0): string => {
  const numeric = typeof value === 'string' ? Number.parseFloat(value) : value;
  if (Number.isNaN(numeric)) return '';
  return numeric.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
};

@Component({
  selector: 'uif-number-input',
  standalone: true,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => NumberInputComponent), multi: true },
  ],
  template: `
    <div class="space-y-2">
      @if (label()) {
        <label [attr.for]="inputId" class="flex items-center justify-between gap-3 text-sm font-medium text-[var(--foreground)]">
          <span>
            {{ label() }}
            @if (required()) { <span class="ml-1 text-[var(--danger)]" aria-hidden="true">*</span> }
          </span>
          @if (hint()) { <span class="text-xs font-normal text-[var(--muted)]">{{ hint() }}</span> }
        </label>
      }

      <!-- The visible field may show "12,34,000"; a native form submit should
           still post the plain number, so it travels in a hidden input. -->
      @if (name()) {
        <input type="hidden" [attr.name]="name()" [value]="numeric() === null ? '' : numeric()" />
      }

      <div class="relative flex items-center">
        @if (prefix()) {
          <span class="pointer-events-none absolute left-3 text-sm text-[var(--muted)]">{{ prefix() }}</span>
        }

        <input
          [id]="inputId"
          [class]="classes()"
          [value]="display()"
          [attr.placeholder]="placeholder()"
          [attr.inputmode]="decimals() > 0 ? 'decimal' : 'numeric'"
          autocomplete="off"
          [attr.aria-invalid]="hasError() || null"
          [attr.aria-describedby]="describedBy()"
          [disabled]="isDisabled()"
          [required]="required()"
          [style.--ni-radius]="radiusValue()"
          (focus)="focused.set(true)"
          (input)="onInput($event)"
          (blur)="onBlur()"
          (keydown)="onKeyDown($event)"
        />

        <div class="absolute right-2 flex items-center gap-1">
          @if (suffix()) { <span class="text-sm text-[var(--muted)]">{{ suffix() }}</span> }

          @if (stepper()) {
            <span class="flex flex-col gap-0.5">
              <button
                type="button"
                tabindex="-1"
                aria-label="Increase"
                [class]="stepperButton"
                [disabled]="isDisabled() || increaseDisabled()"
                (click)="bump(1)"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" class="size-3.5" aria-hidden="true">
                  <path d="m6 15 6-6 6 6" />
                </svg>
              </button>
              <button
                type="button"
                tabindex="-1"
                aria-label="Decrease"
                [class]="stepperButton"
                [disabled]="isDisabled() || decreaseDisabled()"
                (click)="bump(-1)"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" class="size-3.5" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </span>
          }
        </div>
      </div>

      @if (error()) {
        <p [id]="inputId + '-message'" class="text-xs leading-relaxed text-[var(--danger)]" role="alert">{{ error() }}</p>
      } @else if (!label() && hint()) {
        <p [id]="inputId + '-message'" class="text-xs leading-relaxed text-[var(--muted)]">{{ hint() }}</p>
      }
    </div>
  `,
})
export class NumberInputComponent implements ControlValueAccessor, OnInit {
  readonly label = input('');
  readonly hint = input('');
  readonly error = input('');
  readonly invalid = input(false);
  readonly placeholder = input('');
  readonly defaultValue = input<number | null>(null);
  readonly prefix = input('');
  readonly suffix = input('');
  readonly min = input<number>();
  readonly max = input<number>();
  readonly step = input(1);
  readonly decimals = input(0);
  readonly allowNegative = input(false);
  readonly thousandSeparator = input(false);
  readonly indianGrouping = input(true);
  /** Grouping rule; takes precedence over `indianGrouping`. */
  readonly grouping = input<NumberGrouping>();
  readonly stepper = input(false);
  readonly size = input<FieldSize>('md');
  readonly radius = input<Radius | number>('xl');
  readonly name = input('');
  readonly required = input(false);
  /** onBlur in React: fires after the value has been normalised. */
  readonly blurred = output<void>();

  readonly text = signal('');
  readonly focused = signal(false);
  readonly isDisabled = signal(false);
  readonly inputId = `uif-number-${Math.random().toString(36).slice(2, 9)}`;

  private onChange: (value: number | null) => void = () => {};
  onTouched: () => void = () => {};

  readonly stepperButton =
    'flex size-7 items-center justify-center rounded-md text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] disabled:pointer-events-none disabled:opacity-40';

  readonly hasError = computed(() => Boolean(this.error()) || this.invalid());

  readonly describedBy = computed(() =>
    this.error() || (!this.label() && this.hint()) ? `${this.inputId}-message` : null,
  );

  readonly numeric = computed(() => toNumber(this.text(), this.decimals()));

  readonly increaseDisabled = computed(() => {
    const max = this.max();
    return typeof max === 'number' && (this.numeric() ?? 0) >= max;
  });

  readonly decreaseDisabled = computed(() => {
    const min = this.min();
    return typeof min === 'number' && (this.numeric() ?? 0) <= min;
  });

  private readonly indian = computed(() =>
    this.grouping() ? this.grouping() === 'indian' : this.indianGrouping(),
  );

  readonly display = computed(() => {
    const value = this.text();
    if (value === '') return '';
    if (this.focused() || !this.thousandSeparator()) return value;
    return this.indian()
      ? formatIndianNumber(value, this.decimals())
      : formatNumber(value, this.decimals());
  });

  readonly classes = computed(() =>
    [
      'w-full rounded-[var(--ni-radius)] border bg-[var(--surface)] text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60',
      FIELD_SIZES[this.size()],
      this.hasError()
        ? 'border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30'
        : 'border-[var(--border-strong)] focus:border-[var(--ring)] focus:ring-[var(--ring)]/30',
      this.prefix() ? 'pl-8' : '',
      this.suffix() || this.stepper() ? 'pr-20' : '',
      'tabular-nums',
    ]
      .filter(Boolean)
      .join(' '),
  );

  ngOnInit(): void {
    const initial = this.defaultValue();
    this.text.set(initial === null || initial === undefined ? '' : String(initial));
  }

  radiusValue(): string {
    const value = this.radius();
    return typeof value === 'number' ? `${value}px` : (RADIUS[value as Radius] ?? value);
  }

  onInput(event: Event): void {
    const next = sanitizeNumber(
      (event.target as HTMLInputElement).value,
      this.decimals(),
      this.allowNegative(),
    );
    this.text.set(next);
    this.onChange(toNumber(next, this.decimals()));
  }

  onBlur(): void {
    this.focused.set(false);

    if (this.text() === '' || this.text() === '-') {
      this.text.set('');
      this.onChange(null);
      this.onTouched();
      this.blurred.emit();
      return;
    }

    const parsed = toNumber(this.text(), this.decimals()) ?? 0;
    const clamped = clampNumber(parsed, this.min(), this.max());
    const rounded =
      this.decimals() > 0 ? clamped.toFixed(this.decimals()) : String(Math.round(clamped));
    this.text.set(rounded);
    this.onChange(toNumber(rounded, this.decimals()));
    this.onTouched();
    this.blurred.emit();
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'ArrowUp') { event.preventDefault(); this.bump(1); }
    if (event.key === 'ArrowDown') { event.preventDefault(); this.bump(-1); }
  }

  bump(direction: 1 | -1): void {
    if (this.isDisabled()) return;
    const base = this.numeric() ?? this.min() ?? 0;
    const next = clampNumber(base + direction * this.step(), this.min(), this.max());
    const rounded =
      this.decimals() > 0 ? next.toFixed(this.decimals()) : String(Math.round(next));
    this.text.set(rounded);
    this.onChange(toNumber(rounded, this.decimals()));
  }

  writeValue(value: number | null): void {
    this.text.set(value === null || value === undefined ? '' : String(value));
  }

  registerOnChange(fn: (value: number | null) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.isDisabled.set(isDisabled); }
}
