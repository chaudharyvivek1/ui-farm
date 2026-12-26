import * as React from 'react';

import { cx, vars, radiusOf, type Radius } from '@/lib/ui/props';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'accent'
  | 'danger';

export type ButtonSize = 'sm' | 'md' | 'lg';

export type ButtonTone =
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'danger'
  | 'success'
  | 'warning';

/** The colour a tone resolves to, as the two CSS variables the button reads. */
const toneColors: Record<ButtonTone, { bg: string; fg: string }> = {
  primary: { bg: 'var(--primary)', fg: 'var(--primary-foreground)' },
  secondary: { bg: 'var(--secondary)', fg: 'var(--secondary-foreground)' },
  accent: { bg: 'var(--accent)', fg: 'var(--accent-foreground)' },
  danger: { bg: 'var(--danger)', fg: 'var(--primary-foreground)' },
  success: { bg: 'var(--success)', fg: 'var(--primary-foreground)' },
  warning: { bg: 'var(--warning)', fg: 'var(--primary-foreground)' },
};

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--btn-radius)] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:pointer-events-none disabled:opacity-50';

/* The colour utilities read --btn-bg / --btn-fg, with the variant's own colour
   as the fallback, so the same class string works with and without a tone. */
const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--btn-bg,var(--primary))] text-[var(--btn-fg,var(--primary-foreground))] shadow-md shadow-[var(--primary)]/25 hover:brightness-110',
  secondary:
    'bg-[var(--btn-bg,var(--secondary))] text-[var(--btn-fg,var(--secondary-foreground))] shadow-md hover:brightness-110',
  outline:
    'border-2 border-[var(--border-strong)] text-[var(--foreground)] hover:bg-[var(--surface-muted)] hover:border-[var(--primary)]/40',
  ghost: 'text-[var(--foreground)] hover:bg-[var(--surface-muted)]',
  accent:
    'bg-[var(--btn-bg,var(--accent))] text-[var(--btn-fg,var(--accent-foreground))] shadow-md hover:brightness-110',
  danger:
    'bg-[var(--btn-bg,var(--danger))] text-[var(--btn-fg,var(--primary-foreground))] shadow-md hover:brightness-110',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'h-8 px-4 text-sm',
  md: 'h-10 px-6 text-base',
  lg: 'h-12 px-8 text-lg font-bold',
};

export type ButtonStyleOptions = {
  /** Corner rounding. A number is pixels. */
  radius?: Radius | number;
  /** Colour family; overrides the one the variant implies. */
  tone?: ButtonTone;
};

/**
 * Class string for the button look, so links can share it:
 * `<Link href="/demo" className={buttonStyles('primary', 'sm')}>`
 */
export function buttonStyles(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  className = '',
  options: ButtonStyleOptions = {},
): string {
  const tone = options.tone;
  return cx(
    base,
    variants[variant],
    sizes[size],
    tone ? 'bg-[var(--btn-bg)] text-[var(--btn-fg)]' : '',
    className,
  );
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Corner rounding: a token name or a number of pixels. */
  radius?: Radius | number;
  /** Colour family; overrides the one the variant implies. */
  tone?: ButtonTone;
  /** Shows a spinner and blocks interaction. */
  loading?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  radius = 'full',
  tone,
  loading = false,
  className = '',
  style,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={buttonStyles(variant, size, className, { tone })}
      style={vars({
        '--btn-radius': radiusOf(radius),
        ...(tone ? { '--btn-bg': toneColors[tone].bg, '--btn-fg': toneColors[tone].fg } : {}),
        ...(style as Record<string, string>),
      })}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      ) : null}
      {children}
    </button>
  );
}

export default Button;
