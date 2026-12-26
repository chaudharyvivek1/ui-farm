/**
 * card — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
import {
  cx,
  vars,
  radiusOf,
  padOf,
  elevationOf
} from "@/lib/ui/props";
const surface = "rounded-[var(--card-radius)] border border-[var(--border)] bg-[var(--card-bg)] p-[var(--card-pad)] shadow-[var(--card-shadow)]";
function Card({
  interactive = false,
  radius = "lg",
  padding = "lg",
  elevation = "sm",
  tone = "surface",
  className = "",
  style,
  ...props
}) {
  return <div
    className={cx(
      surface,
      interactive ? "transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--primary)]/40 hover:shadow-[var(--shadow-md)]" : "",
      className
    )}
    style={vars({
      "--card-radius": radiusOf(radius),
      "--card-pad": padOf(padding),
      "--card-bg": `var(--${tone})`,
      "--card-shadow": elevationOf(elevation),
      ...style
    })}
    {...props}
  />;
}
function CardHeader({
  className = "",
  ...props
}) {
  return <div className={["mb-4 space-y-1.5", className].join(" ")} {...props} />;
}
function CardTitle({
  className = "",
  ...props
}) {
  return <h3
    className={["text-xl font-bold tracking-tight text-[var(--foreground)]", className].filter(Boolean).join(" ")}
    {...props}
  />;
}
function CardDescription({
  className = "",
  ...props
}) {
  return <p
    className={["text-sm leading-relaxed text-[var(--muted)]", className].filter(Boolean).join(" ")}
    {...props}
  />;
}
function CardContent({
  className = "",
  ...props
}) {
  return <div className={className} {...props} />;
}
function CardFooter({
  className = "",
  ...props
}) {
  return <div
    className={[
      "mt-6 flex items-center gap-3 border-t border-[var(--border)] pt-4",
      className
    ].filter(Boolean).join(" ")}
    {...props}
  />;
}
var stdin_default = Card;
export {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  stdin_default as default
};
