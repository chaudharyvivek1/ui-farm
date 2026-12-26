/**
 * empty-state — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
import { cx, vars, radiusOf } from "@/lib/ui/props";
const sizeMap = {
  sm: "gap-2 py-8",
  md: "gap-3 py-14",
  lg: "gap-4 py-20"
};
const iconSize = {
  sm: "size-8",
  md: "size-12",
  lg: "size-16"
};
function EmptyState({
  icon,
  title = "Nothing here yet",
  description,
  action,
  secondaryAction,
  tone = "neutral",
  size = "md",
  bordered = true,
  radius = "lg",
  className = "",
  style,
  ...props
}) {
  return <div
    className={cx(
      "flex flex-col items-center justify-center px-6 text-center",
      sizeMap[size],
      bordered && "rounded-[var(--es-radius)] border border-dashed border-[var(--border)]",
      className
    )}
    style={vars({
      "--es-radius": radiusOf(radius),
      ...style
    })}
    {...props}
  >
      {icon ? <span
    aria-hidden="true"
    className={cx(
      "grid shrink-0 place-items-center [&_svg]:size-full",
      iconSize[size],
      tone === "danger" ? "text-[var(--danger)]" : "text-[var(--muted)]"
    )}
  >
          {icon}
        </span> : null}
      <div className="max-w-sm space-y-1">
        <p className="break-words text-base font-semibold text-[var(--foreground)]">{title}</p>
        {description ? <p className="break-words text-sm leading-relaxed text-[var(--muted)]">
            {description}
          </p> : null}
      </div>
      {action || secondaryAction ? <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
          {action}
          {secondaryAction}
        </div> : null}
    </div>;
}
var stdin_default = EmptyState;
export {
  EmptyState,
  stdin_default as default
};
