/**
 * input — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
import { cx, vars, radiusOf } from "@/lib/ui/props";
const field = "w-full rounded-[var(--input-radius)] border bg-[var(--surface)] text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-60";
const sizes = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-5 text-base"
};
function Input({
  invalid = false,
  size = "md",
  radius = "md",
  startIcon,
  endIcon,
  className = "",
  style,
  ...props
}) {
  const tone = invalid ? "border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30" : "border-[var(--border-strong)] focus:border-[var(--ring)] focus:ring-[var(--ring)]/30";
  const input = <input
    aria-invalid={invalid || void 0}
    className={cx(
      field,
      sizes[size],
      tone,
      startIcon ? "pl-10" : "",
      endIcon ? "pr-10" : "",
      className
    )}
    style={vars({ "--input-radius": radiusOf(radius), ...style })}
    {...props}
  />;
  if (!startIcon && !endIcon) return input;
  return <div className="relative flex items-center">
      {startIcon ? <span className="pointer-events-none absolute left-3 flex text-[var(--muted)]">
          {startIcon}
        </span> : null}
      {input}
      {endIcon ? <span className="absolute right-3 flex text-[var(--muted)]">
          {endIcon}
        </span> : null}
    </div>;
}
var stdin_default = Input;
export {
  Input,
  stdin_default as default
};
