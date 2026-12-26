import { CommonModule } from '@angular/common';
import { Component, computed, input } from '@angular/core';

export type Attachment = {
  name: string;
  url: string;
  size?: number;
};

export type MessageBubbleSide = 'incoming' | 'outgoing' | 'system';

export type MessageBubbleStatus = 'sending' | 'sent' | 'failed';

const sizeLabel = (bytes?: number) => {
  if (!bytes) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

@Component({
  selector: 'uif-message-bubble',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (side() === 'system') {
      <div class="my-2 text-center" [class]="extraClass()">
        <p class="inline-block rounded-full bg-[var(--surface-muted)] px-3 py-1 text-xs text-[var(--muted)]">
          {{ content() }}
        </p>
      </div>
    } @else {
      <div [class]="rowClasses()">
        @if (!mine() && avatar()) {
          <img
            [src]="avatar()"
            alt=""
            aria-hidden="true"
            class="size-7 shrink-0 rounded-full object-cover"
          />
        }

        <div [class]="stackClasses()">
          @if (showAuthor() && !mine() && author()) {
            <p class="text-[11px] font-medium text-[var(--muted)]">{{ author() }}</p>
          }

          <div [class]="bubbleClasses()">{{ content() }}</div>

          @if (attachments().length > 0) {
            <ul class="space-y-1">
              @for (attachment of attachments(); track attachment.url) {
                <li>
                  <a
                    [href]="attachment.url"
                    class="text-xs text-[var(--primary)] underline underline-offset-2 break-words focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                  >
                    {{ attachment.name }}
                  </a>
                  @if (attachment.size) {
                    <span class="ms-1 text-[10px] text-[var(--muted)]">
                      {{ sizeOf(attachment.size) }}
                    </span>
                  }
                </li>
              }
            </ul>
          }

          @if (time() || status()) {
            <p class="flex items-center gap-1.5 text-[10px] text-[var(--muted)]">
              {{ time() }}
              @switch (status()) {
                @case ('sending') {
                  <span>sending</span>
                }
                @case ('sent') {
                  <span>sent</span>
                }
                @case ('failed') {
                  <span class="text-[var(--danger)]">failed, retry</span>
                }
              }
            </p>
          }
        </div>
      </div>
    }
  `,
})
export class MessageBubbleComponent {
  /** Message text. Rendered as text, never as HTML. */
  readonly content = input.required<string>();
  /** Sender name, shown in group threads. */
  readonly author = input('');
  /** Avatar image URL. */
  readonly avatar = input('');
  /** Which side and colour. */
  readonly side = input<MessageBubbleSide>('incoming');
  /** Pre-formatted timestamp, e.g. '10:42'. */
  readonly time = input('');
  /** Delivery state. */
  readonly status = input<MessageBubbleStatus | undefined>(undefined);
  /** Files sent with the message. */
  readonly attachments = input<Attachment[]>([]);
  /** Prints the author name above the bubble. */
  readonly showAuthor = input(false);
  /** Rounded corner on the sender's side. */
  readonly tail = input(true);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly mine = computed(() => this.side() === 'outgoing');

  readonly rowClasses = computed(() =>
    ['flex items-end gap-2', this.mine() ? 'flex-row-reverse' : '', this.extraClass()]
      .filter(Boolean)
      .join(' '),
  );

  readonly stackClasses = computed(() =>
    ['max-w-[78%] min-w-0 space-y-1', this.mine() ? 'text-end' : ''].filter(Boolean).join(' '),
  );

  readonly bubbleClasses = computed(() =>
    [
      'inline-block break-words rounded-2xl px-3 py-2 text-start text-sm leading-relaxed',
      this.mine()
        ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
        : 'bg-[var(--surface-muted)] text-[var(--foreground)]',
      this.tail() ? (this.mine() ? 'rounded-br-sm' : 'rounded-bl-sm') : '',
    ]
      .filter(Boolean)
      .join(' '),
  );

  sizeOf(bytes: number): string {
    return sizeLabel(bytes);
  }
}
