/**
 * dialog — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
import { cx, vars, radiusOf } from "@/lib/ui/props";
const DialogContext = React.createContext(null);
function Dialog({
  open,
  defaultOpen = false,
  onOpenChange,
  children
}) {
  const [internal, setInternal] = React.useState(defaultOpen);
  const titleId = React.useId();
  const isControlled = open !== void 0;
  const isOpen = isControlled ? open : internal;
  const setOpen = React.useCallback(
    (next) => {
      if (!isControlled) setInternal(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange]
  );
  const contextValue = React.useMemo(
    () => ({ open: isOpen, setOpen, titleId }),
    [isOpen, setOpen, titleId]
  );
  React.useEffect(() => {
    if (!isOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [isOpen]);
  return <DialogContext.Provider value={contextValue}>
      {children}
    </DialogContext.Provider>;
}
function DialogTrigger({
  className = "",
  children,
  ...props
}) {
  const context = React.useContext(DialogContext);
  return <button
    type="button"
    onClick={() => context?.setOpen(true)}
    className={className}
    {...props}
  >
      {children}
    </button>;
}
function DialogContent({
  dismissOnBackdrop = true,
  radius = "xl",
  className = "",
  style,
  children,
  onClick,
  onCancel,
  ...props
}) {
  const context = React.useContext(DialogContext);
  const open = context?.open ?? false;
  const setOpen = context?.setOpen;
  const dialogRef = React.useRef(null);
  React.useEffect(() => {
    const element = dialogRef.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);
  React.useEffect(() => {
    if (open) dialogRef.current?.focus();
  }, [open]);
  if (!open) return null;
  return <dialog
    ref={dialogRef}
    aria-labelledby={context?.titleId}
    tabIndex={-1}
    onCancel={(event) => {
      event.preventDefault();
      setOpen?.(false);
    }}
    onClick={(event) => {
      onClick?.(event);
      if (event.target === event.currentTarget && dismissOnBackdrop) {
        setOpen?.(false);
      }
    }}
    className={cx(
      "fixed inset-0 z-50 m-auto w-[calc(100%_-_2rem)] max-w-lg rounded-[var(--dialog-radius)] border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--foreground)] shadow-lg backdrop:bg-[var(--overlay)] backdrop:backdrop-blur-sm focus:outline-none",
      className
    )}
    style={vars({
      "--dialog-radius": radiusOf(radius),
      ...style
    })}
    {...props}
  >
      <button
    type="button"
    onClick={() => context?.setOpen(false)}
    aria-label="Close dialog"
    className="absolute right-4 top-4 rounded-full p-1.5 text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
  >
        <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    className="size-4"
  >
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
      {children}
    </dialog>;
}
function DialogHeader({
  className = "",
  ...props
}) {
  return <div className={cx("mb-4 space-y-1.5 pr-8", className)} {...props} />;
}
function DialogTitle({
  className = "",
  ...props
}) {
  const context = React.useContext(DialogContext);
  return <h2
    id={context?.titleId}
    className={cx("text-xl font-bold tracking-tight", className)}
    {...props}
  />;
}
function DialogDescription({
  className = "",
  ...props
}) {
  return <p
    className={cx("text-sm leading-relaxed text-[var(--muted)]", className)}
    {...props}
  />;
}
function DialogFooter({
  className = "",
  ...props
}) {
  return <div
    className={cx("mt-6 flex flex-wrap justify-end gap-3", className)}
    {...props}
  />;
}
function DialogClose({
  className = "",
  children,
  ...props
}) {
  const context = React.useContext(DialogContext);
  return <button
    type="button"
    onClick={() => context?.setOpen(false)}
    className={className}
    {...props}
  >
      {children}
    </button>;
}
var stdin_default = Dialog;
export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  stdin_default as default
};
