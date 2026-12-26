/**
 * range-slider — JavaScript version.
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
  accent: "var(--accent)"
};
const rangeInput = cx(
  "pointer-events-none absolute inset-x-0 top-1/2 h-[var(--rsl-thumb)] w-full -translate-y-1/2 appearance-none bg-transparent",
  "focus-visible:outline-none",
  "[&::-webkit-slider-runnable-track]:bg-transparent",
  "[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-[var(--rsl-thumb)]",
  "[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-[var(--rsl-radius)]",
  "[&::-webkit-slider-thumb]:border-0 [&::-webkit-slider-thumb]:bg-[var(--surface)]",
  "[&::-webkit-slider-thumb]:shadow-[var(--shadow-sm)] [&::-webkit-slider-thumb]:ring-2",
  "[&::-webkit-slider-thumb]:ring-[var(--rsl-fill)]",
  "[&::-moz-range-track]:bg-transparent",
  "[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-[var(--rsl-thumb)]",
  "[&::-moz-range-thumb]:rounded-[var(--rsl-radius)] [&::-moz-range-thumb]:border-0",
  "[&::-moz-range-thumb]:bg-[var(--surface)] [&::-moz-range-thumb]:shadow-[var(--shadow-sm)]",
  "[&::-moz-range-thumb]:ring-2 [&::-moz-range-thumb]:ring-[var(--rsl-fill)]",
  "focus-visible:[&::-webkit-slider-thumb]:ring-4 focus-visible:[&::-moz-range-thumb]:ring-4",
  "focus-visible:[&::-webkit-slider-thumb]:ring-[var(--ring)] focus-visible:[&::-moz-range-thumb]:ring-[var(--ring)]",
  "disabled:cursor-not-allowed disabled:opacity-60"
);
function RangeSlider({
  value,
  defaultValue = [0, 100],
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  minGap = 0,
  size = "md",
  tone = "primary",
  showValues = true,
  format,
  marks,
  label = "Range",
  name,
  radius = "full",
  disabled = false,
  className = "",
  style,
  ...props
}) {
  const [inner, setInner] = React.useState(defaultValue);
  const [low, high] = value ?? inner;
  const span = max - min || 1;
  const pct = (v) => Math.min(100, Math.max(0, (v - min) / span * 100));
  const text = (v) => format ? format(v) : String(v);
  const set = (next) => {
    if (value === void 0) setInner(next);
    onValueChange?.(next);
  };
  return <div
    className={cx("w-full", disabled && "opacity-70", className)}
    style={vars({
      "--rsl-track": trackHeight[size],
      "--rsl-thumb": thumbSize[size],
      "--rsl-fill": fillTone[tone],
      "--rsl-radius": radiusOf(radius),
      ...style
    })}
    {...props}
  >
      {showValues ? <div className="mb-1 flex justify-between gap-2 text-xs text-[var(--muted)]">
          <span>{text(low)}</span>
          <span>{text(high)}</span>
        </div> : null}

      <div className="relative">
        <div className="relative h-[var(--rsl-track)] w-full overflow-hidden rounded-[var(--rsl-radius)] bg-[var(--surface-muted)]">
          <span
    aria-hidden="true"
    className="absolute inset-y-0 rounded-[var(--rsl-radius)] bg-[var(--rsl-fill)] motion-safe:transition-[inset-inline-start,inset-inline-end] motion-safe:duration-150"
    style={{
      insetInlineStart: `${pct(low)}%`,
      insetInlineEnd: `${100 - pct(high)}%`
    }}
  />
        </div>

        {["low", "high"].map((which) => {
    const current = which === "low" ? low : high;
    return <input
      key={which}
      type="range"
      name={name ? `${name}-${which}` : void 0}
      min={min}
      max={max}
      step={step}
      value={current}
      disabled={disabled}
      aria-label={which === "low" ? `${label} minimum` : `${label} maximum`}
      aria-valuetext={text(current)}
      onChange={(event) => {
        const next = Number(event.target.value);
        if (which === "low") set([Math.max(min, Math.min(next, high - minGap)), high]);
        else set([low, Math.min(max, Math.max(next, low + minGap))]);
      }}
      className={rangeInput}
    />;
  })}
      </div>

      {marks && marks.length > 0 ? <div className="relative mt-1 h-4" aria-hidden="true">
          {marks.map((mark) => <span
    key={mark.value}
    className="absolute top-0 -translate-x-1/2 whitespace-nowrap text-[10px] text-[var(--muted)] rtl:translate-x-1/2"
    style={{ insetInlineStart: `${pct(mark.value)}%` }}
  >
              {mark.label ?? mark.value}
            </span>)}
        </div> : null}
    </div>;
}
var stdin_default = RangeSlider;
export {
  RangeSlider,
  stdin_default as default
};
