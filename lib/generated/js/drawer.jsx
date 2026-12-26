/**
 * drawer — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
import {
  cx,
  vars,
  radiusOf,
  padOf,
  elevationOf
} from "@/lib/ui/props";
const keyframes = `
@keyframes uif-drawer-in {
  from { transform: translate(var(--drw-from-x, 0), var(--drw-from-y, 0)); opacity: 0.6; }
  to { transform: translate(0, 0); opacity: 1; }
}
`;
const sizeMap = {
  sm: "20rem",
  md: "26.25rem",
  lg: "35rem",
  full: "100%"
};
const sideClasses = {
  left: "inset-y-0 start-0 h-full border-e",
  right: "inset-y-0 end-0 h-full border-s",
  top: "inset-x-0 top-0 w-full max-h-[85vh] border-b",
  bottom: "inset-x-0 bottom-0 w-full max-h-[85vh] border-t"
};
const fromMap = {
  left: { x: "-100%", y: "0" },
  right: { x: "100%", y: "0" },
  top: { x: "0", y: "-100%" },
  bottom: { x: "0", y: "100%" }
};
function Drawer({
  open,
  onOpenChange,
  side = "right",
  size = "md",
  title,
  description,
  children,
  footer,
  closeOnBackdrop = true,
  showClose = true,
  padding = "md",
  radius = "none",
  elevation = "lg",
  className = "",
  style,
  ...props
}) {
  const dialogRef = React.useRef(null);
  const titleId = React.useId();
  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  const close = React.useCallback(() => onOpenChange?.(false), [onOpenChange]);
  return <dialog
    ref={dialogRef}
    aria-label={title ? void 0 : "Panel"}
    aria-labelledby={title ? titleId : void 0}
    onCancel={(event) => {
      event.preventDefault();
      close();
    }}
    onClose={() => {
      if (open) close();
    }}
    onClick={(event) => {
      if (closeOnBackdrop && event.target === dialogRef.current) close();
    }}
    className="fixed inset-0 z-50 size-full max-h-none max-w-none border-0 bg-transparent p-0 text-[var(--foreground)] backdrop:bg-[var(--overlay)] backdrop:backdrop-blur-sm"
    {...props}
  >
      <style>{keyframes}</style>
      <div
    className={cx(
      "fixed flex flex-col border-[var(--border)] bg-[var(--surface)] shadow-[var(--drw-shadow)]",
      "rounded-[var(--drw-radius)] transition-transform duration-[var(--motion-base)] motion-reduce:transition-none",
      "animate-[uif-drawer-in_var(--motion-base)_ease-out] motion-reduce:animate-none",
      sideClasses[side],
      (side === "left" || side === "right") && "w-[var(--drw-size)] max-w-full",
      className
    )}
    style={vars({
      "--drw-size": sizeMap[size],
      "--drw-radius": radiusOf(radius),
      "--drw-shadow": elevationOf(elevation),
      "--drw-pad": padOf(padding),
      "--drw-from-x": fromMap[side].x,
      "--drw-from-y": fromMap[side].y,
      ...style
    })}
  >
        {title || showClose ? <header className="flex shrink-0 items-start justify-between gap-3 border-b border-[var(--border)] p-4">
            <div className="min-w-0 space-y-0.5">
              {title ? <h2
    id={titleId}
    className="break-words text-base font-semibold text-[var(--foreground)]"
  >
                  {title}
                </h2> : null}
              {description ? <p className="break-words text-xs leading-relaxed text-[var(--muted)]">
                  {description}
                </p> : null}
            </div>
            {showClose ? <button
    type="button"
    onClick={close}
    aria-label="Close panel"
    className="shrink-0 rounded-md p-1 text-[var(--muted)] transition-colors duration-[var(--motion-fast)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
  >
                <svg
    viewBox="0 0 24 24"
    className="size-4"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    aria-hidden="true"
  >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button> : null}
          </header> : null}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-[var(--drw-pad)]">
          {children}
        </div>
        {footer ? <footer className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-[var(--border)] p-4">
            {footer}
          </footer> : null}
      </div>
    </dialog>;
}
var stdin_default = Drawer;
export {
  Drawer,
  stdin_default as default
};
