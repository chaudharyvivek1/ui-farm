import * as React from 'react';

import {
  cx,
  vars,
  radiusOf,
  toneVar,
  type Radius,
  type Size,
  type Tone,
} from '@/lib/ui/props';

export type BadgeVariant =
  | 'default'
  | 'primary'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger'
  | 'outline';

/* The class string is fixed: size, radius and tone travel in CSS variables,
   so the same string works for every combination. */
const base =
  'inline-flex items-center gap-1.5 rounded-[var(--badge-radius)] border px-[var(--badge-pad-x)] py-[var(--badge-pad-y)] text-[length:var(--badge-text)] font-semibold leading-5';

const variants: Record<BadgeVariant, string> = {
  default:
    'border-[var(--border)] bg-[var(--surface-muted)] text-[var(--foreground)]',
  primary:
    'border-[var(--primary)]/25 bg-[var(--primary)]/12 text-[var(--primary)]',
  accent:
    'border-[var(--accent)]/25 bg-[var(--accent)]/12 text-[var(--accent)]',
  success: 'border-[var(--success)]/25 bg-[var(--success)]/12 text-[var(--success)]',
  warning: 'border-[var(--warning)]/25 bg-[var(--warning)]/12 text-[var(--warning)]',
  danger: 'border-[var(--danger)]/25 bg-[var(--danger)]/12 text-[var(--danger)]',
  outline: 'border-[var(--border)] bg-transparent text-[var(--muted-foreground)]',
};

/* When a tone is given it replaces the variant's colour family. */
const toneClasses =
  'border-[var(--badge-tone)]/25 bg-[var(--badge-tone)]/12 text-[var(--badge-tone)]';

const sizes: Record<Size, { padX: string; padY: string; text: string; dot: string }> = {
  sm: { padX: '0.5rem', padY: '0.0625rem', text: '0.6875rem', dot: '0.3125rem' },
  md: { padX: '0.625rem', padY: '0.125rem', text: '0.75rem', dot: '0.375rem' },
  lg: { padX: '0.75rem', padY: '0.25rem', text: '0.875rem', dot: '0.4375rem' },
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  /** Control height and text size. */
  size?: Size;
  /** Corner rounding: a token name or a number of pixels. */
  radius?: Radius | number;
  /** Colour family; overrides the one the variant implies. */
  tone?: Tone;
  /** Renders a small dot before the label. */
  dot?: boolean;
}

export function Badge({
  variant = 'default',
  size = 'md',
  radius = 'full',
  tone,
  dot = false,
  className = '',
  style,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cx(base, tone ? toneClasses : variants[variant], className)}
      style={vars({
        '--badge-radius': radiusOf(radius),
        '--badge-pad-x': sizes[size].padX,
        '--badge-pad-y': sizes[size].padY,
        '--badge-text': sizes[size].text,
        '--badge-dot': sizes[size].dot,
        ...(tone ? { '--badge-tone': toneVar(tone) } : {}),
        ...(style as Record<string, string>),
      })}
      {...props}
    >
      {dot ? (
        <span
          aria-hidden="true"
          className="size-[var(--badge-dot)] rounded-full bg-current"
        />
      ) : null}
      {children}
    </span>
  );
}

export default Badge;
