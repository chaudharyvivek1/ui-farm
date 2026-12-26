import * as React from 'react';

import { cx, vars } from '@/lib/ui/props';

export type HeroAlign = 'left' | 'center';
export type HeroMediaPosition = 'right' | 'bottom' | 'none';
export type HeroTone = 'background' | 'surface' | 'gradient';
export type HeroSize = 'sm' | 'md' | 'lg';

export type HeroProps = React.HTMLAttributes<HTMLElement> & {
  /** Small label above the headline. */
  eyebrow?: string;
  /** The headline. Rendered as the page's only h1. */
  title: string;
  /** Subline under the headline, two lines maximum. */
  description?: string;
  /** Main call to action, usually a Button. */
  primaryAction?: React.ReactNode;
  /** Quiet second action. */
  secondaryAction?: React.ReactNode;
  /** Screenshot, video or illustration. */
  media?: React.ReactNode;
  /** Logos, avatars or a rating line. */
  proof?: React.ReactNode;
  /** Text alignment. */
  align?: HeroAlign;
  /** Where the media sits. 'none' hides the slot even when media is passed. */
  mediaPosition?: HeroMediaPosition;
  /** Background treatment. */
  tone?: HeroTone;
  /** Vertical padding and headline scale. */
  size?: HeroSize;
  /** Heading level for the title — use 2 when the hero sits under another h1. */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
};

const sizeMap: Record<HeroSize, { pad: string; title: string; gap: string }> = {
  sm: { pad: 'clamp(2.5rem, 6vw, 3.5rem)', title: 'clamp(1.75rem, 3.5vw, 2.25rem)', gap: '1.25rem' },
  md: { pad: 'clamp(3.5rem, 8vw, 5rem)', title: 'clamp(2.25rem, 5vw, 3rem)', gap: '1.25rem' },
  lg: { pad: 'clamp(5rem, 11vw, 8rem)', title: 'clamp(2.75rem, 7vw, 4rem)', gap: '1.5rem' },
};

/* Static class strings, one per tone — never assembled from a prop value. */
const toneClass: Record<HeroTone, string> = {
  background: 'bg-[var(--background)]',
  surface: 'bg-[var(--surface)]',
  gradient:
    'bg-[radial-gradient(60%_60%_at_50%_0%,color-mix(in_oklab,var(--primary)_14%,transparent),transparent)]',
};

export function Hero({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  media,
  proof,
  align = 'left',
  mediaPosition = 'right',
  tone = 'background',
  size = 'md',
  headingLevel = 1,
  className = '',
  style,
  ...props
}: HeroProps) {
  const s = sizeMap[size];
  const centered = align === 'center';
  const showMedia = Boolean(media) && mediaPosition !== 'none';
  const split = showMedia && mediaPosition === 'right';

  return (
    <section
      className={cx('relative w-full overflow-hidden py-[var(--hero-pad)]', toneClass[tone], className)}
      style={vars({
        '--hero-pad': s.pad,
        '--hero-title': s.title,
        '--hero-gap': s.gap,
        ...(style as Record<string, string>),
      })}
      {...props}
    >
      <div
        className={cx(
          'mx-auto grid w-full max-w-6xl items-center gap-10 px-6',
          split ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1',
          centered && 'text-center',
        )}
      >
        <div className={cx('min-w-0 space-y-[var(--hero-gap)]', centered && 'mx-auto max-w-2xl')}>
          {eyebrow ? (
            <p className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--muted)]">
              {eyebrow}
            </p>
          ) : null}

          {React.createElement(
            `h${headingLevel}`,
            {
              className:
                'text-[length:var(--hero-title)] font-bold leading-[1.05] tracking-tight text-balance text-[var(--foreground)]',
            },
            title,
          )}

          {description ? (
            <p
              className={cx(
                'max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg',
                centered && 'mx-auto',
              )}
            >
              {description}
            </p>
          ) : null}

          {primaryAction || secondaryAction ? (
            <div
              className={cx(
                'flex flex-wrap items-center gap-3 pt-1',
                centered && 'justify-center',
              )}
            >
              {primaryAction}
              {secondaryAction}
            </div>
          ) : null}

          {proof ? <div className="pt-4">{proof}</div> : null}
        </div>

        {showMedia ? (
          <div className={cx('relative min-w-0', !split && 'mt-2')}>{media}</div>
        ) : null}
      </div>
    </section>
  );
}

export default Hero;
