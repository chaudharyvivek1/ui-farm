'use client';

import * as React from 'react';

import {
  cx,
  vars,
  radiusOf,
  padOf,
  heightMap,
  elevationOf,
  type Radius,
  type Padding,
  type Size,
} from '@/lib/ui/props';

export type SidebarBadgeTone = 'primary' | 'accent' | 'danger';

export type SidebarItem = {
  id: string;
  label: string;
  href?: string;
  icon?: React.ReactNode;
  badge?: string | number;
  badgeTone?: SidebarBadgeTone;
  active?: boolean;
  disabled?: boolean;
  children?: SidebarItem[];
};

export type SidebarGroup = {
  label?: string;
  items: SidebarItem[];
};

export type SidebarTone = 'surface' | 'surface-muted' | 'background';

export type SidebarElevation = 'none' | 'sm' | 'md' | 'lg';

export type SidebarProps = React.HTMLAttributes<HTMLElement> & {
  /** The navigation tree. */
  items?: SidebarItem[];
  /** Grouped navigation; wins over `items` when both are given. */
  groups?: SidebarGroup[];
  /** Rail width. A number is pixels. */
  width?: number | string;
  /** Item height and text size: 32, 40, 48 px. */
  size?: Size;
  /** Corner rounding of the rail: a token name or a number of pixels. */
  radius?: Radius | number;
  /** Rail background, from the token set. */
  tone?: SidebarTone;
  /** Shadow depth. */
  elevation?: SidebarElevation;
  /** Inner spacing of the rail: a token name or a number of pixels. */
  padding?: Padding | number;
  /** Shows the collapse control and allows the 64 px icon rail. */
  collapsible?: boolean;
  /** Controlled collapse state. */
  collapsed?: boolean;
  /** Collapse state on first render. */
  defaultCollapsed?: boolean;
  /** Called when the user collapses or expands. */
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Marks the item whose href matches as current. */
  activeHref?: string;
  /** Called with the clicked item, before routing. */
  onNavigate?: (item: SidebarItem) => void;
  /** Slot above the list: logo or workspace switcher. */
  header?: React.ReactNode;
  /** Slot below the list: user card, version. */
  footer?: React.ReactNode;
  /** Sticks to the top of the viewport while content scrolls. */
  sticky?: boolean;
};

const badgeToneClass: Record<SidebarBadgeTone, string> = {
  primary: 'bg-[var(--primary)]/15 text-[var(--foreground)]',
  accent: 'bg-[var(--accent)]/15 text-[var(--foreground)]',
  danger: 'bg-[var(--danger)]/15 text-[var(--foreground)]',
};

const badgeDotClass: Record<SidebarBadgeTone, string> = {
  primary: 'bg-[var(--primary)]',
  accent: 'bg-[var(--accent)]',
  danger: 'bg-[var(--danger)]',
};

const textSize: Record<Size, string> = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
};

