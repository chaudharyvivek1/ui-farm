'use client';

import * as React from 'react';

import { Field, type FieldSize } from './field';
import { cx, vars, radiusOf, type Radius } from '@/lib/ui/props';

const fieldSizes: Record<FieldSize, string> = {
  sm: 'px-3 py-1.5 text-[13px]',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-5 py-3 text-base',
};

const fieldBase =
  'w-full rounded-[var(--pi-radius)] border bg-[var(--surface)] text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60';

export interface PasswordInputProps {
  label?: string;
  hint?: string;
  error?: string;
  invalid?: boolean;

  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;

  /** Shows the strength meter under the field. */
  showStrength?: boolean;
  /** Replaces the built-in strength meter with your own node. */
  strengthSlot?: React.ReactNode;
  /** Milliseconds before the show/hide toggle takes effect. 0 is immediate. */
  revealDelay?: number;
  placeholder?: string;
  size?: FieldSize;
  /** Corner rounding: a token name or a number of pixels. */
  radius?: Radius | number;
  disabled?: boolean;
  id?: string;
  className?: string;
  name?: string;
  required?: boolean;
  autoComplete?: string;
}

const levels = [
  { label: 'Too short', tone: 'bg-[var(--danger)]', width: 'w-1/4' },
  { label: 'Weak', tone: 'bg-[var(--danger)]', width: 'w-1/3' },
  { label: 'Fair', tone: 'bg-[var(--warning)]', width: 'w-2/4' },
  { label: 'Good', tone: 'bg-[var(--primary)]', width: 'w-3/4' },
  { label: 'Strong', tone: 'bg-[var(--success)]', width: 'w-full' },
] as const;

function score(value: string): number {
  if (!value) return 0;
  let points = 0;
  if (value.length >= 8) points += 1;
  if (value.length >= 12) points += 1;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) points += 1;
  if (/\d/.test(value)) points += 1;
  if (/[^A-Za-z0-9]/.test(value)) points += 1;
  return Math.min(points, 4);
}

/**
 * Password field with a show/hide toggle and an optional strength meter.
 * The meter is a hint, not a rule — enforce the real policy on the server.
 */
export function PasswordInput({
  label,
  hint,
  error,
  invalid = false,
  value,
  defaultValue = '',
  onValueChange,
  showStrength = false,
  strengthSlot,
  revealDelay = 0,
  placeholder = '••••••••',
  size = 'md',
  radius = 'xl',
  disabled = false,
  id,
  className = '',
  name,
  required,
  autoComplete = 'current-password',
}: PasswordInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;

  const [visible, setVisible] = React.useState(false);
  const [internal, setInternal] = React.useState(defaultValue);
  const revealTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const isControlled = value !== undefined;
  const current = isControlled ? value : internal;
  const hasError = Boolean(error) || invalid;

  const strength = levels[score(current)];

  React.useEffect(
    () => () => {
      if (revealTimer.current) clearTimeout(revealTimer.current);
    },
    [],
  );

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    if (!isControlled) setInternal(event.target.value);
    onValueChange?.(event.target.value);
  }

  function toggleVisible() {
    if (revealDelay <= 0) {
      setVisible((state) => !state);
      return;
    }
    if (revealTimer.current) clearTimeout(revealTimer.current);
    revealTimer.current = setTimeout(() => setVisible((state) => !state), revealDelay);
  }

  const tone = hasError
    ? 'border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30'
    : 'border-[var(--border-strong)] focus:border-[var(--ring)] focus:ring-[var(--ring)]/30';

  return (
    <Field
      label={label}
      hint={hint}
      error={error}
      htmlFor={inputId}
      required={required}
      messageId={`${inputId}-message`}
    >
      <div className="relative flex items-center">
        <input
          id={inputId}
          name={name}
          required={required}
          type={visible ? 'text' : 'password'}
          autoComplete={autoComplete}
          value={current}
          onChange={handleChange}
          disabled={disabled}
          placeholder={placeholder}
          aria-invalid={hasError || undefined}
          aria-describedby={error || (!label && hint) ? `${inputId}-message` : undefined}
          className={cx(fieldBase, fieldSizes[size], tone, 'pr-11', className)}
          style={vars({
            '--pi-radius': radiusOf(radius),
          })}
        />
        <button
          type="button"
          onClick={toggleVisible}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          disabled={disabled}
          className="absolute right-3 flex size-6 items-center justify-center rounded-md text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
        >
          {visible ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
              <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
              <path d="M3 3l18 18M10.6 10.6a3 3 0 0 0 4.2 4.2M9.4 5.3A9.9 9.9 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-2.4 3.4M6.3 6.9A17 17 0 0 0 2 12s3.6 7 10 7a9.6 9.6 0 0 0 3.7-.7" />
            </svg>
          )}
        </button>
      </div>

      {strengthSlot ? (
        <div>{strengthSlot}</div>
      ) : showStrength && current ? (
        <div className="space-y-1.5">
          <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
            <div className={`h-full rounded-full transition-all ${strength.tone} ${strength.width}`} />
          </div>
          <p className="text-[11px] text-[var(--muted)]">{strength.label}</p>
        </div>
      ) : null}
    </Field>
  );
}

export default PasswordInput;
