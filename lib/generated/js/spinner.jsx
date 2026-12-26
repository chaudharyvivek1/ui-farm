/**
 * spinner — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
import { cx, vars } from "@/lib/ui/props";
const ringSize = {
  xs: "size-3 border",
  sm: "size-4 border-2",
  md: "size-6 border-2",
  lg: "size-8 border-[3px]"
};
const dotSize = {
  xs: "size-1",
  sm: "size-1.5",
  md: "size-2",
  lg: "size-2.5"
};
const barHeight = {
  xs: "h-0.5",
  sm: "h-1",
  md: "h-1.5",
  lg: "h-2"
};
const toneColor = {
  primary: "var(--primary)",
  accent: "var(--accent)",
  current: "currentColor"
};
function Spinner({
  size = "md",
  tone = "primary",
  variant = "ring",
  label = "Loading",
  showLabel = false,
  delay = 0,
  centered = false,
  className = "",
  style,
  ...props
}) {
  const [visible, setVisible] = React.useState(delay <= 0);
  React.useEffect(() => {
    if (delay <= 0) {
      setVisible(true);
      return;
    }
    setVisible(false);
    const timer = window.setTimeout(() => setVisible(true), delay);
    return () => window.clearTimeout(timer);
  }, [delay]);
  if (!visible) return null;
  return <span
    role="status"
    className={cx(
      "inline-flex items-center gap-2 text-[var(--sp-color)]",
      centered && "w-full justify-center",
      className
    )}
    style={vars({ "--sp-color": toneColor[tone], ...style })}
    {...props}
  >
      {variant === "ring" ? <span
    aria-hidden="true"
    className={cx(
      "shrink-0 animate-spin rounded-full border-t-transparent border-[var(--sp-color)] motion-reduce:animate-none",
      ringSize[size]
    )}
  /> : null}

      {variant === "dots" ? <span aria-hidden="true" className="inline-flex items-center gap-1">
          {[0, 1, 2].map((index) => <span
    key={index}
    className={cx(
      "animate-pulse rounded-full bg-[var(--sp-color)] motion-reduce:animate-none",
      dotSize[size]
    )}
    style={{ animationDelay: `${index * 160}ms` }}
  />)}
        </span> : null}

      {variant === "bar" ? <span
    aria-hidden="true"
    className={cx(
      "w-full overflow-hidden rounded-full bg-[var(--sp-color)]/20",
      barHeight[size]
    )}
  >
          <span className="block h-full w-2/5 animate-pulse rounded-full bg-[var(--sp-color)] motion-reduce:animate-none" />
        </span> : null}

      {showLabel ? <span className="text-sm text-[var(--muted)]">{label}</span> : <span className="sr-only">{label}</span>}
    </span>;
}
var stdin_default = Spinner;
export {
  Spinner,
  stdin_default as default
};
