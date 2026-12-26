/**
 * pagination — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import {
  cx,
  vars,
  radiusOf,
  heightMap
} from "@/lib/ui/props";
function windowed(page, count, siblings) {
  const span = siblings * 2 + 5;
  if (count <= span) return Array.from({ length: count }, (_, i) => i + 1);
  const start = Math.max(page - siblings, 2);
  const end = Math.min(page + siblings, count - 1);
  const cells = [1];
  if (start > 2) cells.push("gap");
  for (let p = start; p <= end; p += 1) cells.push(p);
  if (end < count - 1) cells.push("gap");
  cells.push(count);
  return cells;
}
const buttonBase = "grid h-[var(--pg-h)] min-w-9 place-items-center border px-2 text-sm transition-colors duration-[var(--motion-fast)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:pointer-events-none disabled:opacity-40";
const variantClass = {
  outline: "border-[var(--border)] bg-transparent text-[var(--foreground)] hover:bg-[var(--surface-muted)]",
  ghost: "border-transparent bg-transparent text-[var(--foreground)] hover:bg-[var(--surface-muted)]",
  solid: "border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
};
function Pagination({
  page = 1,
  pageCount = 1,
  onPageChange,
  siblingCount = 1,
  size = "md",
  radius = "md",
  variant = "outline",
  showRange = true,
  totalItems,
  pageSize,
  pageSizeOptions,
  onPageSizeChange,
  disabled = false,
  className = "",
  style,
  ...props
}) {
  const pages = Math.max(1, Math.floor(pageCount));
  const current = Math.min(Math.max(1, page), pages);
  const cells = windowed(current, pages, Math.max(0, siblingCount));
  const go = (next) => {
    if (disabled || next < 1 || next > pages || next === current) return;
    onPageChange?.(next);
  };
  const showRangeLabel = showRange && typeof totalItems === "number" && typeof pageSize === "number" && pageSize > 0;
  const from = showRangeLabel ? (current - 1) * pageSize + 1 : 0;
  const to = showRangeLabel ? Math.min(current * pageSize, totalItems) : 0;
  return <nav
    aria-label="Pagination"
    className={cx("flex flex-wrap items-center gap-3", className)}
    style={vars({
      "--pg-h": heightMap[size],
      "--pg-radius": radiusOf(radius),
      ...style
    })}
    {...props}
  >
      {showRangeLabel ? <p className="text-sm text-[var(--muted)]">
          Showing {from}-{to} of {totalItems}
        </p> : null}

      {pageSizeOptions && pageSizeOptions.length > 0 ? <label className="flex items-center gap-2 text-sm text-[var(--muted)]">
          <span className="whitespace-nowrap">Rows per page</span>
          <select
    value={pageSize ?? pageSizeOptions[0]}
    disabled={disabled}
    onChange={(event) => onPageSizeChange?.(Number(event.target.value))}
    className="h-[var(--pg-h)] rounded-[var(--pg-radius)] border border-[var(--border-strong)] bg-[var(--surface)] px-2 text-sm text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
  >
            {pageSizeOptions.map((option) => <option key={option} value={option}>
                {option}
              </option>)}
          </select>
        </label> : null}

      <ul className="ms-auto flex flex-wrap items-center gap-1">
        <li>
          <button
    type="button"
    onClick={() => go(current - 1)}
    disabled={disabled || current === 1}
    aria-label="Previous page"
    className={cx(
      buttonBase,
      variantClass[variant],
      "rounded-[var(--pg-radius)] px-3"
    )}
  >
            <span className="hidden sm:inline">Previous</span>
            <span className="sm:hidden" aria-hidden="true">
              &larr;
            </span>
          </button>
        </li>

        {cells.map((cell, index) => {
    if (cell === "gap") {
      const before = cells.slice(0, index).reverse().find((entry) => typeof entry === "number");
      const backwards = before !== void 0 && before < current;
      const target = backwards ? current - 5 : current + 5;
      const clamped = Math.min(Math.max(target, 1), pages);
      return <li key={`gap-${index}`}>
                <button
        type="button"
        onClick={() => go(clamped)}
        disabled={disabled || clamped === current}
        aria-label={backwards ? "Jump back five pages" : "Jump forward five pages"}
        className={cx(
          buttonBase,
          "border-transparent bg-transparent text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]",
          "rounded-[var(--pg-radius)]"
        )}
      >
                  <span aria-hidden="true">&hellip;</span>
                </button>
              </li>;
    }
    const active = cell === current;
    return <li key={cell}>
              <button
      type="button"
      onClick={() => go(cell)}
      disabled={disabled}
      aria-current={active ? "page" : void 0}
      aria-label={`Page ${cell}`}
      className={cx(
        buttonBase,
        "rounded-[var(--pg-radius)]",
        active ? "border-[var(--primary)] bg-[var(--primary)] font-semibold text-[var(--primary-foreground)]" : variantClass[variant]
      )}
    >
                {cell}
              </button>
            </li>;
  })}

        <li>
          <button
    type="button"
    onClick={() => go(current + 1)}
    disabled={disabled || current === pages}
    aria-label="Next page"
    className={cx(
      buttonBase,
      variantClass[variant],
      "rounded-[var(--pg-radius)] px-3"
    )}
  >
            <span className="hidden sm:inline">Next</span>
            <span className="sm:hidden" aria-hidden="true">
              &rarr;
            </span>
          </button>
        </li>
      </ul>
    </nav>;
}
var stdin_default = Pagination;
export {
  Pagination,
  stdin_default as default
};
