'use client';

import * as React from 'react';

import { cx, vars, type Size } from '@/lib/ui/props';

export type DropdownItem = {
  label: string;
  onClick?: () => void;
  href?: string;
  icon?: React.ReactNode;
  /** Red text, for delete and other irreversible actions. */
  danger?: boolean;
  disabled?: boolean;
  /** Renders a divider above this item. */
  separatorBefore?: boolean;
  /** Shortcut hint on the right, e.g. "⌘K". */
  shortcut?: string;
  /** Renders the item as a checkbox: a tick and aria-checked follow this. */
  checked?: boolean;
  /** Nested items, shown as a submenu while the depth limit allows it. */
  items?: DropdownItem[];
};

export type DropdownSection = {
  heading?: string;
  items: DropdownItem[];
};

/* Item height and text size. */
const sizes: Record<Size, string> = {
  sm: 'gap-2 px-2.5 py-1.5 text-xs',
  md: 'gap-2.5 px-3 py-2 text-sm',
  lg: 'gap-3 px-3.5 py-2.5 text-base',
};

export interface DropdownMenuProps {
  /** The element that opens the menu. Receives the click handler and ARIA. */
  trigger: React.ReactElement<{
    onClick?: React.MouseEventHandler;
    'aria-haspopup'?: string;
    'aria-expanded'?: boolean;
  }>;
  /** A flat list, or grouped sections with headings. */
  items?: DropdownItem[];
  sections?: DropdownSection[];
  align?: 'start' | 'end';
  /** Menu width, e.g. "w-56". */
  width?: string;
  /** Item height and text size. */
  size?: Size;
  /** How many levels of menu may render. 1 flattens submenus, 2 allows one. */
  maxDepth?: number;
  className?: string;
}

type RowProps = {
  item: DropdownItem;
  depth: number;
  maxDepth: number;
  itemClass: (item: DropdownItem) => string;
  onClose: () => void;
};

const tick = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.4}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-3.5"
    aria-hidden="true"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

function ItemRow({ item, depth, maxDepth, itemClass, onClose }: RowProps) {
  const [open, setOpen] = React.useState(false);
  const children = item.items ?? [];
  const canNest = children.length > 0 && depth < maxDepth;

  const content = (
    <>
      {item.icon ? <span className="flex shrink-0">{item.icon}</span> : null}
      <span className="flex-1 truncate">{item.label}</span>
      {item.shortcut ? (
        <span className="font-mono text-[11px] text-[var(--muted)]">{item.shortcut}</span>
      ) : null}
    </>
  );

  const checkSlot =
    item.checked === undefined ? null : (
      <span className="flex size-4 shrink-0 items-center justify-center text-[var(--primary)]">
        {item.checked ? tick : null}
      </span>
    );

  if (canNest) {
    return (
      <div className="relative">
        <button
          type="button"
          role="menuitem"
          aria-haspopup="menu"
          aria-expanded={open}
          disabled={item.disabled}
          aria-disabled={item.disabled || undefined}
          className={itemClass(item)}
          onClick={() => setOpen((state) => !state)}
        >
          {content}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-3.5 shrink-0 text-[var(--muted)]"
            aria-hidden="true"
          >
            <path d="m9 6 6 6-6 6" />
          </svg>
        </button>

        {open ? (
          <div
            role="menu"
            className="absolute left-full top-0 z-40 ml-1 min-w-44 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-lg"
          >
            {children.map((child, index) => (
              <React.Fragment key={`${child.label}-${index}`}>
                {child.separatorBefore ? (
                  <div className="my-1 h-px bg-[var(--border)]" role="separator" />
                ) : null}
                <ItemRow
                  item={child}
                  depth={depth + 1}
                  maxDepth={maxDepth}
                  itemClass={itemClass}
                  onClose={onClose}
                />
              </React.Fragment>
            ))}
          </div>
        ) : null}
      </div>
    );
  }

  const role = item.checked === undefined ? 'menuitem' : 'menuitemcheckbox';
  const ariaChecked = item.checked === undefined ? undefined : item.checked;
  const body = (
    <>
      {checkSlot}
      {content}
    </>
  );

  if (item.href && !item.disabled) {
    return (
      <a
        role={role}
        href={item.href}
        aria-checked={ariaChecked}
        className={itemClass(item)}
        onClick={onClose}
      >
        {body}
      </a>
    );
  }

  return (
    <button
      type="button"
      role={role}
      aria-checked={ariaChecked}
      disabled={item.disabled}
      aria-disabled={item.disabled || undefined}
      className={itemClass(item)}
      onClick={() => {
        if (item.disabled) return;
        item.onClick?.();
        onClose();
      }}
    >
      {body}
    </button>
  );
}

