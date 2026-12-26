/**
 * switch — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
import { cx, vars, toneVar } from "@/lib/ui/props";
const sizes = {
  sm: { h: "1.25rem", w: "2.25rem", knob: "0.875rem", travel: "1rem" },
  md: { h: "1.5rem", w: "2.75rem", knob: "1.125rem", travel: "1.25rem" },
  lg: { h: "1.75rem", w: "3.5rem", knob: "1.25rem", travel: "1.75rem" }
};
function Switch({
  checked,
  defaultChecked = false,
  onCheckedChange,
  label,
  description,
  size = "md",
  tone = "primary",
  loading = false,
  disabled = false,
  className = "",
  style,
  ...props
}) {
  const [internal, setInternal] = React.useState(defaultChecked);
  const isControlled = checked !== void 0;
  const isOn = isControlled ? checked : internal;
  const labelId = `${React.useId()}-label`;
  function toggle() {
    if (loading || disabled) return;
    const next = !isOn;
    if (!isControlled) setInternal(next);
    onCheckedChange?.(next);
  }
  return <div className={cx("flex items-start gap-3", className)}>
      <button
    type="button"
    role="switch"
    aria-checked={isOn}
    aria-busy={loading || void 0}
    aria-labelledby={label ? labelId : void 0}
    aria-label={label ? void 0 : props["aria-label"]}
    disabled={disabled || loading}
    onClick={toggle}
    className={cx(
      "relative inline-flex shrink-0 items-center rounded-full border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:cursor-not-allowed disabled:opacity-50",
      "h-[var(--switch-h)] w-[var(--switch-w)]",
      isOn ? "border-[var(--switch-on)] bg-[var(--switch-on)]" : "border-[var(--border)] bg-[var(--surface-muted)]"
    )}
    style={vars({
      "--switch-h": sizes[size].h,
      "--switch-w": sizes[size].w,
      "--switch-knob": sizes[size].knob,
      "--switch-travel": sizes[size].travel,
      "--switch-on": toneVar(tone),
      "--switch-on-fg": "var(--primary-foreground)",
      ...style
    })}
    {...props}
  >
        <span
    aria-hidden="true"
    className={cx(
      "pointer-events-none ml-0.5 flex items-center justify-center rounded-full bg-[var(--switch-on-fg)] shadow-sm transition-transform duration-200 motion-reduce:transition-none",
      "size-[var(--switch-knob)]",
      isOn ? "translate-x-[var(--switch-travel)]" : "translate-x-0"
    )}
  >
          {loading ? <span className="size-2.5 animate-spin rounded-full border-2 border-[var(--muted)] border-t-transparent" /> : null}
        </span>
      </button>

      {label || description ? <div className="space-y-0.5">
          {label ? <p id={labelId} className="text-sm font-medium text-[var(--foreground)]">
              {label}
            </p> : null}
          {description ? <p className="text-xs leading-relaxed text-[var(--muted)]">
              {description}
            </p> : null}
        </div> : null}
    </div>;
}
var stdin_default = Switch;
export {
  Switch,
  stdin_default as default
};
