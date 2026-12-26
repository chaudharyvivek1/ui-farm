/**
 * progress — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
import { cx, vars, radiusOf } from "@/lib/ui/props";
const tones = {
  primary: "bg-[var(--primary)]",
  accent: "bg-[var(--accent)]",
  success: "bg-[var(--success)]",
  warning: "bg-[var(--warning)]",
  danger: "bg-[var(--danger)]"
};
const heights = {
  sm: "0.375rem",
  md: "0.625rem"
};
function Progress({
  value = 0,
  max = 100,
  tone = "primary",
  showValue = false,
  label,
  size = "md",
  radius = "full",
  indeterminate = false,
  className = "",
  style,
  ...props
}) {
  const percent = Math.min(100, Math.max(0, value / max * 100));
  return <div
    className={className}
    style={vars({
      "--progress-radius": radiusOf(radius),
      "--progress-h": heights[size],
      ...style
    })}
    {...props}
  >
      {showValue || label ? <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-[var(--muted)]">
          <span>{label}</span>
          {showValue && !indeterminate ? <span>{Math.round(percent)}%</span> : null}
        </div> : null}

      <div
    role="progressbar"
    aria-valuenow={indeterminate ? void 0 : value}
    aria-valuemin={0}
    aria-valuemax={max}
    aria-busy={indeterminate || void 0}
    aria-label={label ?? "Progress"}
    className="h-[var(--progress-h)] w-full overflow-hidden rounded-[var(--progress-radius)] bg-[var(--surface-muted)]"
  >
        {indeterminate ? <div
    className={cx(
      "h-full w-2/5 animate-pulse rounded-[var(--progress-radius)] motion-reduce:animate-none",
      tones[tone]
    )}
  /> : <div
    className={cx(
      "h-full rounded-[var(--progress-radius)] transition-[width] duration-500 ease-out motion-reduce:transition-none",
      tones[tone]
    )}
    style={{ width: `${percent}%` }}
  />}
      </div>
    </div>;
}
var stdin_default = Progress;
export {
  Progress,
  stdin_default as default
};
