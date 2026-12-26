import { AfterViewInit, Component, computed, forwardRef, input, viewChild } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { NumberInputComponent } from './number-input.component';

type FieldSize = 'sm' | 'md' | 'lg';
type NumberGrouping = 'indian' | 'western';
type Radius = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

/** The symbol a currency code prints in a locale: INR + en-IN → ₹. */
function currencySymbol(locale: string, currency: string): string {
  try {
    const parts = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
    }).formatToParts(0);
    return parts.find((part) => part.type === 'currency')?.value ?? currency;
  } catch {
    // An unknown code or locale should not break the field.
    return currency;
  }
}

@Component({
  selector: 'uif-currency-input',
  standalone: true,
  imports: [NumberInputComponent],
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => CurrencyInputComponent), multi: true },
  ],
  template: `
    <uif-number-input
      [label]="label()"
      [hint]="hint()"
      [error]="error()"
      [invalid]="invalid()"
      [placeholder]="placeholder()"
      [defaultValue]="defaultValue()"
      [prefix]="resolvedSymbol()"
      [decimals]="decimals()"
      [allowNegative]="allowNegative()"
      [thousandSeparator]="true"
      [grouping]="grouping()"
      [step]="1"
      [min]="min()"
      [max]="max()"
      [stepper]="stepper()"
      [size]="size()"
      [radius]="radius()"
      [name]="name()"
      [required]="required()"
      (blurred)="onTouched()"
    />
  `,
})
export class CurrencyInputComponent implements ControlValueAccessor, AfterViewInit {
  readonly label = input('');
  readonly hint = input('');
  readonly error = input('');
  readonly invalid = input(false);
  readonly placeholder = input('');
  readonly defaultValue = input<number | null>(null);
  /** Symbol shown inside the field. Defaults to the one `currency` implies. */
  readonly symbol = input<string>();
  readonly currency = input('INR');
  readonly locale = input('en-IN');
  readonly decimals = input(2);
  readonly allowNegative = input(false);
  readonly min = input<number>();
  readonly max = input<number>();
  readonly stepper = input(false);
  readonly size = input<FieldSize>('md');
  readonly radius = input<Radius | number>('xl');
  readonly name = input('');
  readonly required = input(false);

  private readonly field = viewChild(NumberInputComponent);

  private onChange: (value: number | null) => void = () => {};
  onTouched: () => void = () => {};
  private pending: number | null = null;

  /** The symbol prop, or the one the currency and locale imply. */
  readonly resolvedSymbol = computed(
    () => this.symbol() ?? currencySymbol(this.locale(), this.currency()),
  );

  // en-IN groups the Indian way; every other locale groups in threes.
  readonly grouping = computed<NumberGrouping>(() =>
    this.locale() === 'en-IN' || this.locale().endsWith('-IN') ? 'indian' : 'western',
  );

  ngAfterViewInit(): void {
    const field = this.field();
    if (!field) return;
    field.registerOnChange((value) => this.onChange(value));
    field.registerOnTouched(() => this.onTouched());
    field.writeValue(this.pending);
  }

  writeValue(value: number | null): void {
    this.pending = value;
    this.field()?.writeValue(value);
  }

  registerOnChange(fn: (value: number | null) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.field()?.setDisabledState(isDisabled); }
}
