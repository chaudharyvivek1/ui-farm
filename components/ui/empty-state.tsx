import * as React from 'react';

import { cx, vars, radiusOf, type Radius } from '@/lib/ui/props';

export type EmptyStateTone = 'neutral' | 'danger';
export type EmptyStateSize = 'sm' | 'md' | 'lg';

const sizeMap: Record<EmptyStateSize, string> = {
  sm: 'gap-2 py-8',
  md: 'gap-3 py-14',
  lg: 'gap-4 py-20',
};

const iconSize: Record<EmptyStateSize, string> = {
  sm: 'size-8',
  md: 'size-12',
  lg: 'size-16',
};

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Icon or illustration. 48 to 64 px at the default size. */
  icon?: React.ReactNode;
  /** Main line. */
  title?: string;
  /** Two lines of help at most. */
  description?: string;
  /** Primary action, usually a Button. */
  action?: React.ReactNode;
  /** Quiet secondary action. */
  secondaryAction?: React.ReactNode;
  /** Error variants use danger. */
  tone?: EmptyStateTone;
  /** Padding and icon size. */
  size?: EmptyStateSize;
  /** Dashed border around the block. */
  bordered?: boolean;
  /** Corner rounding of the dashed border: a token name or a number of pixels. */
  radius?: Radius | number;
}

export function EmptyState({
  icon,
  title = 'Nothing here yet',
  description,
  action,
  secondaryAction,
  tone = 'neutral',
  size = 'md',
  bordered = true,
  radius = 'lg',
  className = '',
  style,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={cx(
        'flex flex-col items-center justify-center px-6 text-center',
        sizeMap[size],
        bordered && 'rounded-[var(--es-radius)] border border-dashed border-[var(--border)]',
        className,
      )}
      style={vars({
        '--es-radius': radiusOf(radius),
        ...(style as Record<string, string>),
      })}
      {...props}
    >
      {icon ? (
        <span
          aria-hidden="true"
          className={cx(
            'grid shrink-0 place-items-center [&_svg]:size-full',
            iconSize[size],
            tone === 'danger' ? 'text-[var(--danger)]' : 'text-[var(--muted)]',
          )}
        >
          {icon}
        </span>
      ) : null}
      <div className="max-w-sm space-y-1">
        <p className="break-words text-base font-semibold text-[var(--foreground)]">{title}</p>
        {description ? (
          <p className="break-words text-sm leading-relaxed text-[var(--muted)]">
            {description}
          </p>
        ) : null}
      </div>
      {action || secondaryAction ? (
        <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
          {action}
          {secondaryAction}
        </div>
      ) : null}
    </div>
  );
}

export default EmptyState;
