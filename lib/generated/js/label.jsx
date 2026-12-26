/**
 * label — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
import { cx, vars, toneVar } from "@/lib/ui/props";
const sizes = {
  sm: "0.75rem",
  md: "0.875rem",
  lg: "1rem"
};
function Label({
  required = false,
  hint,
  size = "md",
  tone = "danger",
  className = "",
  style,
  children,
  ...props
}) {
  return <label
    className={cx(
      "flex items-center justify-between gap-3 text-[length:var(--label-text)] font-medium text-[var(--foreground)]",
      className
    )}
    style={vars({
      "--label-text": sizes[size],
      "--label-tone": toneVar(tone),
      ...style
    })}
    {...props}
  >
      <span>
        {children}
        {required ? <span aria-hidden="true" className="ml-1 text-[var(--label-tone)]">
            *
          </span> : null}
      </span>
      {hint ? <span className="text-xs font-normal text-[var(--muted)]">{hint}</span> : null}
    </label>;
}
var stdin_default = Label;
export {
  Label,
  stdin_default as default
};
