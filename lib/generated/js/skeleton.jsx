/**
 * skeleton — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
import { cx, vars, radiusOf } from "@/lib/ui/props";
const shapes = {
  block: "h-4 w-full",
  text: "h-3.5 w-3/4",
  circle: "size-10",
  card: "h-40 w-full"
};
const defaultRadius = {
  block: "md",
  text: "md",
  circle: "full",
  card: "xl"
};
function Skeleton({
  variant = "block",
  radius,
  count = 1,
  className = "",
  style,
  ...props
}) {
  const shapeStyle = vars({
    "--sk-radius": radiusOf(radius ?? defaultRadius[variant]),
    ...style
  });
  const shape = "animate-pulse bg-[var(--surface-muted)] rounded-[var(--sk-radius)] motion-reduce:animate-none";
  if (count > 1) {
    return <div
      aria-hidden="true"
      className={cx("space-y-2.5", className)}
      style={shapeStyle}
      {...props}
    >
        {Array.from({ length: count }).map((_, index) => <div
      key={index}
      className={cx(shape, shapes[variant], index === count - 1 ? "w-1/2" : "")}
    />)}
      </div>;
  }
  return <div
    aria-hidden="true"
    className={cx(shape, shapes[variant], className)}
    style={shapeStyle}
    {...props}
  />;
}
function SkeletonText({
  lines = 3,
  radius,
  className = ""
}) {
  return <div className={cx("space-y-2.5", className)} aria-hidden="true">
      {Array.from({ length: lines }).map((_, index) => <Skeleton
    key={index}
    variant="text"
    radius={radius}
    className={index === lines - 1 ? "w-1/2" : void 0}
  />)}
    </div>;
}
var stdin_default = Skeleton;
export {
  Skeleton,
  SkeletonText,
  stdin_default as default
};
