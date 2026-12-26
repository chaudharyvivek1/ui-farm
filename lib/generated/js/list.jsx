/**
 * list — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import {
  cx,
  vars,
  radiusOf,
  gapOf
} from "@/lib/ui/props";
import { Skeleton } from "@/components/ui/skeleton";
function List({
  items = [],
  variant = "plain",
  dividers = true,
  selectable = false,
  selectedId,
  onSelect,
  renderItem,
  header,
  empty,
  loading = false,
  radius = "lg",
  gap = "sm",
  className = "",
  style,
  ...props
}) {
  const cards = variant === "cards";
  const rowClass = (item) => cx(
    "flex w-full items-center gap-[var(--ls-gap)] text-left transition-colors duration-150",
    variant === "dense" ? "px-3 py-2" : "px-4 py-3",
    cards && "rounded-[var(--ls-radius)] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-sm)]",
    cards && "hover:border-[var(--primary)]/40",
    !cards && "hover:bg-[var(--surface-muted)]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]",
    selectedId === item.id && "bg-[var(--primary)]/10",
    item.disabled && "pointer-events-none opacity-50"
  );
  const rowBody = (item) => <>
      {item.leading ? <span className="shrink-0">{item.leading}</span> : null}
      <span className="min-w-0 flex-1 space-y-0.5">
        <span className="block truncate text-sm font-medium text-[var(--foreground)]">
          {item.title}
        </span>
        {item.subtitle ? <span className="block truncate text-xs text-[var(--muted)]">
            {item.subtitle}
          </span> : null}
      </span>
      {item.trailing ? <span className="shrink-0 text-xs text-[var(--muted)]">{item.trailing}</span> : null}
    </>;
  const listClass = cx(
    "w-full",
    cards ? "space-y-[var(--ls-gap)]" : dividers ? "divide-y divide-[var(--border)]" : ""
  );
  const skeleton = <ul className={listClass} aria-hidden="true">
      {Array.from({ length: 3 }).map((_, index) => <li
    key={index}
    className={cx(
      "flex items-center gap-[var(--ls-gap)]",
      variant === "dense" ? "px-3 py-2" : "px-4 py-3",
      cards && "rounded-[var(--ls-radius)] border border-[var(--border)] bg-[var(--surface)]"
    )}
  >
          <Skeleton variant="block" className="size-8 rounded-full" />
          <span className="flex-1 space-y-1.5">
            <Skeleton variant="text" className="w-1/3" />
            <Skeleton variant="text" className="w-1/2" />
          </span>
        </li>)}
    </ul>;
  const emptyState = <div className="grid place-items-center gap-1 rounded-[var(--ls-radius)] border border-dashed border-[var(--border)] px-4 py-10 text-center">
      <p className="text-sm font-medium text-[var(--foreground)]">Nothing to show</p>
      <p className="text-xs text-[var(--muted)]">Items will appear here.</p>
    </div>;
  return <div
    className={cx("w-full", className)}
    style={vars({
      "--ls-radius": radiusOf(radius),
      "--ls-gap": gapOf(gap),
      ...style
    })}
    aria-busy={loading || void 0}
    {...props}
  >
      {header ? <div className="mb-2 flex items-center justify-between gap-3">{header}</div> : null}

      {loading ? skeleton : items.length === 0 ? empty ?? emptyState : <ul className={listClass}>
          {items.map((item) => <li key={item.id}>
              {selectable ? <button
    type="button"
    className={rowClass(item)}
    aria-current={selectedId === item.id ? "true" : void 0}
    disabled={item.disabled}
    onClick={() => onSelect?.(item)}
  >
                  {renderItem ? renderItem(item) : rowBody(item)}
                </button> : item.href ? <a
    href={item.href}
    className={rowClass(item)}
    aria-current={selectedId === item.id ? "true" : void 0}
    aria-disabled={item.disabled || void 0}
    tabIndex={item.disabled ? -1 : void 0}
    onClick={(event) => {
      if (item.disabled) event.preventDefault();
    }}
  >
                  {renderItem ? renderItem(item) : rowBody(item)}
                </a> : <div className={rowClass(item)} aria-disabled={item.disabled || void 0}>
                  {renderItem ? renderItem(item) : rowBody(item)}
                </div>}
            </li>)}
        </ul>}
    </div>;
}
var stdin_default = List;
export {
  List,
  stdin_default as default
};
