import { Component, OnInit, computed, forwardRef, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

type FieldSize = 'sm' | 'md' | 'lg';
type Radius = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

export type PhoneCountry = {
  /** ISO 3166-1 alpha-2 code, e.g. "IN". */
  code: string;
  /** Dialling prefix, e.g. "+91". */
  dial: string;
  /** Name shown in the picker. Falls back to the code. */
  label?: string;
  /** Digits accepted after the prefix. */
  length?: number;
  placeholder?: string;
};

const RADIUS: Record<Radius, string> = {
  none: '0px',
  xs: 'var(--radius-xs)',
  sm: 'var(--radius-sm)',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  xl: 'var(--radius-xl)',
  full: '9999px',
};

const FIELD_SIZES: Record<FieldSize, { padX: string; padY: string; text: string }> = {
  sm: { padX: '0.75rem', padY: '0.375rem', text: '0.75rem' },
  md: { padX: '1rem', padY: '0.625rem', text: '0.875rem' },
  lg: { padX: '1.25rem', padY: '0.75rem', text: '1rem' },
};

const onlyDigits = (value: string) => value.replace(/\D+/g, '');

const formatPhoneIN = (value: string) => {
  const digits = onlyDigits(value).slice(0, 10);
  return digits.length <= 5 ? digits : `${digits.slice(0, 5)} ${digits.slice(5)}`;
};

@Component({
  selector: 'uif-phone-input',
  standalone: true,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => PhoneInputComponent), multi: true },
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

      <!-- The visible field shows "98765 43210"; a native form submit should
           still post the raw digits, so they travel in a hidden input. -->
      @if (name()) {
        <input type="hidden" [attr.name]="name()" [value]="digits()" />
      }

      <div
        class="flex items-stretch"
        [style.--phone-radius]="radiusValue()"
        [style.--phone-pad-x]="sizes().padX"
        [style.--phone-pad-y]="sizes().padY"
        [style.--phone-text]="sizes().text"
      >
        @if (options().length > 0) {
          <select
            aria-label="Country code"
            [value]="activeCode()"
            [disabled]="isDisabled()"
            [class]="selectClasses()"
            (change)="onCountryChange($event)"
          >
            @for (option of options(); track option.code) {
              <option [value]="option.code" [selected]="option.code === activeCode()">{{ option.label }}</option>
            }
          </select>
        } @else {
          <span [class]="prefixClasses()">{{ dial() }}</span>
        }

        <input
          [id]="inputId"
          type="tel"
          inputmode="numeric"
          autocomplete="tel-national"
          [class]="classes()"
          [value]="formatted()"
          [attr.placeholder]="placeholderText()"
          [attr.aria-invalid]="hasError() || null"
          [attr.aria-describedby]="describedBy()"
          [disabled]="isDisabled()"
          [required]="required()"
          (input)="onInput($event)"
          (keydown)="onKeyDown($event)"
          (blur)="onTouched()"
        />
      </div>

      @if (error()) {
        <p [id]="inputId + '-message'" class="text-xs leading-relaxed text-[var(--danger)]" role="alert">{{ error() }}</p>
      } @else if (!label() && hint()) {
        <p [id]="inputId + '-message'" class="text-xs leading-relaxed text-[var(--muted)]">{{ hint() }}</p>
      }
    </div>
  `,
})
export class PhoneInputComponent implements ControlValueAccessor, OnInit {
  readonly label = input('');
  readonly hint = input('');
  readonly error = input('');
  readonly invalid = input(false);
  readonly placeholder = input('98765 43210');
  readonly defaultValue = input('');
  /** Country code shown as a fixed prefix. */
  readonly countryCode = input('+91');
  /** Countries offered in the prefix picker. Without it the prefix is fixed. */
  readonly countries = input<PhoneCountry[]>([]);
  /** Country selected first: an ISO code or a dialling prefix. */
  readonly defaultCountry = input('IN');
  /** Digits allowed after the country code. */
  readonly length = input(10);
  readonly size = input<FieldSize>('md');
  readonly radius = input<Radius | number>('xl');
  readonly name = input('');
  readonly required = input(false);

  readonly digits = signal('');
  readonly isDisabled = signal(false);
  readonly inputId = `uif-phone-${Math.random().toString(36).slice(2, 9)}`;

  private readonly selected = signal<string | null>(null);

  private onChange: (value: string) => void = () => {};
  onTouched: () => void = () => {};

  readonly sizes = computed(() => FIELD_SIZES[this.size()]);

  readonly hasError = computed(() => Boolean(this.error()) || this.invalid());

  readonly describedBy = computed(() =>
    this.error() || (!this.label() && this.hint()) ? `${this.inputId}-message` : null,
  );

  readonly options = computed(() =>
    this.countries().map((country) => ({
      code: country.code,
      label: `${country.dial} ${country.label ?? country.code}`,
    })),
  );

  /** The country the picker is on: the picked one, else `defaultCountry`. */
  private readonly active = computed(() => {
    const wanted = this.selected() ?? this.defaultCountry();
    const list = this.countries();
    return list.find((country) => country.code === wanted || country.dial === wanted) ?? list[0];
  });

  readonly activeCode = computed(() => this.active()?.code ?? '');

  // A country list switches the prefix to a picker; without one the prefix is
  // the fixed `countryCode` prop, exactly as before.
  readonly dial = computed(() => {
    if (this.countries().length === 0) return this.countryCode();
    return this.active()?.dial ?? this.countryCode();
  });

  readonly placeholderText = computed(() => {
    if (this.countries().length === 0) return this.placeholder();
    return this.active()?.placeholder ?? this.placeholder();
  });

  /** Digits accepted: the active country's length, or the `length` prop. */
  private readonly cap = computed(() => {
    if (this.countries().length === 0) return this.length();
    return this.active()?.length ?? this.length();
  });

  readonly formatted = computed(() => formatPhoneIN(this.digits()));

  readonly classes = computed(() =>
    [
      'w-full border bg-[var(--surface)] text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60',
      'px-[var(--phone-pad-x)] py-[var(--phone-pad-y)] text-[length:var(--phone-text)]',
      this.hasError()
        ? 'border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30'
        : 'border-[var(--border-strong)] focus:border-[var(--ring)] focus:ring-[var(--ring)]/30',
      'rounded-l-none rounded-r-[var(--phone-radius)] tabular-nums',
    ]
      .filter(Boolean)
      .join(' '),
  );

  private readonly prefixSkin =
    'flex select-none items-center border border-r-0 border-[var(--border)] bg-[var(--surface-muted)] text-[var(--muted)]';

  readonly prefixClasses = computed(() =>
    [
      this.prefixSkin,
      'rounded-l-[var(--phone-radius)] px-[var(--phone-pad-x)] text-[length:var(--phone-text)]',
    ].join(' '),
  );

  readonly selectClasses = computed(() =>
    [
      this.prefixSkin,
      'cursor-pointer rounded-l-[var(--phone-radius)] px-[var(--phone-pad-x)] text-[length:var(--phone-text)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]/30 disabled:cursor-not-allowed disabled:opacity-60',
    ].join(' '),
  );

  ngOnInit(): void {
    this.digits.set(onlyDigits(this.defaultValue()).slice(0, this.cap()));
  }

  radiusValue(): string {
    const value = this.radius();
    return typeof value === 'number' ? `${value}px` : (RADIUS[value as Radius] ?? value);
  }

  onCountryChange(event: Event): void {
    this.selected.set((event.target as HTMLSelectElement).value);
  }

  onInput(event: Event): void {
    const element = event.target as HTMLInputElement;
    const raw = element.value;
    const caret = element.selectionStart ?? raw.length;
    const next = onlyDigits(raw).slice(0, this.cap());
    const digitsBeforeCaret = onlyDigits(raw.slice(0, caret)).length;

    this.digits.set(next);
    this.onChange(next);

    // The value is re-formatted on every keystroke, so the caret has to be put
    // back afterwards or it jumps to the end of the field.
    const formatted = formatPhoneIN(next);
    element.value = formatted;
    const position = this.positionAfter(formatted, digitsBeforeCaret);
    element.setSelectionRange(position, position);
  }

  // Backspace over a formatting space deletes the space, which the formatter
  // puts straight back — the keystroke looks swallowed. Delete the digit next
  // to it instead, which is what the user meant.
  onKeyDown(event: KeyboardEvent): void {
    if (event.key !== 'Backspace' && event.key !== 'Delete') return;

    const element = event.currentTarget as HTMLInputElement;
    const start = element.selectionStart ?? 0;
    const end = element.selectionEnd ?? 0;
    if (start !== end) return;

    const formatted = this.formatted();
    const target = event.key === 'Backspace' ? start - 1 : start;
    if (formatted[target] !== ' ') return;

    const digits = this.digits();
    const digitsBeforeSpace = onlyDigits(formatted.slice(0, target)).length;
    const removeAt = event.key === 'Backspace' ? digitsBeforeSpace - 1 : digitsBeforeSpace;
    if (removeAt < 0 || removeAt >= digits.length) return;

    event.preventDefault();
    const next = digits.slice(0, removeAt) + digits.slice(removeAt + 1);
    this.digits.set(next);
    this.onChange(next);
    element.value = formatPhoneIN(next);
    const position = this.positionAfter(element.value, removeAt);
    element.setSelectionRange(position, position);
  }

  /** Where the caret goes so `count` digits sit to its left. */
  private positionAfter(formatted: string, count: number): number {
    if (count <= 0) return 0;
    let seen = 0;
    for (let index = 0; index < formatted.length; index += 1) {
      if (/\d/.test(formatted[index])) seen += 1;
      if (seen === count) return index + 1;
    }
    return formatted.length;
  }

  writeValue(value: string | null): void {
    this.digits.set(onlyDigits(value ?? '').slice(0, this.cap()));
  }

  registerOnChange(fn: (value: string) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.isDisabled.set(isDisabled); }
}