export function Sidebar({
  items = [],
  groups = [],
  width = 280,
  size = 'md',
  radius = 'lg',
  tone = 'surface',
  elevation = 'sm',
  padding = 'sm',
  collapsible = false,
  collapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  activeHref,
  onNavigate,
  header,
  footer,
  sticky = true,
  className = '',
  style,
  ...props
}: SidebarProps) {
  const uid = React.useId();
  const [inner, setInner] = React.useState(defaultCollapsed);
  const [openId, setOpenId] = React.useState<string | null>(null);

  const isCollapsed = collapsed ?? inner;
  const sections: SidebarGroup[] = groups.length ? groups : items.length ? [{ items }] : [];

  function toggleCollapse() {
    const next = !isCollapsed;
    if (collapsed === undefined) setInner(next);
    onCollapsedChange?.(next);
  }

  function itemClasses(active: boolean, disabled: boolean) {
    return cx(
      'relative flex w-full items-center gap-2.5 rounded-[var(--radius-sm)] px-2.5 text-start',
      'h-[var(--sb-item-h)]',
      textSize[size],
      'text-[var(--muted-foreground)] transition-colors duration-150 motion-reduce:transition-none',
      'hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
      active && 'bg-[var(--primary)]/12 font-medium text-[var(--foreground)]',
      disabled && 'pointer-events-none opacity-40',
    );
  }

  function renderItem(item: SidebarItem): React.ReactNode {
    const active = item.active === true || (activeHref !== undefined && item.href === activeHref);
    const disabled = item.disabled === true;
    const children = item.children ?? [];
    const hasChildren = children.length > 0;
    const panelId = `${uid}-${item.id}-children`;
    const isOpen = openId === item.id;

    const badgeNode =
      item.badge !== undefined && !isCollapsed ? (
        <span
          className={cx(
            'rounded-full px-1.5 py-0.5 text-[11px] leading-none',
            badgeToneClass[item.badgeTone ?? 'primary'],
          )}
        >
          {item.badge}
        </span>
      ) : null;

    const chevron =
      hasChildren && !isCollapsed ? (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className={cx(
            'size-3.5 shrink-0 transition-transform duration-150 motion-reduce:transition-none',
            isOpen && 'rotate-90',
          )}
        >
          <path d="M9 6l6 6-6 6" />
        </svg>
      ) : null;

    const body = (
      <>
        <span
          className="grid size-5 shrink-0 place-items-center [&_svg]:size-4"
          aria-hidden="true"
        >
          {item.icon}
        </span>
        <span className={cx('truncate', isCollapsed && 'sr-only')}>{item.label}</span>
        {badgeNode || chevron ? (
          <span className="ms-auto flex shrink-0 items-center gap-1.5">
            {badgeNode}
            {chevron}
          </span>
        ) : null}
        {item.badge !== undefined && isCollapsed ? (
          <span
            aria-hidden="true"
            className={cx(
              'absolute end-1.5 top-1.5 size-1.5 rounded-full',
              badgeDotClass[item.badgeTone ?? 'primary'],
            )}
          />
        ) : null}
      </>
    );

    if (hasChildren) {
      return (
        <li key={item.id}>
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={panelId}
            aria-disabled={disabled || undefined}
            title={isCollapsed ? item.label : undefined}
            onClick={() => {
              if (disabled) return;
              setOpenId(isOpen ? null : item.id);
            }}
            className={itemClasses(active, disabled)}
          >
            {body}
          </button>
          {isOpen && !isCollapsed ? (
            <ul
              id={panelId}
              className="ms-5 mt-0.5 flex flex-col gap-0.5 border-s border-[var(--border)] ps-2"
            >
              {children.map((child) => renderItem(child))}
            </ul>
          ) : null}
        </li>
      );
    }

    return (
      <li key={item.id}>
        <a
          href={item.href ?? '#'}
          title={isCollapsed ? item.label : undefined}
          aria-current={active ? 'page' : undefined}
          aria-disabled={disabled || undefined}
          onClick={(event) => {
            if (disabled) {
              event.preventDefault();
              return;
            }
            onNavigate?.(item);
          }}
          className={itemClasses(active, disabled)}
        >
          {body}
        </a>
      </li>
    );
  }

  return (
    <aside
      aria-label="Sidebar"
      data-collapsed={isCollapsed || undefined}
      className={cx(
        'flex shrink-0 flex-col gap-1 overflow-y-auto border border-[var(--border)]',
        'rounded-[var(--sb-radius)] bg-[var(--sb-bg)] p-[var(--sb-pad)]',
        'shadow-[var(--sb-shadow)] transition-[width] duration-200 motion-reduce:transition-none',
        sticky && 'sticky top-0 max-h-dvh',
        className,
      )}
      style={vars({
        '--sb-width': isCollapsed
          ? '64px'
          : typeof width === 'number'
            ? `${width}px`
            : width,
        '--sb-radius': radiusOf(radius),
        '--sb-pad': padOf(padding),
        '--sb-item-h': heightMap[size],
        '--sb-bg': `var(--${tone})`,
        '--sb-shadow': elevationOf(elevation),
        width: 'var(--sb-width)',
        ...(style as Record<string, string>),
      })}
      {...props}
    >
      {header ? <div className="mb-2 shrink-0">{header}</div> : null}

      <nav className="flex min-h-0 flex-1 flex-col gap-2">
        {sections.length === 0 ? (
          <p className="px-2.5 py-2 text-xs text-[var(--muted)]">No navigation items</p>
        ) : null}
        {sections.map((section, index) => (
          <div key={section.label ?? `section-${index}`} className="flex flex-col gap-0.5">
            {section.label ? (
              <p
                className={cx(
                  'px-2.5 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]',
                  isCollapsed && 'sr-only',
                )}
              >
                {section.label}
              </p>
            ) : null}
            <ul className="flex flex-col gap-0.5">
              {section.items.map((item) => renderItem(item))}
            </ul>
          </div>
        ))}
      </nav>

      {collapsible ? (
        <button
          type="button"
          onClick={toggleCollapse}
          aria-expanded={!isCollapsed}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className={cx(
            'mt-auto grid h-8 w-full place-items-center rounded-[var(--radius-sm)]',
            'text-[var(--muted)] transition-colors duration-150 motion-reduce:transition-none',
            'hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
          )}
        >
          <svg
            viewBox="0 0 24 24"
            className="size-4"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d={isCollapsed ? 'M9 6l6 6-6 6' : 'M15 6l-6 6 6 6'} />
          </svg>
        </button>
      ) : null}

      {footer ? <div className="mt-2 shrink-0">{footer}</div> : null}
    </aside>
  );
}

export default Sidebar;
