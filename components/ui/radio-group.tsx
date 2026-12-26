'use client';

import * as React from 'react';

import { cx, radiusOf, vars, type Radius } from '@/lib/ui/props';

/** One choice in the group. `description` is shown under the label in card mode. */
export type RadioOption = {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
};

export type RadioGroupVariant = 'default' | 'cards';
export type RadioGroupOrientation = 'vertical' | 'horizontal';

export type RadioGroupProps = Omit<
  React.HTMLAttributes<HTMLFieldSetElement>,
  'onChange'
> & {
  /** The choices. */
  options?: RadioOption[];
  /** Controlled value. */
  value?: string;
  /** Uncontrolled starting value. */
  defaultValue?: string;
  /** Fires on change. */
  onValueChange?: (value: string) => void;
  /** Stacked or inline. */
  orientation?: RadioGroupOrientation;
  /** Plain radios or selectable cards. */
  variant?: RadioGroupVariant;
  /** Group legend. */
  label?: string;
  /** Helper line under the legend. */
  hint?: string;
  /** Error line, and switches to invalid styling. */
  error?: string;
  /** Shared form name. */
  name?: string;
  /** Marks the group required. */
  required?: boolean;
  /** Disables every option. */
  disabled?: boolean;
  /** Card variant: grid columns. */
  columns?: 1 | 2 | 3;
  /** Corner rounding of the card variant: a token name or pixels. */
  radius?: Radius | number;
};

const columnClass: Record<1 | 2 | 3, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3',
};

/** Mutually exclusive choices: plain radios or selectable cards. */
export function RadioGroup({
  options = [],
  value,
  defaultValue,
  onValueChange,
  orientation = 'vertical',
  variant = 'default',
  label,
  hint,
  error,
  name,
  required = false,
  disabled = false,
  columns = 1,
  radius = 'md',
  className = '',
  style,
  ...props
}: RadioGroupProps) {
  const [inner, setInner] = React.useState(defaultValue ?? '');
  const current = value ?? inner;
  const generatedName = React.useId();
  const groupName = name ?? generatedName;
  const messageId = React.useId();

  const select = (next: string) => {
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };

  return (
    <fieldset
      className={cx('space-y-2', disabled && 'opacity-60', className)}
      style={vars({
        '--rg-radius': radiusOf(radius),
        ...(style as Record<string, string>),
      })}
      aria-describedby={error || hint ? messageId : undefined}
      disabled={disabled}
      {...props}
    >
      {label ? (
        <legend className="text-sm font-medium text-[var(--foreground)]">
          {label}
          {required ? <span className="text-[var(--danger)]"> *</span> : null}
        </legend>
      ) : null}
      {hint ? (
        <p id={messageId} className="text-xs text-[var(--muted)]">
          {hint}
        </p>
      ) : null}

      {options.length === 0 ? (
        <p className="rounded-[var(--rg-radius)] border border-dashed border-[var(--border)] px-3 py-2 text-xs text-[var(--muted)]">
          No options yet.
        </p>
      ) : (
        <div
          className={cx(
            variant === 'cards'
              ? cx('grid gap-2', columnClass[columns])
              : cx(
                  'flex gap-2',
                  orientation === 'horizontal'
                    ? 'flex-wrap items-center'
                    : 'flex-col',
                ),
          )}
        >
          {options.map((option) => {
            const optionId = `${groupName}-${option.value}`;
            const checked = current === option.value;
            const optionDisabled = disabled || Boolean(option.disabled);

            if (variant === 'cards') {
              return (
                <label
                  key={option.value}
                  htmlFor={optionId}
                  className={cx(
                    'relative flex cursor-pointer items-start gap-3 rounded-[var(--rg-radius)] border p-3 transition-colors',
                    'has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--ring)]',
                    checked
                      ? 'border-[var(--primary)] bg-[var(--primary)]/8'
                      : 'border-[var(--border)] hover:bg-[var(--surface-muted)]',
                    optionDisabled && 'cursor-not-allowed opacity-60 hover:bg-transparent',
                  )}
                >
                  <input
                    id={optionId}
                    type="radio"
                    name={groupName}
                    value={option.value}
                    checked={checked}
                    disabled={optionDisabled}
                    required={required}
                    aria-invalid={error ? true : undefined}
                    onChange={() => select(option.value)}
                    className="mt-0.5 size-4 shrink-0 cursor-pointer appearance-none rounded-full border border-[var(--border-strong)] bg-[var(--surface)] transition-colors checked:border-[var(--primary)] checked:bg-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:cursor-not-allowed"
                  />
                  <span className="flex min-w-0 flex-col">
                    <span className="text-sm font-medium text-[var(--foreground)]">
                      {option.label}
                    </span>
                    {option.description ? (
                      <span className="text-xs leading-relaxed text-[var(--muted)]">
                        {option.description}
                      </span>
                    ) : null}
                  </span>
                </label>
              );
            }

            return (
              <label
                key={option.value}
                htmlFor={optionId}
                className={cx(
                  'flex cursor-pointer items-start gap-2.5',
                  optionDisabled && 'cursor-not-allowed opacity-60',
                )}
              >
                <input
                  id={optionId}
                  type="radio"
                  name={groupName}
                  value={option.value}
                  checked={checked}
                  disabled={optionDisabled}
                  required={required}
                  aria-invalid={error ? true : undefined}
                  onChange={() => select(option.value)}
                  className="mt-0.5 size-4 shrink-0 cursor-pointer appearance-none rounded-full border border-[var(--border-strong)] bg-[var(--surface)] transition-colors checked:border-[var(--primary)] checked:bg-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:cursor-not-allowed"
                />
                <span className="flex min-w-0 flex-col">
                  <span className="text-sm text-[var(--foreground)]">{option.label}</span>
                  {option.description ? (
                    <span className="text-xs leading-relaxed text-[var(--muted)]">
                      {option.description}
                    </span>
                  ) : null}
                </span>
              </label>
            );
          })}
        </div>
      )}

      {error ? (
        <p id={messageId} className="text-xs font-medium text-[var(--danger)]">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

export default RadioGroup;
