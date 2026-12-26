/**
 * button — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
import { cx, vars, radiusOf } from "@/lib/ui/props";
const toneColors = {
  primary: { bg: "var(--primary)", fg: "var(--primary-foreground)" },
  secondary: { bg: "var(--secondary)", fg: "var(--secondary-foreground)" },
  accent: { bg: "var(--accent)", fg: "var(--accent-foreground)" },
  danger: { bg: "var(--danger)", fg: "var(--primary-foreground)" },
  success: { bg: "var(--success)", fg: "var(--primary-foreground)" },
  warning: { bg: "var(--warning)", fg: "var(--primary-foreground)" }
};
const base = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--btn-radius)] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:pointer-events-none disabled:opacity-50";
const variants = {
  primary: "bg-[var(--btn-bg,var(--primary))] text-[var(--btn-fg,var(--primary-foreground))] shadow-md shadow-[var(--primary)]/25 hover:brightness-110",
  secondary: "bg-[var(--btn-bg,var(--secondary))] text-[var(--btn-fg,var(--secondary-foreground))] shadow-md hover:brightness-110",
  outline: "border-2 border-[var(--border-strong)] text-[var(--foreground)] hover:bg-[var(--surface-muted)] hover:border-[var(--primary)]/40",
  ghost: "text-[var(--foreground)] hover:bg-[var(--surface-muted)]",
  accent: "bg-[var(--btn-bg,var(--accent))] text-[var(--btn-fg,var(--accent-foreground))] shadow-md hover:brightness-110",
  danger: "bg-[var(--btn-bg,var(--danger))] text-[var(--btn-fg,var(--primary-foreground))] shadow-md hover:brightness-110"
};
const sizes = {
  sm: "h-8 px-4 text-sm",
  md: "h-10 px-6 text-base",
  lg: "h-12 px-8 text-lg font-bold"
};
function buttonStyles(variant = "primary", size = "md", className = "", options = {}) {
  const tone = options.tone;
  return cx(
    base,
    variants[variant],
    sizes[size],
    tone ? "bg-[var(--btn-bg)] text-[var(--btn-fg)]" : "",
    className
  );
}
function Button({
  variant = "primary",
  size = "md",
  radius = "full",
  tone,
  loading = false,
  className = "",
  style,
  children,
  disabled,
  ...props
}) {
  return <button
    className={buttonStyles(variant, size, className, { tone })}
    style={vars({
      "--btn-radius": radiusOf(radius),
      ...tone ? { "--btn-bg": toneColors[tone].bg, "--btn-fg": toneColors[tone].fg } : {},
      ...style
    })}
    disabled={disabled || loading}
    aria-busy={loading || void 0}
    {...props}
  >
      {loading ? <span
    aria-hidden="true"
    className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
  /> : null}
      {children}
    </button>;
}
var stdin_default = Button;
export {
  Button,
  buttonStyles,
  stdin_default as default
};
