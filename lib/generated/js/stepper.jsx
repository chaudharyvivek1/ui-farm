/**
 * stepper — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import { cx, vars } from "@/lib/ui/props";
const markerSize = {
  sm: "size-6 text-xs",
  md: "size-8 text-sm",
  lg: "size-10 text-base"
};
const toneMap = {
  primary: { color: "var(--primary)", foreground: "var(--primary-foreground)" },
  accent: { color: "var(--accent)", foreground: "var(--accent-foreground)" }
};
function statusOf(step, index, current) {
  if (step.status) return step.status;
  if (index < current) return "complete";
  if (index === current) return "current";
  return "upcoming";
}
function Stepper({
  steps = [],
  current = 0,
  orientation = "horizontal",
  size = "md",
  tone = "primary",
  showDescriptions = true,
  clickable = false,
  onStepClick,
  className = "",
  style,
  ...props
}) {
  const vertical = orientation === "vertical";
  const toneValue = toneMap[tone];
  return <ol
    className={cx("flex", vertical ? "flex-col" : "flex-row items-start gap-2", className)}
    style={vars({
      "--st-tone": toneValue.color,
      "--st-tone-fg": toneValue.foreground,
      ...style
    })}
    {...props}
  >
      {steps.length === 0 ? <li className="text-sm text-[var(--muted)]">No steps in this flow yet.</li> : null}

      {steps.map((step, index) => {
    const status = statusOf(step, index, current);
    const last = index === steps.length - 1;
    const done = status === "complete" || status === "error";
    const interactive = clickable && status === "complete" && !step.disabled && !!onStepClick;
    const marker = <span
      className={cx(
        "grid shrink-0 place-items-center rounded-full border-2 font-semibold transition-colors duration-[var(--motion-base)]",
        markerSize[size],
        status === "complete" && "border-[var(--st-tone)] bg-[var(--st-tone)] text-[var(--st-tone-fg)]",
        status === "current" && "border-[var(--st-tone)] text-[var(--st-tone)]",
        status === "upcoming" && "border-[var(--border)] text-[var(--muted)]",
        status === "error" && "border-[var(--danger)] text-[var(--danger)]",
        step.disabled && "opacity-50"
      )}
    >
            {status === "complete" ? <svg
      viewBox="0 0 24 24"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
                <path d="m5 13 4 4L19 7" />
              </svg> : status === "error" ? <span aria-hidden="true">!</span> : index + 1}
          </span>;
    return <li
      key={step.id}
      aria-current={status === "current" ? "step" : void 0}
      className={cx(
        "flex min-w-0",
        vertical ? "flex-row gap-3" : "flex-1 flex-col items-center text-center"
      )}
    >
            <div
      className={cx(
        "flex",
        vertical ? "flex-col items-center" : "w-full flex-row items-center gap-2"
      )}
    >
              {interactive ? <button
      type="button"
      onClick={() => onStepClick?.(index)}
      aria-label={`Step ${index + 1} of ${steps.length}: ${step.label}`}
      className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
    >
                  {marker}
                </button> : marker}

              {!last ? <span
      aria-hidden="true"
      className={cx(
        "rounded-full",
        vertical ? "w-0.5 flex-1" : "h-0.5 flex-1",
        index < current ? "bg-[var(--st-tone)]" : "bg-[var(--border)]"
      )}
    /> : null}
            </div>

            <div
      className={cx(
        "min-w-0 space-y-0.5",
        vertical ? "pb-6" : "mt-2",
        !vertical && !last && "pe-2"
      )}
    >
              <p
      className={cx(
        "break-words text-sm font-medium",
        status === "upcoming" ? "text-[var(--muted)]" : "text-[var(--foreground)]"
      )}
    >
                {step.label}
              </p>
              {showDescriptions && step.description ? <p className="break-words text-xs leading-relaxed text-[var(--muted)]">
                  {step.description}
                </p> : null}
            </div>
          </li>;
  })}
    </ol>;
}
var stdin_default = Stepper;
export {
  Stepper,
  stdin_default as default
};