/**
 * Action menu with keyboard support: Escape closes, arrow keys move between
 * items, and a click outside closes it. Items can be links, plain actions,
 * destructive actions, checkbox items or submenu parents.
 */
export function DropdownMenu({
  trigger,
  items = [],
  sections,
  align = 'end',
  width = 'w-52',
  size = 'md',
  maxDepth = 2,
  className = '',
}: DropdownMenuProps) {
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const menuRef = React.useRef<HTMLDivElement>(null);

  const groups: DropdownSection[] = sections ?? [{ items }];

  React.useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        // Give focus back to the trigger instead of dropping it on <body>.
        rootRef.current?.querySelector<HTMLElement>('[aria-haspopup="menu"]')?.focus();
        return;
      }
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      event.preventDefault();
      const focusable = Array.from(
        menuRef.current?.querySelectorAll<HTMLElement>(
          '[role^="menuitem"]:not([aria-disabled="true"]):not([disabled])',
        ) ?? [],
      );
      if (focusable.length === 0) return;

      // Focus can still be on the trigger (a mouse click opens the menu), where
      // indexOf returns -1: ArrowDown then starts at the top and ArrowUp at the
      // bottom. Treating -1 as 0 made ArrowUp skip the last item.
      const index = focusable.indexOf(document.activeElement as HTMLElement);
      const next =
        event.key === 'ArrowDown'
          ? focusable[index < 0 ? 0 : (index + 1) % focusable.length]
          : focusable[index < 0 ? focusable.length - 1 : (index - 1 + focusable.length) % focusable.length];
      next.focus();
    }

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    const first = menuRef.current?.querySelector<HTMLElement>('[role^="menuitem"]');
    first?.focus();
  }, [open]);

  const triggerNode = React.cloneElement(trigger, {
    onClick: (event: React.MouseEvent) => {
      trigger.props.onClick?.(event);
      setOpen((state) => !state);
    },
    'aria-haspopup': 'menu',
    'aria-expanded': open,
  });

  const itemClass = (item: DropdownItem) =>
    cx(
      'flex w-full items-center rounded-lg text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--ring)]',
      sizes[size],
      item.disabled
        ? 'cursor-not-allowed text-[var(--muted)]/50'
        : item.danger
          ? 'text-[var(--danger)] hover:bg-[var(--danger)]/10'
          : 'text-[var(--foreground)] hover:bg-[var(--surface-muted)]',
    );

  const close = () => setOpen(false);

  return (
    <div ref={rootRef} className={cx('relative inline-flex', className)}>
      {triggerNode}

      {open ? (
        <div
          ref={menuRef}
          role="menu"
          className={cx(
            'absolute top-full z-40 mt-2 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-lg',
            width,
            align === 'end' ? 'right-0' : 'left-0',
          )}
        >
          {groups.map((group, groupIndex) => (
            <div key={group.heading ?? groupIndex}>
              {group.heading ? (
                <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                  {group.heading}
                </p>
              ) : null}

              {group.items.map((item, index) => (
                <React.Fragment key={`${group.heading ?? groupIndex}-${item.label}-${index}`}>
                  {item.separatorBefore ? (
                    <div className="my-1 h-px bg-[var(--border)]" role="separator" />
                  ) : null}

                  <ItemRow
                    item={item}
                    depth={1}
                    maxDepth={maxDepth}
                    itemClass={itemClass}
                    onClose={close}
                  />
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default DropdownMenu;
