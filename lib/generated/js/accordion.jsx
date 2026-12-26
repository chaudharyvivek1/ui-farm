/**
 * accordion — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
import { cx, vars, radiusOf } from "@/lib/ui/props";
const AccordionContext = React.createContext(null);
const sizes = {
  sm: { padX: "1rem", padY: "0.75rem", text: "0.875rem" },
  md: { padX: "1.5rem", padY: "1.25rem", text: "1rem" },
  lg: { padX: "2rem", padY: "1.5rem", text: "1.125rem" }
};
const shell = {
  bordered: "divide-y divide-[var(--border)] overflow-hidden rounded-[var(--acc-radius)] border border-[var(--border)] bg-[var(--surface)]",
  ghost: "divide-y divide-[var(--border)]"
};
function Accordion({
  type = "single",
  defaultValue,
  value,
  onValueChange,
  variant = "bordered",
  size = "md",
  radius = "lg",
  chevron,
  className = "",
  style,
  children,
  ...props
}) {
  const toArray = (input) => input === void 0 ? [] : Array.isArray(input) ? input : [input];
  const [internal, setInternal] = React.useState(toArray(defaultValue));
  const isControlled = value !== void 0;
  const openItems = isControlled ? toArray(value) : internal;
  function toggle(itemValue) {
    const isOpen = openItems.includes(itemValue);
    let next;
    if (isOpen) {
      next = openItems.filter((entry) => entry !== itemValue);
    } else {
      next = type === "single" ? [itemValue] : [...openItems, itemValue];
    }
    if (!isControlled) setInternal(next);
    onValueChange?.(next);
  }
  return <AccordionContext.Provider value={{ openItems, toggle, variant, chevron }}>
      <div
    className={cx(shell[variant], className)}
    style={vars({
      "--acc-radius": radiusOf(radius),
      "--acc-pad-x": sizes[size].padX,
      "--acc-pad-y": sizes[size].padY,
      "--acc-text": sizes[size].text,
      ...style
    })}
    {...props}
  >
        {children}
      </div>
    </AccordionContext.Provider>;
}
function AccordionItem({
  value,
  title,
  subtitle,
  disabled = false,
  chevron,
  className = "",
  children,
  ...props
}) {
  const context = React.useContext(AccordionContext);
  const panelId = React.useId();
  const itemValue = value ?? panelId;
  const isOpen = context?.openItems.includes(itemValue) ?? false;
  const glyph = chevron ?? context?.chevron;
  const ghost = context?.variant === "ghost";
  return <div className={className} {...props}>
      <button
    type="button"
    disabled={disabled}
    aria-expanded={isOpen}
    aria-controls={`panel-${panelId}`}
    onClick={() => context?.toggle(itemValue)}
    className={cx(
      "flex w-full items-center justify-between gap-4 px-[var(--acc-pad-x)] py-[var(--acc-pad-y)] text-left transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--ring)] disabled:cursor-not-allowed disabled:opacity-50",
      ghost ? "rounded-[var(--acc-radius)]" : ""
    )}
  >
        <span className="space-y-1">
          <span className="block text-[length:var(--acc-text)] font-semibold text-[var(--foreground)]">
            {title}
          </span>
          {subtitle ? <span className="block text-sm text-[var(--muted)]">{subtitle}</span> : null}
        </span>

        <span
    aria-hidden="true"
    className={cx(
      "flex shrink-0 items-center text-[var(--muted)] transition-transform duration-200 motion-reduce:transition-none",
      isOpen ? "rotate-180" : ""
    )}
  >
          {glyph ?? <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-5"
  >
              <path d="m6 9 6 6 6-6" />
            </svg>}
        </span>
      </button>

      <div
    id={`panel-${panelId}`}
    role="region"
    hidden={!isOpen}
    className={cx(
      "px-[var(--acc-pad-x)] py-[var(--acc-pad-y)] text-sm leading-relaxed text-[var(--muted)]",
      ghost ? "bg-transparent" : "border-t border-[var(--border)]/60 bg-[var(--surface-muted)]/30"
    )}
  >
        {children}
      </div>
    </div>;
}
var stdin_default = Accordion;
export {
  Accordion,
  AccordionItem,
  stdin_default as default
};
