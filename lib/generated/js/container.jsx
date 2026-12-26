/**
 * container — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
import { cx, toPx } from "@/lib/ui/props";
const sizeMap = {
  prose: "max-w-2xl",
  content: "max-w-4xl",
  page: "max-w-6xl",
  wide: "max-w-screen-2xl",
  full: "max-w-none"
};
const gutterMap = {
  none: "px-0",
  sm: "px-4",
  md: "px-6",
  lg: "px-10"
};
const padYMap = {
  none: "py-0",
  sm: "py-4",
  md: "py-8",
  lg: "py-12",
  xl: "py-20"
};
function Container({
  size = "page",
  maxWidth,
  gutter = "md",
  paddingY = "none",
  center = true,
  as: Tag = "div",
  className = "",
  style,
  ...props
}) {
  return <Tag
    className={cx(
      "w-full",
      sizeMap[size],
      gutterMap[gutter],
      padYMap[paddingY],
      center && "mx-auto",
      className
    )}
    style={maxWidth === void 0 ? style : { maxWidth: toPx(maxWidth), ...style }}
    {...props}
  />;
}
var stdin_default = Container;
export {
  Container,
  stdin_default as default
};
