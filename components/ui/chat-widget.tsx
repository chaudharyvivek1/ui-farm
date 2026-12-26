'use client';

import * as React from 'react';

import { cx, vars } from '@/lib/ui/props';

export type ChatWidgetProps = {
  /** Panel content, usually a Chat Box. */
  children?: React.ReactNode;
  /** Panel header. */
  title?: string;
  /** Header second line. */
  subtitle?: string;
  /** Which corner. */
  position?: 'bottom-right' | 'bottom-left';
  /** Controlled open state. */
  open?: boolean;
  /** Open on first render. */
  defaultOpen?: boolean;
  /** Called on toggle. */
  onOpenChange?: (open: boolean) => void;
  /** Badge count on the launcher. */
  unread?: number;
  /** Message card text, shown after a delay. */
  teaser?: string;
  /** Milliseconds before the teaser shows. */
  teaserDelay?: number;
  /** Panel size: 340, 380 or 420 px wide. */
  size?: 'sm' | 'md' | 'lg';
  /** Round launcher, or a wide launcher with a label. */
  variant?: 'bubble' | 'pill';
  /** Appended last. */
  className?: string;
};

const widthMap: Record<'sm' | 'md' | 'lg', string> = {
  sm: '340px',
  md: '380px',
  lg: '420px',
};

export function ChatWidget({
  children,
  title = 'Chat with us',
  subtitle,
  position = 'bottom-right',
  open,
  defaultOpen = false,
  onOpenChange,
  unread = 0,
  teaser,
  teaserDelay = 4000,
  size = 'md',
  variant = 'bubble',
  className = '',
}: ChatWidgetProps) {
  const [inner, setInner] = React.useState(defaultOpen);
  const [showTeaser, setShowTeaser] = React.useState(false);
  const isOpen = open ?? inner;

  const panelRef = React.useRef<HTMLDivElement>(null);
  const launcherRef = React.useRef<HTMLButtonElement>(null);
  const wasOpen = React.useRef(isOpen);
  const panelId = React.useId();

  const set = (next: boolean) => {
    if (open === undefined) setInner(next);
    onOpenChange?.(next);
    if (next) setShowTeaser(false);
  };

  /* Focus moves into the panel when it opens and back to the launcher
     when it closes, so keyboard users are never stranded. */
  React.useEffect(() => {
    if (isOpen && !wasOpen.current) panelRef.current?.focus();
    if (!isOpen && wasOpen.current) launcherRef.current?.focus();
    wasOpen.current = isOpen;
  }, [isOpen]);

  React.useEffect(() => {
    if (!teaser || isOpen) return;
    const timer = window.setTimeout(() => setShowTeaser(true), teaserDelay);
    return () => window.clearTimeout(timer);
  }, [teaser, teaserDelay, isOpen]);

  const badge = unread > 9 ? '9+' : String(unread);

  return (
    <div
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isOpen) {
          event.stopPropagation();
          set(false);
        }
      }}
      className={cx(
        'fixed bottom-4 z-50 flex flex-col gap-3',
        position === 'bottom-left' ? 'start-4 items-start' : 'end-4 items-end',
        className,
      )}
      style={vars({ '--cw-width': widthMap[size] })}
    >
      {isOpen ? (
        <div
          id={panelId}
          ref={panelRef}
          role="dialog"
          aria-label={title}
          tabIndex={-1}
          className="flex h-[520px] max-h-[calc(100dvh-2rem)] w-[var(--cw-width)] flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-lg)] focus-visible:outline-none max-sm:fixed max-sm:inset-0 max-sm:h-full max-sm:max-h-none max-sm:w-full max-sm:rounded-none"
        >
          <header className="flex shrink-0 items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3">
            <div className="min-w-0 space-y-0.5">
              <p className="truncate text-sm font-semibold text-[var(--foreground)]">
                {title}
              </p>
              {subtitle ? (
                <p className="truncate text-xs text-[var(--muted)]">{subtitle}</p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => set(false)}
              aria-label="Close chat"
              className="grid size-8 shrink-0 place-items-center rounded-full text-[var(--muted)] transition-colors duration-150 hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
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
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </header>

          <div className="min-h-0 flex-1">{children}</div>
        </div>
      ) : null}

      {showTeaser && !isOpen ? (
        <div className="max-w-[260px] rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-raised)] p-3 shadow-[var(--shadow-lg)]">
          <p className="text-sm text-[var(--foreground)]">{teaser}</p>
          <div className="mt-2 flex items-center gap-2">
            <button
              type="button"
              onClick={() => set(true)}
              className="rounded-full bg-[var(--primary)] px-3 py-1 text-xs font-medium text-[var(--primary-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
            >
              Open chat
            </button>
            <button
              type="button"
              onClick={() => setShowTeaser(false)}
              className="rounded-full px-3 py-1 text-xs text-[var(--muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
            >
              Dismiss
            </button>
          </div>
        </div>
      ) : null}

      <button
        ref={launcherRef}
        type="button"
        onClick={() => set(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={
          isOpen
            ? 'Close chat'
            : unread > 0
              ? `Open chat, ${unread} unread message${unread === 1 ? '' : 's'}`
              : 'Open chat'
        }
        className={cx(
          'relative inline-flex items-center gap-2 bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[var(--shadow-lg)] transition-transform duration-150 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]',
          variant === 'pill' ? 'h-12 rounded-full px-4 text-sm font-medium' : 'size-14 justify-center rounded-full',
        )}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          {isOpen ? (
            <path d="M6 6l12 12M18 6 6 18" />
          ) : (
            <path d="M21 12a8 8 0 0 1-8 8H8l-5 3 1.5-5.5A8 8 0 1 1 21 12Z" />
          )}
        </svg>
        {variant === 'pill' ? <span>Chat with us</span> : null}
        {unread > 0 && !isOpen ? (
          <span
            aria-hidden="true"
            className="absolute -top-1 -end-1 grid min-w-5 place-items-center rounded-full bg-[var(--danger)] px-1 text-[10px] font-semibold leading-5 text-[var(--primary-foreground)]"
          >
            {badge}
          </span>
        ) : null}
      </button>
    </div>
  );
}

export default ChatWidget;
