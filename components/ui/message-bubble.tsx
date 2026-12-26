import * as React from 'react';

import { cx } from '@/lib/ui/props';

export type Attachment = {
  name: string;
  url: string;
  size?: number;
};

export type MessageBubbleSide = 'incoming' | 'outgoing' | 'system';

export type MessageBubbleStatus = 'sending' | 'sent' | 'failed';

export type MessageBubbleProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Message text. Rendered as text, never as HTML. */
  content: string;
  /** Sender name, shown in group threads. */
  author?: string;
  /** Avatar image URL. */
  avatar?: string;
  /** Which side and colour. */
  side?: MessageBubbleSide;
  /** Pre-formatted timestamp, e.g. '10:42'. */
  time?: string;
  /** Delivery state. */
  status?: MessageBubbleStatus;
  /** Files sent with the message. */
  attachments?: Attachment[];
  /** Prints the author name above the bubble. */
  showAuthor?: boolean;
  /** Rounded corner on the sender's side. */
  tail?: boolean;
};

const sizeLabel = (bytes?: number) => {
  if (!bytes) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export function MessageBubble({
  content,
  author,
  avatar,
  side = 'incoming',
  time,
  status,
  attachments,
  showAuthor = false,
  tail = true,
  className = '',
  ...props
}: MessageBubbleProps) {
  if (side === 'system') {
    return (
      <div className={cx('my-2 text-center', className)} {...props}>
        <p className="inline-block rounded-full bg-[var(--surface-muted)] px-3 py-1 text-xs text-[var(--muted)]">
          {content}
        </p>
      </div>
    );
  }

  const mine = side === 'outgoing';

  return (
    <div
      className={cx('flex items-end gap-2', mine && 'flex-row-reverse', className)}
      {...props}
    >
      {!mine && avatar ? (
        <img
          src={avatar}
          alt=""
          aria-hidden="true"
          className="size-7 shrink-0 rounded-full object-cover"
        />
      ) : null}

      <div className={cx('max-w-[78%] min-w-0 space-y-1', mine && 'text-end')}>
        {showAuthor && !mine && author ? (
          <p className="text-[11px] font-medium text-[var(--muted)]">{author}</p>
        ) : null}

        <div
          className={cx(
            'inline-block break-words rounded-2xl px-3 py-2 text-start text-sm leading-relaxed',
            mine
              ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
              : 'bg-[var(--surface-muted)] text-[var(--foreground)]',
            tail && (mine ? 'rounded-br-sm' : 'rounded-bl-sm'),
          )}
        >
          {content}
        </div>

        {attachments?.length ? (
          <ul className="space-y-1">
            {attachments.map((attachment) => (
              <li key={attachment.url}>
                <a
                  href={attachment.url}
                  className="text-xs text-[var(--primary)] underline underline-offset-2 break-words focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                >
                  {attachment.name}
                </a>
                {attachment.size ? (
                  <span className="ms-1 text-[10px] text-[var(--muted)]">
                    {sizeLabel(attachment.size)}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        ) : null}

        {time || status ? (
          <p className="flex items-center gap-1.5 text-[10px] text-[var(--muted)]">
            {time}
            {status === 'sending' ? <span>sending</span> : null}
            {status === 'sent' ? <span>sent</span> : null}
            {status === 'failed' ? (
              <span className="text-[var(--danger)]">not delivered</span>
            ) : null}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export default MessageBubble;
