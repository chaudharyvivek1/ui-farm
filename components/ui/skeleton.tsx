import * as React from 'react';

import { cx, vars, radiusOf, type Radius } from '@/lib/ui/props';

export type SkeletonVariant = 'block' | 'text' | 'circle' | 'card';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Prebuilt shapes for common layouts. */
  variant?: SkeletonVariant;
  /** Corner rounding: a token name or a number of pixels. */
  radius?: Radius | number;
  /** Renders this many repeated lines. 1 is a single shape. */
  count?: number;
}

const shapes: Record<SkeletonVariant, string> = {
  block: 'h-4 w-full',
  text: 'h-3.5 w-3/4',
  circle: 'size-10',
  card: 'h-40 w-full',
};

/* The radius each shape defaults to when no radius prop is given. */
const defaultRadius: Record<SkeletonVariant, Radius> = {
  block: 'md',
  text: 'md',
  circle: 'full',
  card: 'xl',
};

export function Skeleton({
  variant = 'block',
  radius,
  count = 1,
  className = '',
  style,
  ...props
}: SkeletonProps) {
  const shapeStyle = vars({
    '--sk-radius': radiusOf(radius ?? defaultRadius[variant]),
    ...(style as Record<string, string>),
  });
  const shape = 'animate-pulse bg-[var(--surface-muted)] rounded-[var(--sk-radius)] motion-reduce:animate-none';

  if (count > 1) {
    return (
      <div
        aria-hidden="true"
        className={cx('space-y-2.5', className)}
        style={shapeStyle}
        {...props}
      >
        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            className={cx(shape, shapes[variant], index === count - 1 ? 'w-1/2' : '')}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cx(shape, shapes[variant], className)}
      style={shapeStyle}
      {...props}
    />
  );
}

/** Convenience composition: a stack of text lines. */
export function SkeletonText({
  lines = 3,
  radius,
  className = '',
}: {
  lines?: number;
  radius?: Radius | number;
  className?: string;
}) {
  return (
    <div className={cx('space-y-2.5', className)} aria-hidden="true">
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          variant="text"
          radius={radius}
          className={index === lines - 1 ? 'w-1/2' : undefined}
        />
      ))}
    </div>
  );
}

export default Skeleton;
