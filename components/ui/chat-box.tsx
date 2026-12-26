'use client';

import * as React from 'react';

import { cx, vars, radiusOf, type Radius } from '@/lib/ui/props';
import { MessageBubble } from './message-bubble';

export type ChatMessage = {
  id: string;
  authorId: string;
  authorName?: string;
  avatar?: string;
  content: string;
  /** Already formatted, e.g. '10:42'. */
  time?: string;
  status?: 'sending' | 'sent' | 'failed';
  attachments?: { name: string; url: string; size?: number }[];
};

export type ChatBoxProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> & {
  /** The conversation. */
  messages?: ChatMessage[];
  /** Called with the composer text. */
  onSend?: (text: string) => void;
  /** Called with chosen files. */
  onAttach?: (files: File[]) => void;
  /** Author id treated as the current user. */
  me?: string;
  /** Shows the typing indicator. */
  typing?: boolean;
  /** Indicator text. */
  typingLabel?: string;
  /** Composer placeholder. */
  placeholder?: string;
  /** Slot above the list. */
  header?: React.ReactNode;
  /** Panel height. A number is pixels. */
  height?: number | string;
  /** Panel corner rounding. */
  radius?: Radius;
  /** Composer character cap, with a counter. */
  maxLength?: number;
  /** Read-only view of the thread. */
  disabled?: boolean;
  /** Shown when there are no messages. */
  emptyState?: React.ReactNode;
};

export function ChatBox({
  messages = [],
  onSend,
  onAttach,
  me = 'me',
  typing = false,
  typingLabel = 'Typing...',
  placeholder = 'Write a message...',
  header,
  height = 480,
  radius = 'lg',
  maxLength = 2000,
  disabled = false,
  emptyState,
  className = '',
  style,
  ...props
}: ChatBoxProps) {
  const [draft, setDraft] = React.useState('');
  const [pinned, setPinned] = React.useState(true);
  const listRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLTextAreaElement>(null);

  /* Stay pinned to the bottom, but never yank the user while they are
     reading history. */
  React.useEffect(() => {
    if (!pinned) return;
    const list = listRef.current;
    if (!list) return;
    list.scrollTo({ top: list.scrollHeight, behavior: 'auto' });
  }, [messages.length, typing, pinned]);

  /* The composer grows with the text, up to the cap, then scrolls. */
  const resize = () => {
    const input = inputRef.current;
    if (!input) return;
    input.style.height = 'auto';
    input.style.height = `${Math.min(input.scrollHeight, 128)}px`;
  };

  const send = () => {
    const text = draft.trim();
    if (!text || disabled) return;
    onSend?.(text);
    setDraft('');
    setPinned(true);
    if (inputRef.current) inputRef.current.style.height = 'auto';
  };

  const jumpToLatest = () => {
    setPinned(true);
    const list = listRef.current;
    if (list) list.scrollTo({ top: list.scrollHeight, behavior: 'smooth' });
  };

  const nearCap = draft.length > maxLength * 0.8;

  return (
    <div
      className={cx(
        'flex h-[var(--cb-height)] flex-col overflow-hidden rounded-[var(--cb-radius)] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-sm)]',
        className,
      )}
      style={vars({
        '--cb-height': typeof height === 'number' ? `${height}px` : height,
        '--cb-radius': radiusOf(radius),
        ...(style as Record<string, string>),
      })}
      {...props}
    >
      {header ? (
        <header className="flex shrink-0 items-center gap-3 border-b border-[var(--border)] px-4 py-3">
          {header}
        </header>
      ) : null}

      <div
        ref={listRef}
        role="log"
        aria-live="polite"
        aria-label="Conversation"
        onScroll={(event) => {
          const list = event.currentTarget;
          setPinned(list.scrollHeight - list.scrollTop - list.clientHeight < 48);
        }}
        className="relative min-h-0 flex-1 space-y-3 overflow-y-auto p-4"
      >
        {messages.length === 0
          ? (emptyState ?? (
              <p className="grid h-full place-items-center text-sm text-[var(--muted)]">
                No messages yet. Say hello.
              </p>
            ))
          : null}

        {messages.map((message, i) => {
          const mine = message.authorId === me;
          const previous = messages[i - 1];
          const next = messages[i + 1];
          const startsRun = !previous || previous.authorId !== message.authorId;
          const endsRun = !next || next.authorId !== message.authorId;

          return (
            <MessageBubble
              key={message.id}
              side={mine ? 'outgoing' : 'incoming'}
              content={message.content}
              author={message.authorName}
              avatar={!mine && endsRun ? message.avatar : undefined}
              showAuthor={!mine && startsRun && Boolean(message.authorName)}
              time={message.time}
              status={message.status}
              attachments={message.attachments}
              tail={endsRun}
            />
          );
        })}

        {typing ? (
          <p
            aria-live="polite"
            className="flex items-center gap-1.5 text-xs text-[var(--muted)]"
          >
            <span className="flex gap-0.5" aria-hidden="true">
              {[0, 150, 300].map((delay) => (
                <span
                  key={delay}
                  className="size-1.5 animate-bounce rounded-full bg-[var(--muted)] motion-reduce:animate-none"
                  style={{ animationDelay: `${delay}ms` }}
                />
              ))}
            </span>
            {typingLabel}
          </p>
        ) : null}
      </div>

      {!pinned && messages.length > 0 ? (
        <button
          type="button"
          onClick={jumpToLatest}
          className="mx-auto my-2 shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface-raised)] px-3 py-1 text-xs text-[var(--foreground)] shadow-[var(--shadow-md)] transition-colors duration-150 hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
        >
          Jump to latest
        </button>
      ) : null}

      {disabled ? (
        <p className="shrink-0 border-t border-[var(--border)] px-4 py-3 text-xs text-[var(--muted)]">
          This conversation is read-only.
        </p>
      ) : (
        <div className="shrink-0 border-t border-[var(--border)] p-3">
          <div className="flex items-end gap-2">
            {onAttach ? (
              <label className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-[var(--muted)] transition-colors duration-150 hover:bg-[var(--surface-muted)] focus-within:ring-2 focus-within:ring-[var(--ring)]">
                <span className="sr-only">Attach files</span>
                <input
                  type="file"
                  multiple
                  className="sr-only"
                  onChange={(event) => {
                    const files = event.target.files;
                    if (files?.length) onAttach(Array.from(files));
                    event.target.value = '';
                  }}
                />
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-4"
                >
                  <path d="M21 12.5 12.6 21a5 5 0 0 1-7-7l8-8a3.5 3.5 0 0 1 5 5l-8 8a2 2 0 0 1-3-3l7.5-7.5" />
                </svg>
              </label>
            ) : null}

            <textarea
              ref={inputRef}
              value={draft}
              rows={1}
              maxLength={maxLength}
              disabled={disabled}
              aria-label={placeholder}
              placeholder={placeholder}
              onChange={(event) => {
                setDraft(event.target.value);
                resize();
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey) {
                  event.preventDefault();
                  send();
                }
              }}
              className="max-h-32 min-h-9 flex-1 resize-none rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
            />

            <button
              type="button"
              onClick={send}
              disabled={!draft.trim()}
              aria-label="Send message"
              className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:pointer-events-none disabled:opacity-40"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4 rtl:rotate-180"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>

          {nearCap ? (
            <p className="mt-1 text-end text-[10px] tabular-nums text-[var(--muted)]">
              {draft.length} / {maxLength}
            </p>
          ) : null}
        </div>
      )}
    </div>
  );
}

export default ChatBox;
