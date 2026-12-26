import * as React from 'react';

import { cx, vars, toneVar, type Size, type Tone } from '@/lib/ui/props';

const sizes: Record<Size, string> = {
  sm: '0.75rem',
  md: '0.875rem',
  lg: '1rem',
};

export interface LabelProps
  extends React.LabelHTMLAttributes<HTMLLabelElement> {
  /** Appends an asterisk for required fields. */
  required?: boolean;
  /** Muted hint shown to the right of the label. */
  hint?: string;
  /** Label text size. */
  size?: Size;
  /** Colour of the required marker. */
  tone?: Tone;
}

export function Label({
  required = false,
  hint,
  size = 'md',
  tone = 'danger',
  className = '',
  style,
  children,
  ...props
}: LabelProps) {
  return (
    <label
      className={cx(
        'flex items-center justify-between gap-3 text-[length:var(--label-text)] font-medium text-[var(--foreground)]',
        className,
      )}
      style={vars({
        '--label-text': sizes[size],
        '--label-tone': toneVar(tone),
        ...(style as Record<string, string>),
      })}
      {...props}
    >
      <span>
        {children}
        {required ? (
          <span aria-hidden="true" className="ml-1 text-[var(--label-tone)]">
            *
          </span>
        ) : null}
      </span>
      {hint ? (
        <span className="text-xs font-normal text-[var(--muted)]">{hint}</span>
      ) : null}
    </label>
  );
}

export default Label;
