'use client';

import * as React from 'react';

import { cx, vars, radiusOf, type Radius } from '@/lib/ui/props';

export interface DialogProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

type DialogContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  titleId: string;
};

const DialogContext = React.createContext<DialogContextValue | null>(null);

export function Dialog({
  open,
  defaultOpen = false,
  onOpenChange,
  children,
}: DialogProps) {
  const [internal, setInternal] = React.useState(defaultOpen);
  const titleId = React.useId();
  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : internal;

  // Stable identity: consumers put setOpen in effect dependencies, and a new
  // function on every render would re-run their effects (and steal focus).
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!isControlled) setInternal(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  const contextValue = React.useMemo(
    () => ({ open: isOpen, setOpen, titleId }),
    [isOpen, setOpen, titleId],
  );

  React.useEffect(() => {
    if (!isOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = original;
    };
  }, [isOpen]);

  return (
    <DialogContext.Provider value={contextValue}>
      {children}
    </DialogContext.Provider>
  );
}

export function DialogTrigger({
  className = '',
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const context = React.useContext(DialogContext);
  return (
    <button
      type="button"
      onClick={() => context?.setOpen(true)}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
}

export interface DialogContentProps
  extends Omit<React.DialogHTMLAttributes<HTMLDialogElement>, 'open'> {
  /** Clicking the backdrop closes the dialog (default true). */
  dismissOnBackdrop?: boolean;
  /** Corner rounding: a token name or a number of pixels. */
  radius?: Radius | number;
}

/**
 * The panel is a native <dialog>, opened with showModal(). The browser puts it
 * in the top layer, traps focus inside it, closes it on Escape and returns
 * focus to the trigger — none of which needs a hand-written backdrop, focus
 * loop or key listener. The scrim is ::backdrop, painted with --overlay.
 */
export function DialogContent({
  dismissOnBackdrop = true,
  radius = 'xl',
  className = '',
  style,
  children,
  onClick,
  onCancel,
  ...props
}: DialogContentProps) {
  const context = React.useContext(DialogContext);
  const open = context?.open ?? false;
  const setOpen = context?.setOpen;
  const dialogRef = React.useRef<HTMLDialogElement>(null);

  React.useEffect(() => {
    const element = dialogRef.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);

  // Focus the panel itself, so a screen reader announces the dialog title
  // rather than the first button inside it.
  React.useEffect(() => {
    if (open) dialogRef.current?.focus();
  }, [open]);

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={context?.titleId}
      tabIndex={-1}
      onCancel={(event) => {
        event.preventDefault();
        setOpen?.(false);
      }}
      onClick={(event) => {
        // A click whose target is the dialog itself landed on the backdrop:
        // the panel is the dialog's own box, so anything inside it targets a
        // child instead.
        onClick?.(event);
        if (event.target === event.currentTarget && dismissOnBackdrop) {
          setOpen?.(false);
        }
      }}
      className={cx(
        'fixed inset-0 z-50 m-auto w-[calc(100%_-_2rem)] max-w-lg rounded-[var(--dialog-radius)] border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--foreground)] shadow-lg backdrop:bg-[var(--overlay)] backdrop:backdrop-blur-sm focus:outline-none',
        className,
      )}
      style={vars({
        '--dialog-radius': radiusOf(radius),
        ...(style as Record<string, string>),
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
    </dialog>
  );
}

export function DialogHeader({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('mb-4 space-y-1.5 pr-8', className)} {...props} />;
}

export function DialogTitle({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  const context = React.useContext(DialogContext);
  return (
    <h2
      id={context?.titleId}
      className={cx('text-xl font-bold tracking-tight', className)}
      {...props}
    />
  );
}

export function DialogDescription({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cx('text-sm leading-relaxed text-[var(--muted)]', className)}
      {...props}
    />
  );
}

export function DialogFooter({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cx('mt-6 flex flex-wrap justify-end gap-3', className)}
      {...props}
    />
  );
}

export function DialogClose({
  className = '',
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const context = React.useContext(DialogContext);
  return (
    <button
      type="button"
      onClick={() => context?.setOpen(false)}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
}

export default Dialog;
