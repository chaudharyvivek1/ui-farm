import * as React from 'react';

import { cx, vars, gapOf, type Gap } from '@/lib/ui/props';

export type SeparatorLabelAlign = 'start' | 'center' | 'end';

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
  /** Optional label, e.g. "or". */
  label?: string;
  /** Space around the rule: a token name or a number of pixels. */
  spacing?: Gap | number;
  /** Where the label sits when the rule is horizontal. */
  labelAlign?: SeparatorLabelAlign;
}

const line = 'h-px flex-1 bg-[var(--border)]';

export function Separator({
  orientation = 'horizontal',
  label,
  spacing = 'none',
  labelAlign = 'center',
  className = '',
  style,
  ...props
}: SeparatorProps) {
  const gap = vars({
    '--sep-gap': gapOf(spacing),
    ...(style as Record<string, string>),
  });

  if (orientation === 'vertical') {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={cx('h-full w-px shrink-0 bg-[var(--border)] mx-[var(--sep-gap)]', className)}
        style={gap}
        {...props}
      />
    );
  }

  if (label) {
    return (
      <div
        role="separator"
        className={cx(
          'flex items-center gap-3 my-[var(--sep-gap)] text-xs uppercase tracking-wider text-[var(--muted)]',
          className,
        )}
        style={gap}
        {...props}
      >
        {labelAlign !== 'start' ? <span className={line} /> : null}
        <span className="shrink-0">{label}</span>
        {labelAlign !== 'end' ? <span className={line} /> : null}
      </div>
    );
  }

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      className={cx('h-px w-full bg-[var(--border)] my-[var(--sep-gap)]', className)}
      style={gap}
      {...props}
    />
  );
}

export default Separator;
