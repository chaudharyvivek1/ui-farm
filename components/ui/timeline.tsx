import * as React from 'react';

import { cx } from '@/lib/ui/props';

export type TimelineTone = 'default' | 'primary' | 'success' | 'warning' | 'danger';
export type TimelineSize = 'sm' | 'md';
export type TimelineLine = 'solid' | 'dashed' | 'none';
export type TimelineAlign = 'left' | 'right';

export type TimelineItem = {
  id: string;
  title: string;
  /** Human-readable time, e.g. "12 Dec 2026, 4:20 pm". */
  time?: string;
  /** Machine-readable time for the `dateTime` attribute, e.g. 2026-12-12T16:20. */
  dateTime?: string;
  description?: string;
  tone?: TimelineTone;
  /** An inline `<svg>` for the marker. Rendered aria-hidden. */
  icon?: React.ReactNode;
};

export interface TimelineProps extends React.HTMLAttributes<HTMLOListElement> {
  /** Events, newest first. */
  items?: TimelineItem[];
  /** Spacing and text size. */
  size?: TimelineSize;
  /** Connector style. */
  line?: TimelineLine;
  /** Which side the markers sit on. */
  align?: TimelineAlign;
}

const markerTone: Record<TimelineTone, string> = {
  default: 'border-[var(--border)] bg-[var(--surface-muted)] text-[var(--muted)]',
  primary: 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]',
  success: 'border-[var(--success)] bg-[var(--success)] text-[var(--primary-foreground)]',
  warning: 'border-[var(--warning)] bg-[var(--warning)] text-[var(--primary-foreground)]',
  danger: 'border-[var(--danger)] bg-[var(--danger)] text-[var(--primary-foreground)]',
};

export function Timeline({
  items = [],
  size = 'md',
  line = 'solid',
  align = 'left',
  className = '',
  ...props
}: TimelineProps) {
  return (
    <ol className={cx('relative', className)} {...props}>
      {items.length === 0 ? (
        <li className="text-sm text-[var(--muted)]">No activity to show yet.</li>
      ) : null}

      {items.map((item, index) => {
        const last = index === items.length - 1;
        const tone = item.tone ?? 'default';

        return (
          <li
            key={item.id}
            className={cx(
              'relative flex gap-3',
              size === 'sm' ? 'pb-4' : 'pb-6',
              align === 'right' && 'flex-row-reverse text-end',
            )}
          >
            <div className="flex flex-col items-center">
              <span
                aria-hidden="true"
                className={cx(
                  'mt-1 grid shrink-0 place-items-center rounded-full border-2 [&_svg]:size-4',
                  item.icon ? 'size-7' : 'size-2.5',
                  markerTone[tone],
                )}
              >
                {item.icon}
              </span>
              {!last && line !== 'none' ? (
                <span
                  aria-hidden="true"
                  className={cx(
                    'mt-1 w-px flex-1',
                    line === 'dashed'
                      ? 'border-s border-dashed border-[var(--border)]'
                      : 'bg-[var(--border)]',
                  )}
                />
              ) : null}
            </div>

            <div className={cx('min-w-0 flex-1', size === 'sm' ? 'space-y-0.5' : 'space-y-1')}>
              <div
                className={cx(
                  'flex flex-wrap items-baseline gap-x-2 gap-y-0.5',
                  align === 'right' && 'flex-row-reverse',
                )}
              >
                <p
                  className={cx(
                    'break-words font-medium text-[var(--foreground)]',
                    size === 'sm' ? 'text-xs' : 'text-sm',
                  )}
                >
                  {item.title}
                </p>
                {item.time ? (
                  item.dateTime ? (
                    <time
                      dateTime={item.dateTime}
                      className="shrink-0 text-xs text-[var(--muted)]"
                    >
                      {item.time}
                    </time>
                  ) : (
                    <span className="shrink-0 text-xs text-[var(--muted)]">{item.time}</span>
                  )
                ) : null}
              </div>
              {item.description ? (
                <p
                  className={cx(
                    'break-words leading-relaxed text-[var(--muted)]',
                    size === 'sm' ? 'text-xs' : 'text-sm',
                  )}
                >
                  {item.description}
                </p>
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default Timeline;
