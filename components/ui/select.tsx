import * as React from 'react';

import { cx, vars, radiusOf, type Radius, type Size } from '@/lib/ui/props';

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

/* Padding, text size and the chevron offset move together, so the chevron
   always sits the same distance from the text as the field's own padding. */
const sizes: Record<
  Size,
  { padX: string; padY: string; text: string; chevron: string }
> = {
  sm: { padX: '0.75rem', padY: '0.375rem', text: '0.75rem', chevron: '0.625rem' },
  md: { padX: '1rem', padY: '0.625rem', text: '0.875rem', chevron: '0.75rem' },
  lg: { padX: '1.25rem', padY: '0.75rem', text: '1rem', chevron: '1rem' },
};

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  options?: SelectOption[];
  invalid?: boolean;
  /** Text shown for an empty value, e.g. "Choose a plan". */
  placeholder?: string;
  /** Control padding and text size. */
  size?: Size;
  /** Corner rounding: a token name or a number of pixels. */
  radius?: Radius | number;
  /** Disables the placeholder row, so a value must be chosen. */
  placeholderDisabled?: boolean;
}

/**
 * Native <select>, styled to match the design system. Keyboard support,
 * mobile pickers and form submission come free from the browser — no
 * custom listbox to maintain.
 */
export function Select({
  options = [],
  invalid = false,
  placeholder,
  size = 'md',
  radius = 'xl',
  placeholderDisabled = false,
  className = '',
  style,
  children,
  ...props
}: SelectProps) {
  const tone = invalid
    ? 'border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30'
    : 'border-[var(--border-strong)] focus:border-[var(--ring)] focus:ring-[var(--ring)]/30';

  return (
    <div className="relative">
      <select
        aria-invalid={invalid || undefined}
        className={cx(
          'w-full appearance-none rounded-[var(--select-radius)] border bg-[var(--surface)] py-[var(--select-pad-y)] pl-[var(--select-pad-x)] pr-[calc(var(--select-pad-x)_+_1.5rem)] text-[length:var(--select-text)] text-[var(--foreground)] transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60',
          tone,
          className,
        )}
        style={vars({
          '--select-radius': radiusOf(radius),
          '--select-pad-x': sizes[size].padX,
          '--select-pad-y': sizes[size].padY,
          '--select-text': sizes[size].text,
          '--select-chevron': sizes[size].chevron,
          ...(style as Record<string, string>),
        })}
        {...props}
      >
        {placeholder ? (
          <option value="" disabled={placeholderDisabled}>
            {placeholder}
          </option>
        ) : null}
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </option>
        ))}
        {children}
      </select>

      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pointer-events-none absolute right-[var(--select-chevron)] top-1/2 size-4 -translate-y-1/2 text-[var(--muted)]"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}

export default Select;
