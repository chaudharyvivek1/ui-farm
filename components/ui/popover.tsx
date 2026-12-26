'use client';

import * as React from 'react';

import {
  cx,
  vars,
  radiusOf,
  padOf,
  elevationOf,
  toPx,
  type Radius,
  type Padding,
  type Elevation,
} from '@/lib/ui/props';

export type PopoverSide = 'top' | 'bottom' | 'left' | 'right';
export type PopoverAlign = 'start' | 'center' | 'end';

/** The props the popover adds to the trigger it is handed. */
export type PopoverTriggerProps = React.HTMLAttributes<HTMLElement> & {
  ref?: React.Ref<HTMLElement>;
};

export interface PopoverProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** The element that opens the panel. It is wrapped, never copied. */
  trigger: React.ReactElement<PopoverTriggerProps>;
  /** Panel content. */
  children?: React.ReactNode;
  /** Controlled open state. */
  open?: boolean;
  /** Uncontrolled starting state. */
  defaultOpen?: boolean;
  /** Called on open and close. */
  onOpenChange?: (open: boolean) => void;
  /** Preferred placement; flips when there is no room. */
  side?: PopoverSide;
  /** Alignment against the trigger. */
  align?: PopoverAlign;
  /** Gap in pixels between the trigger and the panel. */
  offset?: number;
  /** Draws a pointer towards the trigger. */
  arrow?: boolean;
  /** Panel width. Defaults to the content width. */
  width?: number | string;
  /** Closes on an outside pointerdown. */
  closeOnOutside?: boolean;
  /** Traps focus and renders a scrim. */
  modal?: boolean;
  /** Accessible name for the panel. */
  label?: string;
  /** Corner rounding: a token name or a number of pixels. */
  radius?: Radius | number;
  /** Panel padding: a token name or a number of pixels. */
  padding?: Padding | number;
  /** Shadow depth. */
  elevation?: Elevation;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Popover({
  trigger,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  side = 'bottom',
  align = 'center',
  offset = 8,
  arrow = false,
  width,
  closeOnOutside = true,
  modal = false,
  label,
  radius = 'lg',
  padding = 'sm',
  elevation = 'md',
  className = '',
  style,
  ...props
}: PopoverProps) {
  const [inner, setInner] = React.useState(defaultOpen);
  const isOpen = open ?? inner;
  const [placed, setPlaced] = React.useState<PopoverSide>(side);

  const wrapRef = React.useRef<HTMLSpanElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLElement | null>(null);
  const panelId = React.useId();

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (open === undefined) setInner(next);
      onOpenChange?.(next);
    },
    [open, onOpenChange],
  );

  /* Keep the preferred side in sync, then flip it once the panel has been
     measured and turns out to be off screen. */
  React.useEffect(() => {
    setPlaced(side);
  }, [side]);

  React.useEffect(() => {
    if (!isOpen) return;
    /* Once flipped, leave it: re-measuring the flipped panel would flip it back
       and the two states would fight each other forever. */
    if (placed !== side) return;
    const panel = panelRef.current;
    if (!panel) return;

    const rect = panel.getBoundingClientRect();
    const room = {
      top: rect.top,
      bottom: window.innerHeight - rect.bottom,
      left: rect.left,
      right: window.innerWidth - rect.right,
    };
    const needs = { horizontal: rect.width + offset, vertical: rect.height + offset };

    let next = side;
    if (side === 'bottom' && room.bottom < 0 && room.top > needs.vertical) next = 'top';
    else if (side === 'top' && room.top < 0 && room.bottom > needs.vertical) next = 'bottom';
    else if (side === 'right' && room.right < 0 && room.left > needs.horizontal) next = 'left';
    else if (side === 'left' && room.left < 0 && room.right > needs.horizontal) next = 'right';

    if (next !== placed) setPlaced(next);
  }, [isOpen, side, align, offset, width, placed]);

  /* Outside click, Escape, and the modal focus trap. */
  React.useEffect(() => {
    if (!isOpen) return;

    function onPointerDown(event: PointerEvent) {
      if (!closeOnOutside) return;
      if (wrapRef.current?.contains(event.target as Node)) return;
      setOpen(false);
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.stopPropagation();
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (!modal || event.key !== 'Tab') return;

      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(FOCUSABLE),
      ).filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || active === panel)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeOnOutside, modal, setOpen]);

  /* Modal panels take focus on open and hand it back on close. */
  React.useEffect(() => {
    if (!isOpen || !modal) return;
    const panel = panelRef.current;
    if (!panel) return;
    const previous = document.activeElement as HTMLElement | null;
    const first = panel.querySelector<HTMLElement>(FOCUSABLE);
    (first ?? panel).focus();
    return () => {
      if (previous && typeof previous.focus === 'function') previous.focus();
    };
  }, [isOpen, modal]);

  const cloned = React.cloneElement(trigger, {
    'aria-haspopup': 'dialog',
    'aria-expanded': isOpen,
    'aria-controls': isOpen ? panelId : undefined,
    ref: (node: HTMLElement | null) => {
      triggerRef.current = node;
    },
    onClick: (event: React.MouseEvent<HTMLElement>) => {
      trigger.props.onClick?.(event);
      setOpen(!isOpen);
    },
  });

  /* Placement is written as offsets so the class string stays fixed. */
  const placement: React.CSSProperties = {};
  if (placed === 'top') placement.bottom = '100%';
  if (placed === 'bottom') placement.top = '100%';
  if (placed === 'left') placement.right = '100%';
  if (placed === 'right') placement.left = '100%';

  const horizontal = placed === 'top' || placed === 'bottom';
  if (horizontal) {
    if (align === 'start') placement.insetInlineStart = 0;
    if (align === 'center') {
      placement.insetInlineStart = '50%';
      placement.transform = 'translateX(-50%)';
    }
    if (align === 'end') placement.insetInlineEnd = 0;
    if (placed === 'bottom') placement.marginTop = offset;
    if (placed === 'top') placement.marginBottom = offset;
  } else {
    if (align === 'start') placement.top = 0;
    if (align === 'center') {
      placement.top = '50%';
      placement.transform = 'translateY(-50%)';
    }
    if (align === 'end') placement.bottom = 0;
    if (placed === 'right') placement.marginInlineStart = offset;
    if (placed === 'left') placement.marginInlineEnd = offset;
  }

  return (
    <span
      ref={wrapRef}
      className={cx('relative inline-flex', className)}
      style={style}
      {...props}
    >
      {cloned}
      {isOpen ? (
        <>
          {modal ? (
            <span
              aria-hidden="true"
              className="fixed inset-0 z-40 bg-[var(--overlay)]"
              onClick={() => closeOnOutside && setOpen(false)}
            />
          ) : null}
          <div
            ref={panelRef}
            id={panelId}
            role="dialog"
            aria-modal={modal || undefined}
            aria-label={label}
            tabIndex={-1}
            className={cx(
              'absolute z-50 flex flex-col rounded-[var(--pop-radius)] border border-[var(--border)]',
              'bg-[var(--surface-raised)] p-[var(--pop-pad)] shadow-[var(--pop-shadow)]',
              'w-[var(--pop-width)] max-w-[min(100vw-2rem,100%)] focus:outline-none',
            )}
            style={{
              ...placement,
              ...vars({
                '--pop-radius': radiusOf(radius),
                '--pop-pad': padOf(padding),
                '--pop-shadow': elevationOf(elevation),
                '--pop-width': width === undefined ? 'max-content' : toPx(width),
              }),
            }}
          >
            {arrow ? (
              <span
                aria-hidden="true"
                className={cx(
                  'absolute size-2 rotate-45 border-[var(--border)] bg-[var(--surface-raised)]',
                  placed === 'bottom' && '-top-1 start-1/2 -translate-x-1/2 border-s border-t rtl:translate-x-1/2',
                  placed === 'top' && '-bottom-1 start-1/2 -translate-x-1/2 border-e border-b rtl:translate-x-1/2',
                  placed === 'right' && '-start-1 top-1/2 -translate-y-1/2 border-s border-b',
                  placed === 'left' && '-end-1 top-1/2 -translate-y-1/2 border-t border-e',
                )}
              />
            ) : null}
            {children}
          </div>
        </>
      ) : null}
    </span>
  );
}

export default Popover;
