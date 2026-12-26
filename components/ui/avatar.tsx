'use client';

import * as React from 'react';

import { cx, vars, toneVar, type Size, type Tone } from '@/lib/ui/props';

/* One size scale, shared with every other component. */
const sizes: Record<Size, { box: string; text: string; dot: string }> = {
  sm: { box: '2rem', text: '0.75rem', dot: '0.5rem' },
  md: { box: '2.5rem', text: '0.875rem', dot: '0.625rem' },
  lg: { box: '3.5rem', text: '1rem', dot: '0.75rem' },
};

/* Tones that point at a surface token need a readable foreground; the rest
   are colour tokens and can carry their own colour as text. */
const surfaceTones: Tone[] = ['neutral', 'muted'];

const statusTone = {
  online: 'bg-[var(--success)]',
  away: 'bg-[var(--warning)]',
  offline: 'bg-[var(--muted)]',
};

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  src?: string;
  alt?: string;
  /** Used for the initials fallback when the image is missing or fails. */
  name?: string;
  /** Control height and text size. */
  size?: Size;
  /** Colour of the initials fallback. */
  tone?: Tone;
  /** Explicit fallback colour; wins over `tone`. */
  fallbackTone?: Tone;
  /** Shows a status ring around the avatar. */
  status?: 'online' | 'away' | 'offline';
  /** Replaces the initials when the image is missing or fails. */
  fallback?: React.ReactNode;
  /** Called once when the image fails to load, before the fallback shows. */
  onImageError?: () => void;
}

function initials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function Avatar({
  src,
  alt,
  name = '',
  size = 'md',
  tone,
  fallbackTone,
  status,
  fallback,
  onImageError,
  className = '',
  style,
  ...props
}: AvatarProps) {
  const [failed, setFailed] = React.useState(false);

  // A new src gets a fresh chance to load.
  React.useEffect(() => {
    setFailed(false);
  }, [src]);

  const showImage = Boolean(src) && !failed;
  const resolvedTone = fallbackTone ?? tone ?? 'primary';
  const foreground = surfaceTones.includes(resolvedTone)
    ? 'var(--muted-foreground)'
    : toneVar(resolvedTone);

  return (
    <span
      className={cx(
        'relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full border border-[var(--border)] font-semibold',
        'size-[var(--avatar-size)] text-[length:var(--avatar-text)]',
        showImage
          ? 'bg-[var(--surface-muted)]'
          : 'bg-[var(--avatar-tone)]/15 text-[var(--avatar-fg)]',
        className,
      )}
      style={vars({
        '--avatar-size': sizes[size].box,
        '--avatar-text': sizes[size].text,
        '--avatar-dot': sizes[size].dot,
        '--avatar-tone': toneVar(resolvedTone),
        '--avatar-fg': foreground,
        ...(style as Record<string, string>),
      })}
      {...props}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt ?? name}
          className="size-full object-cover"
          onError={() => {
            setFailed(true);
            onImageError?.();
          }}
        />
      ) : fallback !== undefined ? (
        fallback
      ) : (
        <span aria-hidden={name ? undefined : true}>{initials(name)}</span>
      )}

      {status ? (
        <span
          aria-label={`Status: ${status}`}
          className={cx(
            'absolute bottom-0 right-0 size-[var(--avatar-dot)] rounded-full ring-2 ring-[var(--surface)]',
            statusTone[status],
          )}
        />
      ) : null}
    </span>
  );
}

export default Avatar;
