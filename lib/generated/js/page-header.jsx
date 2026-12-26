/**
 * page-header — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
import * as React from "react";
import { cx } from "@/lib/ui/props";
import { Breadcrumbs } from "./breadcrumbs";
function PageHeader({
  title,
  description,
  breadcrumbs,
  actions,
  align = "start",
  divider = false,
  sticky = false,
  headingLevel = 1,
  className = "",
  children,
  ...props
}) {
  return <div
    className={cx(
      "flex flex-col gap-4 pb-6",
      divider && "border-b border-[var(--border)]",
      sticky && "sticky top-[var(--nav-h,64px)] z-30 bg-[var(--background)] backdrop-blur",
      align === "center" && "items-center text-center",
      className
    )}
    {...props}
  >
      {breadcrumbs?.length ? <div className={cx(align === "center" && "flex justify-center")}>
          <Breadcrumbs items={breadcrumbs} />
        </div> : null}

      <div
    className={cx(
      "flex w-full flex-wrap items-start gap-4",
      align === "center" ? "justify-center" : "justify-between"
    )}
  >
        <div className="min-w-0 space-y-1.5">
          {React.createElement(
    `h${headingLevel}`,
    {
      className: "text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl"
    },
    title
  )}
          {description ? <p className="max-w-2xl text-sm leading-relaxed text-[var(--muted)]">{description}</p> : null}
        </div>
        {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
      </div>

      {children}
    </div>;
}
var stdin_default = PageHeader;
export {
  PageHeader,
  stdin_default as default
};
