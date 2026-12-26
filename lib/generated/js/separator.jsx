/**
 * separator — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
import { cx, vars, gapOf } from "@/lib/ui/props";
const line = "h-px flex-1 bg-[var(--border)]";
function Separator({
  orientation = "horizontal",
  label,
  spacing = "none",
  labelAlign = "center",
  className = "",
  style,
  ...props
}) {
  const gap = vars({
    "--sep-gap": gapOf(spacing),
    ...style
  });
  if (orientation === "vertical") {
    return <div
      role="separator"
      aria-orientation="vertical"
      className={cx("h-full w-px shrink-0 bg-[var(--border)] mx-[var(--sep-gap)]", className)}
      style={gap}
      {...props}
    />;
  }
  if (label) {
    return <div
      role="separator"
      className={cx(
        "flex items-center gap-3 my-[var(--sep-gap)] text-xs uppercase tracking-wider text-[var(--muted)]",
        className
      )}
      style={gap}
      {...props}
    >
        {labelAlign !== "start" ? <span className={line} /> : null}
        <span className="shrink-0">{label}</span>
        {labelAlign !== "end" ? <span className={line} /> : null}
      </div>;
  }
  return <div
    role="separator"
    aria-orientation="horizontal"
    className={cx("h-px w-full bg-[var(--border)] my-[var(--sep-gap)]", className)}
    style={gap}
    {...props}
  />;
}
var stdin_default = Separator;
export {
  Separator,
  stdin_default as default
};
