'use client';

import * as React from 'react';

import { cx, vars, radiusOf, elevationOf, type Radius } from '@/lib/ui/props';

export type NavLink = {
  label: string;
  href: string;
  active?: boolean;
  /** One level of sub-links, shown as a dropdown on desktop. */
  children?: { label: string; href: string }[];
};

export type NavbarTone = 'surface' | 'background' | 'transparent';

export type NavbarElevation = 'none' | 'sm' | 'md';

export type NavbarAlign = 'start' | 'center' | 'end';

export type NavbarProps = React.HTMLAttributes<HTMLElement> & {
  /** Logo or wordmark, left side. */
  brand?: React.ReactNode;
  /** Top-level links. */
  links?: NavLink[];
  /** Right-side nodes: buttons, avatar, theme toggle. */
  actions?: React.ReactNode;
  /** Bar height in pixels. */
  height?: number;
  /** Corner rounding: a token name. Useful for a floating bar. */
  radius?: Radius;
  /** Background source. */
  tone?: NavbarTone;
  /** Adds a backdrop blur and 80% opacity. */
  blur?: boolean;
  /** Bottom hairline. */
  bordered?: boolean;
  /** Sticks to the top while scrolling. */
  sticky?: boolean;
  /** Shadow depth. */
  elevation?: NavbarElevation;
  /** Where the links sit. */
  align?: NavbarAlign;
  /** Marks the matching link as current. */
  activeHref?: string;
  /** Below this width the links collapse into the menu. */
  mobileBreakpoint?: number;
  /** Called on any link activation. */
  onNavigate?: (link: NavLink) => void;
};

const alignClass: Record<NavbarAlign, string> = {
  start: 'me-auto',
  center: 'mx-auto',
  end: 'ms-auto',
};

const linkBase =
  'rounded-[var(--radius-sm)] px-3 py-2 text-sm transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]';

const linkTone =
  'text-[var(--muted-foreground)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]';

const subLink =
  'block rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--muted-foreground)] transition-colors duration-150 motion-reduce:transition-none hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]';

export function Navbar({
  brand,
  links = [],
  actions,
  height = 64,
  radius = 'none',
  tone = 'surface',
  blur = false,
  bordered = true,
  sticky = true,
  elevation = 'none',
  align = 'start',
  activeHref,
  mobileBreakpoint = 768,
  onNavigate,
  className = '',
  style,
  ...props
}: NavbarProps) {
  const menuId = React.useId();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [compact, setCompact] = React.useState(false);

  React.useEffect(() => {
    const query = window.matchMedia(`(max-width: ${Math.max(1, mobileBreakpoint - 1)}px)`);
    const sync = () => setCompact(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, [mobileBreakpoint]);

  React.useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const background =
    tone === 'transparent'
      ? 'transparent'
      : blur
        ? `color-mix(in srgb, var(--${tone}) 80%, transparent)`
        : `var(--${tone})`;

  const isActive = (link: NavLink) =>
    link.active === true || (activeHref !== undefined && link.href === activeHref);

  return (
    <header
      className={cx(
        'z-40 flex w-full items-center gap-3 px-4 sm:px-6',
        'h-[var(--nav-h)] rounded-[var(--nav-radius)] bg-[var(--nav-bg)]',
        'shadow-[var(--nav-shadow)] transition-shadow duration-200 motion-reduce:transition-none',
        bordered && 'border-b border-[var(--border)]',
        blur && 'backdrop-blur-md',
        sticky ? 'sticky top-0' : 'relative',
        className,
      )}
      style={vars({
        '--nav-h': `${height}px`,
        '--nav-radius': radiusOf(radius),
        '--nav-bg': background,
        '--nav-shadow': elevationOf(elevation),
        ...(style as Record<string, string>),
      })}
      {...props}
    >
      {brand ? <div className="flex shrink-0 items-center gap-2">{brand}</div> : null}

      {!compact && links.length > 0 ? (
        <nav aria-label="Main" className={cx('flex items-center gap-1', alignClass[align])}>
          {links.map((link) => {
            const active = isActive(link);
            const triggerClass = cx(linkBase, linkTone, active && 'font-medium text-[var(--foreground)]');

            if (link.children?.length) {
              return (
                <div key={link.href} className="group relative">
                  <a
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    aria-haspopup="true"
                    onClick={() => onNavigate?.(link)}
                    className={cx(triggerClass, 'inline-flex items-center gap-1')}
                  >
                    {link.label}
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      className="size-3.5"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </a>
                  <div
                    className={cx(
                      'invisible absolute start-0 top-full z-50 min-w-48 rounded-[var(--radius-md)] border border-[var(--border)]',
                      'bg-[var(--surface)] p-1 opacity-0 shadow-[var(--shadow-md)]',
                      'transition-opacity duration-150 motion-reduce:transition-none',
                      'group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100',
                    )}
                  >
                    {link.children.map((child) => (
                      <a
                        key={child.href}
                        href={child.href}
                        onClick={() => onNavigate?.({ label: child.label, href: child.href })}
                        className={subLink}
                      >
                        {child.label}
                      </a>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                onClick={() => onNavigate?.(link)}
                className={triggerClass}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      ) : null}

      <div
        className={cx(
          'flex shrink-0 items-center gap-2',
          (compact || links.length === 0) && 'ms-auto',
        )}
      >
        {actions}
        {compact && links.length > 0 ? (
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((open) => !open)}
            className={cx(
              'grid size-10 place-items-center rounded-[var(--radius-sm)] text-[var(--foreground)]',
              'transition-colors duration-150 motion-reduce:transition-none hover:bg-[var(--surface-muted)]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
            )}
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d={menuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
            </svg>
          </button>
        ) : null}
      </div>

      {compact && menuOpen && links.length > 0 ? (
        <div
          id={menuId}
          className={cx(
            'absolute inset-x-0 top-full z-40 max-h-[70dvh] overflow-y-auto',
            'border-b border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow-md)]',
          )}
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {links.map((link) => (
              <React.Fragment key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive(link) ? 'page' : undefined}
                  onClick={() => {
                    onNavigate?.(link);
                    setMenuOpen(false);
                  }}
                  className={cx(
                    'rounded-[var(--radius-sm)] px-3 py-3 text-base text-[var(--foreground)]',
                    'transition-colors duration-150 motion-reduce:transition-none hover:bg-[var(--surface-muted)]',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
                    isActive(link) && 'font-medium',
                  )}
                >
                  {link.label}
                </a>
                {link.children?.length ? (
                  <div className="ms-3 flex flex-col gap-1 border-s border-[var(--border)] ps-3">
                    {link.children.map((child) => (
                      <a
                        key={child.href}
                        href={child.href}
                        onClick={() => {
                          onNavigate?.({ label: child.label, href: child.href });
                          setMenuOpen(false);
                        }}
                        className={cx(subLink, 'py-2')}
                      >
                        {child.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </React.Fragment>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export default Navbar;
