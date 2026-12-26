/**
 * slider — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
import { cx, radiusOf, vars } from "@/lib/ui/props";
const trackHeight = {
  sm: "0.25rem",
  md: "0.375rem",
  lg: "0.625rem"
};
const thumbSize = {
  sm: "0.875rem",
  md: "1rem",
  lg: "1.25rem"
};
const fillTone = {
  primary: "var(--primary)",
  accent: "var(--accent)",
  success: "var(--success)"
};
const rangeInput = cx(
  "absolute inset-x-0 top-1/2 h-[var(--sld-thumb)] w-full -translate-y-1/2 cursor-pointer appearance-none bg-transparent",
  "focus-visible:outline-none",
  "[&::-webkit-slider-runnable-track]:bg-transparent",
  "[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-[var(--sld-thumb)]",
  "[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-[var(--sld-radius)]",
  "[&::-webkit-slider-thumb]:border-0 [&::-webkit-slider-thumb]:bg-[var(--surface)]",
  "[&::-webkit-slider-thumb]:shadow-[var(--shadow-sm)] [&::-webkit-slider-thumb]:ring-2",
  "[&::-webkit-slider-thumb]:ring-[var(--sld-fill)]",
  "[&::-moz-range-track]:bg-transparent",
  "[&::-moz-range-thumb]:size-[var(--sld-thumb)] [&::-moz-range-thumb]:rounded-[var(--sld-radius)]",
  "[&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-[var(--surface)]",
  "[&::-moz-range-thumb]:shadow-[var(--shadow-sm)] [&::-moz-range-thumb]:ring-2",
  "[&::-moz-range-thumb]:ring-[var(--sld-fill)]",
  "focus-visible:[&::-webkit-slider-thumb]:ring-4 focus-visible:[&::-moz-range-thumb]:ring-4",
  "focus-visible:[&::-webkit-slider-thumb]:ring-[var(--ring)] focus-visible:[&::-moz-range-thumb]:ring-[var(--ring)]",
  "disabled:cursor-not-allowed disabled:opacity-60"
);
function Slider({
  value,
  defaultValue = 0,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  size = "md",
  tone = "primary",
  marks,
  tooltip = "none",
  format,
  label = "Value",
  name,
  radius = "full",
  disabled = false,
  className = "",
  style,
  ...props
}) {
  const [inner, setInner] = React.useState(defaultValue);
  const [dragging, setDragging] = React.useState(false);
  const current = value ?? inner;
  const span = max - min || 1;
  const pct = Math.min(100, Math.max(0, (current - min) / span * 100));
  const text = format ? format(current) : String(current);
  const showTip = tooltip === "always" || tooltip === "drag" && dragging;
  const handleChange = (event) => {
    const next = Number(event.target.value);
    if (value === void 0) setInner(next);
    onValueChange?.(next);
  };
  return <div
    className={cx("relative w-full py-2", disabled && "opacity-70", className)}
    style={vars({
      "--sld-track": trackHeight[size],
      "--sld-thumb": thumbSize[size],
      "--sld-fill": fillTone[tone],
      "--sld-radius": radiusOf(radius),
      ...style
    })}
    {...props}
  >
      {showTip ? <span
    aria-hidden="true"
    className="pointer-events-none absolute -top-2 z-10 -translate-x-1/2 rounded-[var(--radius-xs)] bg-[var(--foreground)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--background)] rtl:translate-x-1/2"
    style={{ insetInlineStart: `${pct}%` }}
  >
          {text}
        </span> : null}

      <div className="relative">
        <div className="h-[var(--sld-track)] w-full overflow-hidden rounded-[var(--sld-radius)] bg-[var(--surface-muted)]">
          <span
    aria-hidden="true"
    className="block h-full rounded-[var(--sld-radius)] bg-[var(--sld-fill)] motion-safe:transition-[inline-size] motion-safe:duration-150"
    style={{ inlineSize: `${pct}%` }}
  />
        </div>
        <input
    type="range"
    name={name}
    min={min}
    max={max}
    step={step}
    value={current}
    disabled={disabled}
    aria-label={label}
    aria-valuetext={text}
    onChange={handleChange}
    onPointerDown={() => setDragging(true)}
    onPointerUp={() => setDragging(false)}
    onPointerCancel={() => setDragging(false)}
    onBlur={() => setDragging(false)}
    className={rangeInput}
  />
      </div>

      {marks && marks.length > 0 ? <div className="relative mt-1 h-4" aria-hidden="true">
          {marks.map((mark) => <span
    key={mark.value}
    className="absolute top-0 -translate-x-1/2 whitespace-nowrap text-[10px] text-[var(--muted)] rtl:translate-x-1/2"
    style={{
      insetInlineStart: `${Math.min(
        100,
        Math.max(0, (mark.value - min) / span * 100)
      )}%`
    }}
  >
              {mark.label ?? mark.value}
            </span>)}
        </div> : null}
    </div>;
}
var stdin_default = Slider;
export {
  Slider,
  stdin_default as default
};
