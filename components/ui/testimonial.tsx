import * as React from 'react';

import { cx } from '@/lib/ui/props';

export type TestimonialVariant = 'card' | 'quote' | 'compact';

export type TestimonialProps = React.HTMLAttributes<HTMLElement> & {
  /** The quote text. */
  quote: string;
  /** Person's name. */
  author: string;
  /** Job title. */
  role?: string;
  /** Company name. */
  company?: string;
  /** Avatar image URL. Initials are shown when it is missing. */
  avatar?: string;
  /** 0 to 5; renders a star row. */
  rating?: number;
  /** Company logo slot. */
  logo?: React.ReactNode;
  /** Link to the full case study. */
  href?: string;
  /** Layout. */
  variant?: TestimonialVariant;
};

function initials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

function Stars({ rating }: { rating: number }) {
  const value = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <span
      role="img"
      aria-label={`Rated ${value} out of 5`}
      className="inline-flex items-center gap-0.5"
    >
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          aria-hidden="true"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinejoin="round"
          className={cx(
            'size-4',
            i < value ? 'fill-[var(--warning)] text-[var(--warning)]' : 'fill-none text-[var(--border-strong)]',
          )}
        >
          <path d="m12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.8 6.2 20.8l1.1-6.4L2.6 9.8l6.5-.9L12 3Z" />
        </svg>
      ))}
    </span>
  );
}

function QuoteMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="currentColor"
      className={cx('size-5 text-[var(--primary)]', className)}
    >
      <path d="M9.5 5C6.5 6.6 5 9.3 5 13v6h6v-6H8c0-2.2.8-3.9 2.4-5L9.5 5Zm9 0C15.5 6.6 14 9.3 14 13v6h6v-6h-3c0-2.2.8-3.9 2.4-5L18.5 5Z" />
    </svg>
  );
}

function Avatar({
  src,
  name,
  size,
}: {
  src?: string;
  name: string;
  size: 'sm' | 'md' | 'lg';
}) {
  const box =
    size === 'sm' ? 'size-8 text-xs' : size === 'md' ? 'size-10 text-sm' : 'size-12 text-base';

  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className={cx(
          'shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] object-cover',
          box,
        )}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cx(
        'inline-flex shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--primary)]/15 font-semibold text-[var(--primary)]',
        box,
      )}
    >
      {initials(name)}
    </span>
  );
}

export function Testimonial({
  quote,
  author,
  role,
  company,
  avatar,
  rating,
  logo,
  href,
  variant = 'card',
  className = '',
  ...props
}: TestimonialProps) {
  const byline = [role, company].filter(Boolean).join(', ');
  const quoteBody = href ? (
    <a
      href={href}
      className="rounded-[var(--radius-sm)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
    >
      {quote}
    </a>
  ) : (
    quote
  );

  if (variant === 'compact') {
    return (
      <figure className={cx('flex min-w-0 items-center gap-3', className)} {...props}>
        <Avatar src={avatar} name={author} size="sm" />
        <div className="min-w-0 flex-1">
          <blockquote className="line-clamp-1 text-sm leading-snug text-[var(--foreground)]">
            {quoteBody}
          </blockquote>
          <figcaption className="truncate text-xs text-[var(--muted)]">
            {author}
            {byline ? ` — ${byline}` : ''}
          </figcaption>
        </div>
        {logo ? <span className="shrink-0 [&_svg]:h-5">{logo}</span> : null}
      </figure>
    );
  }

  if (variant === 'quote') {
    return (
      <figure
        className={cx('mx-auto flex max-w-2xl flex-col items-center gap-4 text-center', className)}
        {...props}
      >
        {rating ? <Stars rating={rating} /> : <QuoteMark className="size-8" />}
        <blockquote className="text-xl font-medium leading-snug text-balance text-[var(--foreground)] sm:text-2xl">
          {quoteBody}
        </blockquote>
        <figcaption className="flex flex-wrap items-center justify-center gap-3">
          <Avatar src={avatar} name={author} size="md" />
          <span className="min-w-0 text-start">
            <span className="block text-sm font-semibold text-[var(--foreground)]">{author}</span>
            {byline ? (
              <span className="block text-xs text-[var(--muted)]">{byline}</span>
            ) : null}
          </span>
          {logo ? <span className="ms-2 shrink-0 [&_svg]:h-6">{logo}</span> : null}
        </figcaption>
      </figure>
    );
  }

  return (
    <figure
      className={cx(
        'relative flex min-w-0 flex-col gap-4 rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-sm)]',
        className,
      )}
      {...props}
    >
      {rating ? <Stars rating={rating} /> : <QuoteMark />}

      <blockquote className="text-sm leading-relaxed text-[var(--foreground)] sm:text-base">
        {quoteBody}
      </blockquote>

      <figcaption className="mt-auto flex items-center gap-3">
        <Avatar src={avatar} name={author} size="md" />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[var(--foreground)]">{author}</p>
          {byline ? <p className="truncate text-xs text-[var(--muted)]">{byline}</p> : null}
        </div>
        {logo ? <span className="ms-auto shrink-0 [&_svg]:h-6">{logo}</span> : null}
      </figcaption>
    </figure>
  );
}

export default Testimonial;
