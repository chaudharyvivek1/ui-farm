/**
 * alert — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
import { cx, vars, radiusOf, toneVar } from "@/lib/ui/props";
const base = "relative flex gap-3 rounded-[var(--alert-radius)] border p-4 text-sm leading-relaxed";
const variants = {
  info: "border-[var(--primary)]/25 bg-[var(--primary)]/10 text-[var(--muted-foreground)]",
  success: "border-[var(--success)]/25 bg-[var(--success)]/10 text-[var(--muted-foreground)]",
  warning: "border-[var(--warning)]/25 bg-[var(--warning)]/10 text-[var(--muted-foreground)]",
  danger: "border-[var(--danger)]/25 bg-[var(--danger)]/10 text-[var(--muted-foreground)]"
};
const toneClasses = "border-[var(--alert-tone)]/25 bg-[var(--alert-tone)]/10 text-[var(--muted-foreground)]";
const titleTone = {
  info: "text-[var(--primary)]",
  success: "text-[var(--success)]",
  warning: "text-[var(--warning)]",
  danger: "text-[var(--danger)]"
};
const icons = {
  info: <path d="M12 16v-4M12 8h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" />,
  success: <path d="M20 6 9 17l-5-5" />,
  warning: <path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />,
  danger: <path d="M12 9v4M12 17h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" />
};
function Alert({
  variant = "info",
  icon = true,
  radius = "xl",
  tone,
  dismissible = false,
  onDismiss,
  className = "",
  style,
  children,
  ...props
}) {
  const [dismissed, setDismissed] = React.useState(false);
  if (dismissed) return null;
  const iconClass = tone ? "text-[var(--alert-tone)]" : titleTone[variant];
  return <div
    role={variant === "danger" ? "alert" : "status"}
    className={cx(base, tone ? toneClasses : variants[variant], className)}
    style={vars({
      "--alert-radius": radiusOf(radius),
      ...tone ? { "--alert-tone": toneVar(tone) } : {},
      ...style
    })}
    {...props}
  >
      {icon === false ? null : typeof icon === "boolean" ? <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cx("mt-0.5 size-5 shrink-0", iconClass)}
  >
          {icons[variant]}
        </svg> : <span aria-hidden="true" className={cx("mt-0.5 flex shrink-0", iconClass)}>
          {icon}
        </span>}

      <div className="min-w-0 flex-1 space-y-1">{children}</div>

      {dismissible ? <button
    type="button"
    aria-label="Dismiss"
    onClick={() => {
      setDismissed(true);
      onDismiss?.();
    }}
    className="-mr-1 -mt-1 flex size-6 shrink-0 items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
  >
          <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    className="size-3.5"
  >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button> : null}
    </div>;
}
function AlertTitle({
  className = "",
  ...props
}) {
  return <p
    className={cx("font-semibold text-[var(--foreground)]", className)}
    {...props}
  />;
}
function AlertDescription({
  className = "",
  ...props
}) {
  return <p className={cx("text-[var(--muted)]", className)} {...props} />;
}
var stdin_default = Alert;
export {
  Alert,
  AlertDescription,
  AlertTitle,
  stdin_default as default
};
