import * as React from 'react';

import { cx } from '@/lib/ui/props';
import { Breadcrumbs, type BreadcrumbItem } from './breadcrumbs';

export type PageHeaderAlign = 'start' | 'center';

export type PageHeaderProps = React.HTMLAttributes<HTMLDivElement> & {
  /** The page title, rendered as h1. */
  title: string;
  /** One line under the title. */
  description?: string;
  /** Passed straight to the Breadcrumbs component. */
  breadcrumbs?: BreadcrumbItem[];
  /** Buttons on the right. */
  actions?: React.ReactNode;
  /** Row under the title: tabs, filters, a search field. */
  children?: React.ReactNode;
  /** Alignment of the title block. */
  align?: PageHeaderAlign;
  /** Hairline under the header. */
  divider?: boolean;
  /** Pins the header under the navbar. */
  sticky?: boolean;
  /** Heading level for the title — use 2 when the page already has an h1. */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
};

export function PageHeader({
  title,
  description,
  breadcrumbs,
  actions,
  align = 'start',
  divider = false,
  sticky = false,
  headingLevel = 1,
  className = '',
  children,
  ...props
}: PageHeaderProps) {
  return (
    <div
      className={cx(
        'flex flex-col gap-4 pb-6',
        divider && 'border-b border-[var(--border)]',
        sticky && 'sticky top-[var(--nav-h,64px)] z-30 bg-[var(--background)] backdrop-blur',
        align === 'center' && 'items-center text-center',
        className,
      )}
      {...props}
    >
      {breadcrumbs?.length ? (
        <div className={cx(align === 'center' && 'flex justify-center')}>
          <Breadcrumbs items={breadcrumbs} />
        </div>
      ) : null}

      <div
        className={cx(
          'flex w-full flex-wrap items-start gap-4',
          align === 'center' ? 'justify-center' : 'justify-between',
        )}
      >
        <div className="min-w-0 space-y-1.5">
          {React.createElement(
            `h${headingLevel}`,
            {
              className:
                'text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl',
            },
            title,
          )}
          {description ? (
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--muted)]">{description}</p>
          ) : null}
        </div>
        {actions ? (
          <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
        ) : null}
      </div>

      {children}
    </div>
  );
}

export default PageHeader;
