/**
 * avatar — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
import { cx, vars, toneVar } from "@/lib/ui/props";
const sizes = {
  sm: { box: "2rem", text: "0.75rem", dot: "0.5rem" },
  md: { box: "2.5rem", text: "0.875rem", dot: "0.625rem" },
  lg: { box: "3.5rem", text: "1rem", dot: "0.75rem" }
};
const surfaceTones = ["neutral", "muted"];
const statusTone = {
  online: "bg-[var(--success)]",
  away: "bg-[var(--warning)]",
  offline: "bg-[var(--muted)]"
};
function initials(name = "") {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "").join("");
}
function Avatar({
  src,
  alt,
  name = "",
  size = "md",
  tone,
  fallbackTone,
  status,
  fallback,
  onImageError,
  className = "",
  style,
  ...props
}) {
  const [failed, setFailed] = React.useState(false);
  React.useEffect(() => {
    setFailed(false);
  }, [src]);
  const showImage = Boolean(src) && !failed;
  const resolvedTone = fallbackTone ?? tone ?? "primary";
  const foreground = surfaceTones.includes(resolvedTone) ? "var(--muted-foreground)" : toneVar(resolvedTone);
  return <span
    className={cx(
      "relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full border border-[var(--border)] font-semibold",
      "size-[var(--avatar-size)] text-[length:var(--avatar-text)]",
      showImage ? "bg-[var(--surface-muted)]" : "bg-[var(--avatar-tone)]/15 text-[var(--avatar-fg)]",
      className
    )}
    style={vars({
      "--avatar-size": sizes[size].box,
      "--avatar-text": sizes[size].text,
      "--avatar-dot": sizes[size].dot,
      "--avatar-tone": toneVar(resolvedTone),
      "--avatar-fg": foreground,
      ...style
    })}
    {...props}
  >
      {showImage ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt ?? name}
      className="size-full object-cover"
      onError={() => {
        setFailed(true);
        onImageError?.();
      }}
    />
  ) : fallback !== void 0 ? fallback : <span aria-hidden={name ? void 0 : true}>{initials(name)}</span>}

      {status ? <span
    aria-label={`Status: ${status}`}
    className={cx(
      "absolute bottom-0 right-0 size-[var(--avatar-dot)] rounded-full ring-2 ring-[var(--surface)]",
      statusTone[status]
    )}
  /> : null}
    </span>;
}
var stdin_default = Avatar;
export {
  Avatar,
  stdin_default as default
};
