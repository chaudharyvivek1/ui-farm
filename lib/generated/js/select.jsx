/**
 * select — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
import { cx, vars, radiusOf } from "@/lib/ui/props";
const sizes = {
  sm: { padX: "0.75rem", padY: "0.375rem", text: "0.75rem", chevron: "0.625rem" },
  md: { padX: "1rem", padY: "0.625rem", text: "0.875rem", chevron: "0.75rem" },
  lg: { padX: "1.25rem", padY: "0.75rem", text: "1rem", chevron: "1rem" }
};
function Select({
  options = [],
  invalid = false,
  placeholder,
  size = "md",
  radius = "xl",
  placeholderDisabled = false,
  className = "",
  style,
  children,
  ...props
}) {
  const tone = invalid ? "border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30" : "border-[var(--border-strong)] focus:border-[var(--ring)] focus:ring-[var(--ring)]/30";
  return <div className="relative">
      <select
    aria-invalid={invalid || void 0}
    className={cx(
      "w-full appearance-none rounded-[var(--select-radius)] border bg-[var(--surface)] py-[var(--select-pad-y)] pl-[var(--select-pad-x)] pr-[calc(var(--select-pad-x)_+_1.5rem)] text-[length:var(--select-text)] text-[var(--foreground)] transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60",
      tone,
      className
    )}
    style={vars({
      "--select-radius": radiusOf(radius),
      "--select-pad-x": sizes[size].padX,
      "--select-pad-y": sizes[size].padY,
      "--select-text": sizes[size].text,
      "--select-chevron": sizes[size].chevron,
      ...style
    })}
    {...props}
  >
        {placeholder ? <option value="" disabled={placeholderDisabled}>
            {placeholder}
          </option> : null}
        {options.map((option) => <option
    key={option.value}
    value={option.value}
    disabled={option.disabled}
  >
            {option.label}
          </option>)}
        {children}
      </select>

      <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="pointer-events-none absolute right-[var(--select-chevron)] top-1/2 size-4 -translate-y-1/2 text-[var(--muted)]"
  >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>;
}
var stdin_default = Select;
export {
  Select,
  stdin_default as default
};
