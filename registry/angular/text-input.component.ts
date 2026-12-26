import { Component, OnInit, computed, forwardRef, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

type Allowed = 'any' | 'alpha' | 'alphanumeric' | 'digits';
type Transform = 'none' | 'upper' | 'lower' | 'capitalize-words' | 'trim';
type FieldSize = 'sm' | 'md' | 'lg';

const FIELD_SIZES: Record<FieldSize, string> = {
  sm: 'px-3 py-1.5 text-[13px]',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-5 py-3 text-base',
};

const onlyDigits = (v: string) => v.replace(/\D+/g, '');
const onlyAlpha = (v: string, spaces: boolean) =>
  (spaces ? v.replace(/[^\p{L}\s]+/gu, '') : v.replace(/[^\p{L}]+/gu, '')).replace(/\s{2,}/g, ' ');
const onlyAlphaNumeric = (v: string) =>
  v.replace(/[^\p{L}\p{N}\s]+/gu, '').replace(/\s{2,}/g, '');
const capitalizeWords = (v: string) =>
  v
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/(^|\s)([a-z])/g, (_m, s: string, l: string) => s + l.toUpperCase());

const applyTransform = (v: string, transform: Transform) => {
  switch (transform) {
    case 'upper': return v.toUpperCase();
    case 'lower': return v.toLowerCase();
    case 'capitalize-words': return capitalizeWords(v);
    case 'trim': return v.trimStart();
    default: return v;
  }
};

@Component({
  selector: 'uif-text-input',
  standalone: true,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => TextInputComponent), multi: true },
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

      <div class="relative flex items-center">
        @if (startIcon()) {
          <span class="pointer-events-none absolute left-3 flex text-[var(--muted)]">
            <ng-content select="[uifStartIcon]" />
          </span>
        }

        <input
          [id]="inputId"
          [class]="classes()"
          [value]="value()"
          [attr.placeholder]="placeholder()"
          [attr.maxlength]="maxLength() || null"
          [attr.aria-invalid]="hasError() || null"
          [attr.aria-describedby]="describedBy()"
          [disabled]="isDisabled()"
          [required]="required()"
          (input)="onInput($event)"
          (blur)="onTouched()"
        />

        @if (clearable() && value() && !isDisabled()) {
          <button
            type="button"
            aria-label="Clear"
            class="absolute right-3 flex size-5 items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"
            (click)="clear()"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="size-3.5" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        } @else if (endIcon()) {
          <span class="absolute right-3 flex text-[var(--muted)]">
            <ng-content select="[uifEndIcon]" />
          </span>
        }
      </div>

      @if (error()) {
        <p [id]="inputId + '-message'" class="text-xs leading-relaxed text-[var(--danger)]" role="alert">{{ error() }}</p>
      } @else if (!label() && hint()) {
        <p [id]="inputId + '-message'" class="text-xs leading-relaxed text-[var(--muted)]">{{ hint() }}</p>
      }

      @if (showCount() && maxLength()) {
        <p class="text-right text-[11px] tabular-nums text-[var(--muted)]">{{ value().length }} / {{ maxLength() }}</p>
      }
    </div>
  `,
})
export class TextInputComponent implements ControlValueAccessor, OnInit {
  readonly label = input('');
  readonly hint = input('');
  readonly error = input('');
  readonly invalid = input(false);
  readonly placeholder = input('');
  readonly defaultValue = input('');
  readonly allowed = input<Allowed>('any');
  readonly allowSpaces = input(true);
  readonly transform = input<Transform>('none');
  readonly maxLength = input(0);
  readonly showCount = input(false);
  readonly clearable = input(false);
  readonly required = input(false);
  readonly size = input<FieldSize>('md');
  /** Set true and project an element with the `uifStartIcon` attribute; the input gets pl-10. */
  readonly startIcon = input(false);
  /** Set true and project an element with the `uifEndIcon` attribute; the input gets pr-10. */
  readonly endIcon = input(false);

  readonly value = signal('');
  readonly isDisabled = signal(false);
  readonly inputId = `uif-text-${Math.random().toString(36).slice(2, 9)}`;

  private onChange: (value: string) => void = () => {};
  onTouched: () => void = () => {};

  readonly hasError = computed(() => Boolean(this.error()) || this.invalid());

  readonly describedBy = computed(() =>
    this.error() || (!this.label() && this.hint()) ? `${this.inputId}-message` : null,
  );

  readonly classes = computed(() =>
    [
      'w-full rounded-xl border bg-[var(--surface)] text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60',
      FIELD_SIZES[this.size()],
      this.hasError()
        ? 'border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30'
        : 'border-[var(--border)] focus:border-[var(--primary)] focus:ring-[var(--primary)]/30',
      this.startIcon() ? 'pl-10' : '',
      this.endIcon() || this.clearable() ? 'pr-10' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );

  ngOnInit(): void {
    // A defaultValue is cleaned once on mount, so a prefilled "vivek chaudhary"
    // shows as "Vivek Chaudhary" instead of contradicting the transform.
    this.value.set(this.clean(this.defaultValue()));
  }

  private clean(raw: string): string {
    let next = raw;

    switch (this.allowed()) {
      case 'alpha': next = onlyAlpha(next, this.allowSpaces()); break;
      case 'alphanumeric': next = onlyAlphaNumeric(next); break;
      case 'digits': next = onlyDigits(next); break;
      default: break;
    }

    next = applyTransform(next, this.transform());
    if (this.maxLength()) next = next.slice(0, this.maxLength());
    return next;
  }

  onInput(event: Event): void {
    const element = event.target as HTMLInputElement;
    const next = this.clean(element.value);

    element.value = next;
    this.value.set(next);
    this.onChange(next);
  }

  clear(): void {
    this.value.set('');
    this.onChange('');
  }

  writeValue(value: string | null): void { this.value.set(value ?? ''); }
  registerOnChange(fn: (value: string) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.isDisabled.set(isDisabled); }
}
