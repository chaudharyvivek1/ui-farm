'use client';

import * as React from 'react';

import { Field, type FieldSize } from './field';
import { formatPhoneIN, onlyDigits } from './input-utils';
import { cx, vars, radiusOf, type Radius } from '@/lib/ui/props';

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

const fieldSizes: Record<FieldSize, { padX: string; padY: string; text: string }> = {
  sm: { padX: '0.75rem', padY: '0.375rem', text: '0.75rem' },
  md: { padX: '1rem', padY: '0.625rem', text: '0.875rem' },
  lg: { padX: '1.25rem', padY: '0.75rem', text: '1rem' },
};

const fieldBase =
  'w-full border bg-[var(--surface)] text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60';

export interface PhoneInputProps {
  label?: string;
  hint?: string;
  error?: string;
  invalid?: boolean;

  value?: string;
  defaultValue?: string;
  /** Receives the digits without spaces or the country code. */
  onValueChange?: (digits: string) => void;

  /** Country code shown as a fixed prefix. */
  countryCode?: string;
  /** Countries offered in the prefix picker. Without it the prefix is fixed. */
  countries?: PhoneCountry[];
  /** Country selected first: an ISO code or a dialling prefix. */
  defaultCountry?: string;
  /** Digits allowed after the country code. */
  length?: number;
  placeholder?: string;
  size?: FieldSize;
  /** Corner rounding: a token name or a number of pixels. */
  radius?: Radius | number;
  disabled?: boolean;
  id?: string;
  className?: string;
  name?: string;
  required?: boolean;
}

/**
 * Mobile field: digits only, capped at the country's length, grouped as
 * 98765 43210 while typing. The value handed back is the raw digits, which is
 * what a backend usually wants to store.
 */
