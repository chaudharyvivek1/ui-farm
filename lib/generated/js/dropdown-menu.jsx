/**
 * dropdown-menu — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
import { cx } from "@/lib/ui/props";
const sizes = {
  sm: "gap-2 px-2.5 py-1.5 text-xs",
  md: "gap-2.5 px-3 py-2 text-sm",
  lg: "gap-3 px-3.5 py-2.5 text-base"
};
const tick = <svg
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
  </svg>;
function ItemRow({ item, depth, maxDepth, itemClass, onClose }) {
  const [open, setOpen] = React.useState(false);
  const children = item.items ?? [];
  const canNest = children.length > 0 && depth < maxDepth;
  const content = <>
      {item.icon ? <span className="flex shrink-0">{item.icon}</span> : null}
      <span className="flex-1 truncate">{item.label}</span>
      {item.shortcut ? <span className="font-mono text-[11px] text-[var(--muted)]">{item.shortcut}</span> : null}
    </>;
  const checkSlot = item.checked === void 0 ? null : <span className="flex size-4 shrink-0 items-center justify-center text-[var(--primary)]">
        {item.checked ? tick : null}
      </span>;
  if (canNest) {
    return <div className="relative">
        <button
      type="button"
      role="menuitem"
      aria-haspopup="menu"
      aria-expanded={open}
      disabled={item.disabled}
      aria-disabled={item.disabled || void 0}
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

        {open ? <div
      role="menu"
      className="absolute left-full top-0 z-40 ml-1 min-w-44 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-lg"
    >
            {children.map((child, index) => <React.Fragment key={`${child.label}-${index}`}>
                {child.separatorBefore ? <div className="my-1 h-px bg-[var(--border)]" role="separator" /> : null}
                <ItemRow
      item={child}
      depth={depth + 1}
      maxDepth={maxDepth}
      itemClass={itemClass}
      onClose={onClose}
    />
              </React.Fragment>)}
          </div> : null}
      </div>;
  }
  const role = item.checked === void 0 ? "menuitem" : "menuitemcheckbox";
  const ariaChecked = item.checked === void 0 ? void 0 : item.checked;
  const body = <>
      {checkSlot}
      {content}
    </>;
  if (item.href && !item.disabled) {
    return <a
      role={role}
      href={item.href}
      aria-checked={ariaChecked}
      className={itemClass(item)}
      onClick={onClose}
    >
        {body}
      </a>;
  }
  return <button
    type="button"
    role={role}
    aria-checked={ariaChecked}
    disabled={item.disabled}
    aria-disabled={item.disabled || void 0}
    className={itemClass(item)}
    onClick={() => {
      if (item.disabled) return;
      item.onClick?.();
      onClose();
    }}
  >
      {body}
    </button>;
}
function DropdownMenu({
  trigger,
  items = [],
  sections,
  align = "end",
  width = "w-52",
  size = "md",
  maxDepth = 2,
  className = ""
}) {
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef(null);
  const menuRef = React.useRef(null);
  const groups = sections ?? [{ items }];
  React.useEffect(() => {
    if (!open) return;
    function onPointerDown(event) {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    }
    function onKeyDown(event) {
      if (event.key === "Escape") {
        setOpen(false);
        rootRef.current?.querySelector('[aria-haspopup="menu"]')?.focus();
        return;
      }
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      event.preventDefault();
      const focusable = Array.from(
        menuRef.current?.querySelectorAll(
          '[role^="menuitem"]:not([aria-disabled="true"]):not([disabled])'
        ) ?? []
      );
      if (focusable.length === 0) return;
      const index = focusable.indexOf(document.activeElement);
      const next = event.key === "ArrowDown" ? focusable[index < 0 ? 0 : (index + 1) % focusable.length] : focusable[index < 0 ? focusable.length - 1 : (index - 1 + focusable.length) % focusable.length];
      next.focus();
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);
  React.useEffect(() => {
    if (!open) return;
    const first = menuRef.current?.querySelector('[role^="menuitem"]');
    first?.focus();
  }, [open]);
  const triggerNode = React.cloneElement(trigger, {
    onClick: (event) => {
      trigger.props.onClick?.(event);
      setOpen((state) => !state);
    },
    "aria-haspopup": "menu",
    "aria-expanded": open
  });
  const itemClass = (item) => cx(
    "flex w-full items-center rounded-lg text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--ring)]",
    sizes[size],
    item.disabled ? "cursor-not-allowed text-[var(--muted)]/50" : item.danger ? "text-[var(--danger)] hover:bg-[var(--danger)]/10" : "text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
  );
  const close = () => setOpen(false);
  return <div ref={rootRef} className={cx("relative inline-flex", className)}>
      {triggerNode}

      {open ? <div
    ref={menuRef}
    role="menu"
    className={cx(
      "absolute top-full z-40 mt-2 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-lg",
      width,
      align === "end" ? "right-0" : "left-0"
    )}
  >
          {groups.map((group, groupIndex) => <div key={group.heading ?? groupIndex}>
              {group.heading ? <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                  {group.heading}
                </p> : null}

              {group.items.map((item, index) => <React.Fragment key={`${group.heading ?? groupIndex}-${item.label}-${index}`}>
                  {item.separatorBefore ? <div className="my-1 h-px bg-[var(--border)]" role="separator" /> : null}

                  <ItemRow
    item={item}
    depth={1}
    maxDepth={maxDepth}
    itemClass={itemClass}
    onClose={close}
  />
                </React.Fragment>)}
            </div>)}
        </div> : null}
    </div>;
}
var stdin_default = DropdownMenu;
export {
  DropdownMenu,
  stdin_default as default
};
