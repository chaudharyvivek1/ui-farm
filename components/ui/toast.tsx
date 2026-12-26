'use client';

import * as React from 'react';

import {
  cx,
  vars,
  radiusOf,
  elevationOf,
  toPx,
  type Radius,
  type Elevation,
} from '@/lib/ui/props';

export type ToastTone = 'info' | 'success' | 'warning' | 'danger' | 'loading';

export type ToastPosition =
  | 'top-right'
  | 'top-center'
  | 'bottom-right'
  | 'bottom-center';

/** The one action a toast may carry, such as Undo. */
export type ToastAction = {
  label: string;
  onClick: () => void;
};

/* The two keyframes the toast needs. They live in the component, not in
   globals.css, so a copied file carries its own motion. */
const keyframes = `
@keyframes uif-toast-in {
  from { opacity: 0; transform: translateY(0.5rem); }
  to { opacity: 1; transform: none; }
}
@keyframes uif-toast-timer {
  from { transform: scaleX(1); }
  to { transform: scaleX(0); }
}
`;

const toneRing: Record<ToastTone, string> = {
  info: 'border-[var(--primary)]/30',
  success: 'border-[var(--success)]/30',
  warning: 'border-[var(--warning)]/30',
  danger: 'border-[var(--danger)]/30',
  loading: 'border-[var(--border)]',
};

const toneColor: Record<ToastTone, string> = {
  info: 'var(--primary)',
  success: 'var(--success)',
  warning: 'var(--warning)',
  danger: 'var(--danger)',
  loading: 'var(--muted)',
};

const toneIcon: Record<ToastTone, React.ReactNode> = {
  info: (
    <svg
      viewBox="0 0 24 24"
      className="size-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M12 11v6M12 7.5h.01" />
    </svg>
  ),
  success: (
    <svg
      viewBox="0 0 24 24"
      className="size-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m5 13 4 4L19 7" />
    </svg>
  ),
  warning: (
    <svg
      viewBox="0 0 24 24"
      className="size-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M12 7.5v6M12 16.5h.01" />
    </svg>
  ),
  danger: (
    <svg
      viewBox="0 0 24 24"
      className="size-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  ),
  loading: (
    <svg
      viewBox="0 0 24 24"
      className="size-3.5 animate-spin motion-reduce:animate-none"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" className="opacity-25" />
      <path d="M21 12a9 9 0 0 0-9-9" />
    </svg>
  ),
};

export interface ToastProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Bold first line. */
  title: string;
  /** Second line, one sentence. */
  description?: string;
  /** Colour and icon. `loading` stays open until it is closed. */
  tone?: ToastTone;
  /** Milliseconds before auto-dismiss. 0 keeps it open. */
  duration?: number;
  /** One action, such as Undo. */
  action?: ToastAction;
  /** Shows a close button. */
  dismissible?: boolean;
  /** Pauses the timer on hover and on keyboard focus. */
  pauseOnHover?: boolean;
  /** Called when the toast dismisses itself or the close button is pressed. */
  onClose?: () => void;
  /** Corner rounding: a token name or a number of pixels. */
  radius?: Radius | number;
  /** Shadow depth. */
  elevation?: Elevation;
  /** Width in pixels. */
  width?: number;
}