export function PhoneInput({
  label,
  hint,
  error,
  invalid = false,
  value,
  defaultValue = '',
  onValueChange,
  countryCode = '+91',
  countries,
  defaultCountry = 'IN',
  length = 10,
  placeholder = '98765 43210',
  size = 'md',
  radius = 'xl',
  disabled = false,
  id,
  className = '',
  name,
  required,
}: PhoneInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const inputRef = React.useRef<HTMLInputElement>(null);
  // Digits to the left of the caret. The value is re-formatted on every
  // keystroke, so the caret has to be put back afterwards or it jumps to the
  // end of the field.
  const caretDigits = React.useRef<number | null>(null);

  const [selected, setSelected] = React.useState(defaultCountry);
  React.useEffect(() => {
    setSelected(defaultCountry);
  }, [defaultCountry]);

  const active =
    countries?.find(
      (country) => country.code === selected || country.dial === selected,
    ) ?? countries?.[0];

  // A country list switches the prefix to a picker; without one the prefix is
  // the fixed `countryCode` prop, exactly as before.
  const dial = countries ? active?.dial ?? countryCode : countryCode;
  const cap = countries ? active?.length ?? length : length;
  const placeholderText = countries ? active?.placeholder ?? placeholder : placeholder;

  const [internal, setInternal] = React.useState(defaultValue);
  const isControlled = value !== undefined;
  const digits = onlyDigits(isControlled ? value : internal).slice(0, cap);
  const hasError = Boolean(error) || invalid;
  const formatted = formatPhoneIN(digits);

  function commit(next: string, digitsBeforeCaret: number) {
    caretDigits.current = Math.min(digitsBeforeCaret, next.length);
    if (!isControlled) setInternal(next);
    onValueChange?.(next);
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { value: raw, selectionStart } = event.target;
    const caret = selectionStart ?? raw.length;
    const next = onlyDigits(raw).slice(0, cap);
    commit(next, onlyDigits(raw.slice(0, caret)).length);
  }

  // Backspace over a formatting space deletes the space, which the formatter
  // puts straight back — the keystroke looks swallowed. Delete the digit next
  // to it instead, which is what the user meant.
  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key !== 'Backspace' && event.key !== 'Delete') return;

    const element = event.currentTarget;
    const start = element.selectionStart ?? 0;
    const end = element.selectionEnd ?? 0;
    if (start !== end) return;

    const target = event.key === 'Backspace' ? start - 1 : start;
    if (formatted[target] !== ' ') return;

    const digitsBeforeSpace = onlyDigits(formatted.slice(0, target)).length;
    const removeAt = event.key === 'Backspace' ? digitsBeforeSpace - 1 : digitsBeforeSpace;
    if (removeAt < 0 || removeAt >= digits.length) return;

    event.preventDefault();
    commit(digits.slice(0, removeAt) + digits.slice(removeAt + 1), removeAt);
  }

  React.useLayoutEffect(() => {
    const element = inputRef.current;
    const target = caretDigits.current;
    if (!element || target === null) return;

    caretDigits.current = null;
    if (document.activeElement !== element) return;

    let seen = 0;
    let position = formatted.length;
    for (let index = 0; index < formatted.length; index += 1) {
      if (/\d/.test(formatted[index])) seen += 1;
      if (seen === target) {
        position = index + 1;
        break;
      }
    }
    element.setSelectionRange(position, position);
  }, [formatted, digits]);

  const tone = hasError
    ? 'border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30'
    : 'border-[var(--border-strong)] focus:border-[var(--ring)] focus:ring-[var(--ring)]/30';

  const prefixSkin =
    'flex select-none items-center border border-r-0 border-[var(--border)] bg-[var(--surface-muted)] text-[var(--muted)]';

  return (
    <Field
      label={label}
      hint={hint}
      error={error}
      htmlFor={inputId}
      required={required}
      messageId={`${inputId}-message`}
    >
      {/* The visible field shows "98765 43210"; a native form submit should
          still post the raw digits, so they travel in a hidden input. */}
      {name ? <input type="hidden" name={name} value={digits} /> : null}

      <div
        className="flex items-stretch"
        style={vars({
          '--phone-radius': radiusOf(radius),
          '--phone-pad-x': fieldSizes[size].padX,
          '--phone-pad-y': fieldSizes[size].padY,
          '--phone-text': fieldSizes[size].text,
        })}
      >
        {countries && countries.length > 0 ? (
          <select
            aria-label="Country code"
            value={active?.code ?? ''}
            onChange={(event) => setSelected(event.target.value)}
            disabled={disabled}
            className={cx(
              prefixSkin,
              'cursor-pointer rounded-l-[var(--phone-radius)] px-[var(--phone-pad-x)] text-[length:var(--phone-text)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]/30 disabled:cursor-not-allowed disabled:opacity-60',
            )}
          >
            {countries.map((country) => (
              <option key={country.code} value={country.code}>
                {`${country.dial} ${country.label ?? country.code}`}
              </option>
            ))}
          </select>
        ) : (
          <span
            className={cx(
              prefixSkin,
              'rounded-l-[var(--phone-radius)] px-[var(--phone-pad-x)] text-[length:var(--phone-text)]',
            )}
          >
            {dial}
          </span>
        )}
        <input
          ref={inputRef}
          id={inputId}
          required={required}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          value={formatted}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          placeholder={placeholderText}
          aria-invalid={hasError || undefined}
          aria-describedby={error || (!label && hint) ? `${inputId}-message` : undefined}
          className={cx(
            fieldBase,
            'px-[var(--phone-pad-x)] py-[var(--phone-pad-y)] text-[length:var(--phone-text)]',
            tone,
            'rounded-l-none rounded-r-[var(--phone-radius)] tabular-nums',
            className,
          )}
          style={vars({
            '--phone-pad-x': fieldSizes[size].padX,
            '--phone-pad-y': fieldSizes[size].padY,
            '--phone-text': fieldSizes[size].text,
            '--phone-radius': radiusOf(radius),
          })}
        />
      </div>
    </Field>
  );
}

export default PhoneInput;
