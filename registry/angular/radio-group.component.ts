import { CommonModule } from '@angular/common';
import { Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

/** One choice in the group. `description` is shown under the label in card mode. */
export type RadioOption = {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
};

export type RadioGroupVariant = 'default' | 'cards';
export type RadioGroupOrientation = 'vertical' | 'horizontal';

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

/** Resolve a radius token, a pixel count or any CSS length. */
const radiusOf = (value: Radius | number = 'md') =>
  typeof value === 'number' ? `${value}px` : (RADIUS[value] ?? value);

const COLUMN_CLASS: Record<1 | 2 | 3, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3',
};

const RADIO_INPUT =
  'mt-0.5 size-4 shrink-0 cursor-pointer appearance-none rounded-full border border-[var(--border-strong)] bg-[var(--surface)] transition-colors checked:border-[var(--primary)] checked:bg-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:cursor-not-allowed';

/** Mutually exclusive choices: plain radios or selectable cards. */
@Component({
  selector: 'uif-radio-group',
  standalone: true,
  imports: [CommonModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => RadioGroupComponent),
      multi: true,
    },
  ],
  template: `
    <fieldset
      [class]="classes()"
      [style.--rg-radius]="radiusValue()"
      [attr.aria-describedby]="error() || hint() ? messageId : null"
      [attr.aria-invalid]="error() ? true : null"
      [disabled]="isDisabled()"
    >
      @if (label()) {
        <legend class="text-sm font-medium text-[var(--foreground)]">
          {{ label() }}
          @if (required()) {
            <span class="text-[var(--danger)]"> *</span>
          }
        </legend>
      }
      @if (hint()) {
        <p [attr.id]="error() ? null : messageId" class="text-xs text-[var(--muted)]">
          {{ hint() }}
        </p>
      }

      @if (options().length === 0) {
        <p
          class="rounded-[var(--rg-radius)] border border-dashed border-[var(--border)] px-3 py-2 text-xs text-[var(--muted)]"
        >
          No options yet.
        </p>
      } @else {
        <div [class]="listClasses()">
          @for (option of options(); track option.value) {
            @if (variant() === 'cards') {
              <label
                [attr.for]="optionId(option)"
                [class]="cardClasses(option)"
              >
                <input
                  type="radio"
                  [id]="optionId(option)"
                  [name]="groupName"
                  [value]="option.value"
                  [checked]="current() === option.value"
                  [disabled]="isOptionDisabled(option)"
                  [required]="required()"
                  [class]="radioInput"
                  (change)="select(option.value)"
                />
                <span class="flex min-w-0 flex-col">
                  <span class="text-sm font-medium text-[var(--foreground)]">{{ option.label }}</span>
                  @if (option.description) {
                    <span class="text-xs leading-relaxed text-[var(--muted)]">{{ option.description }}</span>
                  }
                </span>
              </label>
            } @else {
              <label
                [attr.for]="optionId(option)"
                [class]="rowClasses(option)"
              >
                <input
                  type="radio"
                  [id]="optionId(option)"
                  [name]="groupName"
                  [value]="option.value"
                  [checked]="current() === option.value"
                  [disabled]="isOptionDisabled(option)"
                  [required]="required()"
                  [class]="radioInput"
                  (change)="select(option.value)"
                />
                <span class="flex min-w-0 flex-col">
                  <span class="text-sm text-[var(--foreground)]">{{ option.label }}</span>
                  @if (option.description) {
                    <span class="text-xs leading-relaxed text-[var(--muted)]">{{ option.description }}</span>
                  }
                </span>
              </label>
            }
          }
        </div>
      }

      @if (error()) {
        <p [attr.id]="messageId" class="text-xs font-medium text-[var(--danger)]">{{ error() }}</p>
      }
    </fieldset>
  `,
})
export class RadioGroupComponent implements ControlValueAccessor {
  /** The choices. */
  readonly options = input<RadioOption[]>([]);
  /** Stacked or inline. */
  readonly orientation = input<RadioGroupOrientation>('vertical');
  /** Plain radios or selectable cards. */
  readonly variant = input<RadioGroupVariant>('default');
  /** Group legend. */
  readonly label = input('');
  /** Helper line under the legend. */
  readonly hint = input('');
  /** Error line, and switches to invalid styling. */
  readonly error = input('');
  /** Shared form name. */
  readonly name = input('');
  /** Marks the group required. */
  readonly required = input(false);
  /** Disables every option. */
  readonly disabled = input(false);
  /** Card variant: grid columns. */
  readonly columns = input<1 | 2 | 3>(1);
  /** Corner rounding of the card variant: a token name or pixels. */
  readonly radius = input<Radius | number>('md');
  /** Two-way bindable: [(value)]="plan". */
  readonly value = model('');
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly radioInput = RADIO_INPUT;
  readonly messageId = `uif-radio-group-${Math.random().toString(36).slice(2, 9)}`;
  /** Shared name, so the browser treats the options as one group. */
  readonly groupName = `uif-radio-${Math.random().toString(36).slice(2, 9)}`;

  /** Set by the forms API; the `disabled` input wins when either is true. */
  private readonly formDisabled = signal(false);
  readonly isDisabled = computed(() => this.disabled() || this.formDisabled());

  readonly current = computed(() => this.value());
  readonly radiusValue = computed(() => radiusOf(this.radius()));

  readonly classes = computed(() =>
    ['space-y-2', this.isDisabled() ? 'opacity-60' : '', this.extraClass()]
      .filter(Boolean)
      .join(' '),
  );

  readonly listClasses = computed(() =>
    this.variant() === 'cards'
      ? ['grid gap-2', COLUMN_CLASS[this.columns()]].join(' ')
      : [
          'flex gap-2',
          this.orientation() === 'horizontal' ? 'flex-wrap items-center' : 'flex-col',
        ].join(' '),
  );

  private onChange: (value: string) => void = () => {};
  onTouched: () => void = () => {};

  optionId(option: RadioOption): string {
    return `${this.groupName}-${option.value}`;
  }

  isOptionDisabled(option: RadioOption): boolean {
    return this.isDisabled() || Boolean(option.disabled);
  }

  cardClasses(option: RadioOption): string {
    return [
      'relative flex cursor-pointer items-start gap-3 rounded-[var(--rg-radius)] border p-3 transition-colors',
      'has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--ring)]',
      this.current() === option.value
        ? 'border-[var(--primary)] bg-[var(--primary)]/8'
        : 'border-[var(--border)] hover:bg-[var(--surface-muted)]',
      this.isOptionDisabled(option) ? 'cursor-not-allowed opacity-60 hover:bg-transparent' : '',
    ]
      .filter(Boolean)
      .join(' ');
  }

  rowClasses(option: RadioOption): string {
    return [
      'flex cursor-pointer items-start gap-2.5',
      this.isOptionDisabled(option) ? 'cursor-not-allowed opacity-60' : '',
    ]
      .filter(Boolean)
      .join(' ');
  }

  select(next: string): void {
    this.value.set(next);
    this.onChange(next);
    this.onTouched();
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
    this.formDisabled.set(isDisabled);
  }
}