export function Toast({
  title,
  description,
  tone = 'info',
  duration = 5000,
  action,
  dismissible = true,
  pauseOnHover = true,
  onClose,
  radius = 'lg',
  elevation = 'md',
  width = 320,
  className = '',
  style,
  ...props
}: ToastProps) {
  const [paused, setPaused] = React.useState(false);
  const timed = duration > 0 && tone !== 'loading';

  /* Keep the latest onClose in a ref: the provider passes a fresh closure on
     every render, and a new dependency would restart the timer each time. */
  const closeRef = React.useRef(onClose);
  closeRef.current = onClose;

  React.useEffect(() => {
    if (!timed || paused) return;
    const timer = window.setTimeout(() => closeRef.current?.(), duration);
    return () => window.clearTimeout(timer);
  }, [timed, paused, duration]);

  return (
    <div
      role={tone === 'danger' ? 'alert' : 'status'}
      aria-live={tone === 'danger' ? 'assertive' : 'polite'}
      aria-atomic="true"
      onMouseEnter={() => pauseOnHover && setPaused(true)}
      onMouseLeave={() => pauseOnHover && setPaused(false)}
      onFocus={() => pauseOnHover && setPaused(true)}
      onBlur={() => pauseOnHover && setPaused(false)}
      className={cx(
        'pointer-events-auto relative flex w-[var(--toast-width)] max-w-full items-start gap-3 overflow-hidden',
        'rounded-[var(--toast-radius)] border bg-[var(--surface-raised)] p-3 shadow-[var(--toast-shadow)]',
        'animate-[uif-toast-in_var(--motion-base)_ease-out] motion-reduce:animate-none',
        toneRing[tone],
        className,
      )}
      style={vars({
        '--toast-radius': radiusOf(radius),
        '--toast-width': toPx(width),
        '--toast-shadow': elevationOf(elevation),
        '--toast-color': toneColor[tone],
        '--toast-duration': `${duration}ms`,
        ...(style as Record<string, string>),
      })}
      {...props}
    >
      <style>{keyframes}</style>
      <span
        aria-hidden="true"
        className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-[var(--toast-color)]"
        style={vars({ background: 'color-mix(in srgb, var(--toast-color) 16%, transparent)' })}
      >
        {toneIcon[tone]}
      </span>
      <div className="min-w-0 flex-1 space-y-0.5">
        <p className="break-words text-sm font-medium text-[var(--foreground)]">{title}</p>
        {description ? (
          <p className="break-words text-xs leading-relaxed text-[var(--muted)]">
            {description}
          </p>
        ) : null}
        {action ? (
          <button
            type="button"
            onClick={action.onClick}
            className="mt-1 rounded-sm text-xs font-medium text-[var(--primary)] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
          >
            {action.label}
          </button>
        ) : null}
      </div>
      {dismissible ? (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="-me-1 -mt-1 shrink-0 rounded-md p-1 text-[var(--muted)] transition-colors duration-[var(--motion-fast)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      ) : null}
      {timed ? (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-[var(--toast-color)] animate-[uif-toast-timer_var(--toast-duration)_linear_forwards] motion-reduce:animate-none"
          style={{ animationPlayState: paused ? 'paused' : 'running' }}
        />
      ) : null}
    </div>
  );
}

/* ---- provider + hook ---------------------------------------------------- */

/** Everything a caller may pass to `toast(...)`; the provider owns the id. */
export type ToastOptions = Omit<ToastProps, 'id' | 'onClose' | 'className' | 'style'>;

type ToastItem = { key: number; toast: ToastOptions };

const ToastContext = React.createContext<(toast: ToastOptions) => void>(() => {});

/** The call site: `const toast = useToast(); toast({ title: 'Saved' });` */
export const useToast = () => React.useContext(ToastContext);

const positionMap: Record<ToastPosition, string> = {
  'top-right': 'top-4 end-4 items-end',
  'top-center': 'top-4 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 items-center',
  'bottom-right': 'bottom-4 end-4 items-end',
  'bottom-center': 'bottom-4 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 items-center',
};

export interface ToastProviderProps {
  /** Your app. The stack renders beside it. */
  children?: React.ReactNode;
  /** Corner the stack sits in. */
  position?: ToastPosition;
  /** Visible toasts before the rest collapse into "+N more". */
  max?: number;
  /** Default auto-dismiss for every toast in the stack. */
  duration?: number;
  /** Pauses every timer on hover and on focus. */
  pauseOnHover?: boolean;
  /** Default for the close button. */
  dismissible?: boolean;
  /** Default corner rounding. */
  radius?: Radius | number;
  /** Default shadow depth. */
  elevation?: Elevation;
  /** Default width in pixels. */
  width?: number;
  className?: string;
}

export function ToastProvider({
  children,
  position = 'bottom-right',
  max = 3,
  duration = 5000,
  pauseOnHover = true,
  dismissible = true,
  radius = 'lg',
  elevation = 'md',
  width = 320,
  className = '',
}: ToastProviderProps) {
  const [items, setItems] = React.useState<ToastItem[]>([]);
  const counter = React.useRef(0);

  const push = React.useCallback((toast: ToastOptions) => {
    counter.current += 1;
    const item: ToastItem = { key: counter.current, toast };
    setItems((list) => [...list, item]);
  }, []);

  const drop = React.useCallback((key: number) => {
    setItems((list) => list.filter((entry) => entry.key !== key));
  }, []);

  const visible = items.slice(-Math.max(1, max));
  const hidden = items.length - visible.length;

  return (
    <ToastContext.Provider value={push}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        className={cx(
          'pointer-events-none fixed z-[60] flex max-w-[calc(100vw-2rem)] flex-col gap-2',
          positionMap[position],
          className,
        )}
      >
        {hidden > 0 ? (
          <span className="pointer-events-auto rounded-full border border-[var(--border)] bg-[var(--surface-raised)] px-2.5 py-0.5 text-xs text-[var(--muted)]">
            +{hidden} more
          </span>
        ) : null}
        {visible.map((item) => (
          <Toast
            key={item.key}
            {...item.toast}
            duration={item.toast.duration ?? duration}
            pauseOnHover={item.toast.pauseOnHover ?? pauseOnHover}
            dismissible={item.toast.dismissible ?? dismissible}
            radius={item.toast.radius ?? radius}
            elevation={item.toast.elevation ?? elevation}
            width={item.toast.width ?? width}
            onClose={() => drop(item.key)}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export default Toast;
