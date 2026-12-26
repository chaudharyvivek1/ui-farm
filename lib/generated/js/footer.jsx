/**
 * footer — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
import { cx, vars } from "@/lib/ui/props";
const gapMap = {
  sm: "gap-6",
  md: "gap-10",
  lg: "gap-16"
};
const colsMap = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
  5: "sm:grid-cols-5"
};
const linkClass = "rounded-sm text-sm transition-colors duration-150 motion-reduce:transition-none hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]";
function Footer({
  brand,
  columns = [],
  bottom,
  legal = [],
  children,
  columnCount = 4,
  gap = "lg",
  divider = true,
  tone = "surface",
  className = "",
  style,
  ...props
}) {
  const hasBottomBar = Boolean(bottom) || legal.length > 0;
  return <footer
    className={cx(
      "w-full border-t border-[var(--border)] px-6 py-12",
      "bg-[var(--ft-bg)] text-[var(--muted)]",
      className
    )}
    style={vars({ "--ft-bg": `var(--${tone})`, ...style })}
    {...props}
  >
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        {brand || columns.length > 0 ? <div className={cx("grid grid-cols-1", colsMap[columnCount], gapMap[gap])}>
            {brand ? <div className="max-w-xs space-y-3">{brand}</div> : null}
            {columns.map((column) => <div key={column.heading} className="min-w-0 space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground)]">
                  {column.heading}
                </h3>
                <ul className="space-y-2">
                  {column.links.map((link) => <li key={link.href}>
                      <a href={link.href} className={linkClass}>
                        {link.label}
                      </a>
                    </li>)}
                </ul>
              </div>)}
          </div> : null}

        {children}

        {hasBottomBar ? <div
    className={cx(
      "flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:justify-between",
      divider && "border-t border-[var(--border)]"
    )}
  >
            <p className="text-sm">{bottom}</p>
            {legal.length > 0 ? <ul className="flex flex-wrap gap-4">
                {legal.map((link) => <li key={link.href}>
                    <a href={link.href} className={linkClass}>
                      {link.label}
                    </a>
                  </li>)}
              </ul> : null}
          </div> : null}
      </div>
    </footer>;
}
var stdin_default = Footer;
export {
  Footer,
  stdin_default as default
};
