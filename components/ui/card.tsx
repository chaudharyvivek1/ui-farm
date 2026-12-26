import * as React from 'react';

import {
  cx,
  vars,
  radiusOf,
  padOf,
  elevationOf,
  type Radius,
  type Padding,
  type Elevation,
} from '@/lib/ui/props';

export type CardTone = 'surface' | 'surface-muted' | 'surface-raised' | 'background';

const surface =
  'rounded-[var(--card-radius)] border border-[var(--border)] bg-[var(--card-bg)] p-[var(--card-pad)] shadow-[var(--card-shadow)]';

export type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Adds a hover lift — use for cards that link somewhere. */
  interactive?: boolean;
  /** Corner rounding: a token name or a number of pixels. */
  radius?: Radius | number;
  /** Inner spacing: a token name or a number of pixels. */
  padding?: Padding | number;
  /** Shadow depth. */
  elevation?: Elevation;
  /** Background from the token set. */
  tone?: CardTone;
};

export function Card({
  interactive = false,
  radius = 'lg',
  padding = 'lg',
  elevation = 'sm',
  tone = 'surface',
  className = '',
  style,
  ...props
}: CardProps) {
  return (
    <div
      className={cx(
        surface,
        interactive
          ? 'transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--primary)]/40 hover:shadow-[var(--shadow-md)]'
          : '',
        className,
      )}
      style={vars({
        '--card-radius': radiusOf(radius),
        '--card-pad': padOf(padding),
        '--card-bg': `var(--${tone})`,
        '--card-shadow': elevationOf(elevation),
        ...(style as Record<string, string>),
      })}
      {...props}
    />
  );
}

export function CardHeader({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={['mb-4 space-y-1.5', className].join(' ')} {...props} />;
}

export function CardTitle({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={['text-xl font-bold tracking-tight text-[var(--foreground)]', className]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}

export function CardDescription({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={['text-sm leading-relaxed text-[var(--muted)]', className]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}

export function CardContent({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={className} {...props} />;
}

export function CardFooter({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={[
        'mt-6 flex items-center gap-3 border-t border-[var(--border)] pt-4',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}

export default Card;
