import { Component, ElementRef, ViewChild, computed, input, output, signal } from '@angular/core';

export interface ChatMessage {
  id: string;
  authorId: string;
  authorName?: string;
  avatar?: string;
  content: string;
  time?: string;
  status?: 'sending' | 'sent' | 'failed';
  attachments?: { name: string; url: string; size?: number }[];
}

type Radius = 'none' | 'sm' | 'md' | 'lg' | 'xl';

const RADIUS: Record<Radius, string> = {
  none: '0px',
  sm: 'var(--radius-sm)',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  xl: 'var(--radius-xl)',
};

@Component({
  selector: 'uif-chat-box',
  standalone: true,
  template: `
    <div [class]="classes()" [style]="styleVars()">
      <ng-content select="[header]" />

      <div
        #list
        role="log"
        aria-live="polite"
        aria-label="Conversation"
        (scroll)="onScroll($event)"
        class="relative min-h-0 flex-1 space-y-3 overflow-y-auto p-4"
      >
        @if (messages().length === 0) {
          <p class="grid h-full place-items-center text-sm text-[var(--muted)]">
            No messages yet. Say hello.
          </p>
        }

        @for (message of messages(); track message.id) {
          <div [class]="rowClass(message)">
            @if (message.avatar) {
              <img [src]="message.avatar" alt="" aria-hidden="true" class="size-7 shrink-0 rounded-full object-cover" />
            }
            <div [class]="'max-w-[78%] min-w-0 space-y-1' + (isMine(message) ? ' text-end' : '')">
              <div [class]="bubbleClass(message)">{{ message.content }}</div>
              @if (message.attachments?.length) {
                <ul class="space-y-1">
                  @for (attachment of message.attachments; track attachment.url) {
                    <li>
                      <a [href]="attachment.url" class="text-xs text-[var(--primary)] underline underline-offset-2">{{ attachment.name }}</a>
                    </li>
                  }
                </ul>
              }
              <p class="flex items-center gap-1.5 text-[10px] text-[var(--muted)]">
                {{ message.time }}
                @if (message.status === 'sending') { <span>sending</span> }
                @if (message.status === 'failed') { <span class="text-[var(--danger)]">failed</span> }
              </p>
            </div>
          </div>
        }

        @if (typing()) {
          <p aria-live="polite" class="flex items-center gap-1.5 text-xs text-[var(--muted)]">
            <span class="flex gap-0.5" aria-hidden="true">
              @for (delay of [0, 150, 300]; track delay) {
                <span class="size-1.5 animate-bounce rounded-full bg-[var(--muted)] motion-reduce:animate-none"></span>
              }
            </span>
            {{ typingLabel() }}
          </p>
        }
      </div>

      @if (disabled()) {
        <p class="shrink-0 border-t border-[var(--border)] px-4 py-3 text-xs text-[var(--muted)]">
          This conversation is read-only.
        </p>
      } @else {
        <div class="shrink-0 border-t border-[var(--border)] p-3">
          <div class="flex items-end gap-2">
            <textarea
              #input
              [value]="draft()"
              rows="1"
              [attr.maxlength]="maxLength()"
              [attr.aria-label]="placeholder()"
              [attr.placeholder]="placeholder()"
              (input)="onInput($event)"
              (keydown)="onKeyDown($event)"
              class="max-h-32 min-h-9 flex-1 resize-none rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
            ></textarea>
            <button
              type="button"
              aria-label="Send message"
              [disabled]="!draft().trim()"
              (click)="send()"
              class="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:pointer-events-none disabled:opacity-40"
            >
              <span aria-hidden="true">›</span>
            </button>
          </div>
        </div>
      }
    </div>
  `,
})
export class ChatBoxComponent {
  @ViewChild('list') list?: ElementRef<HTMLDivElement>;
  @ViewChild('input') input?: ElementRef<HTMLTextAreaElement>;

  readonly messages = input<ChatMessage[]>([]);
  readonly me = input('me');
  readonly typing = input(false);
  readonly typingLabel = input('Typing...');
  readonly placeholder = input('Write a message...');
  readonly height = input<number | string>(480);
  readonly radius = input<Radius>('lg');
  readonly maxLength = input(2000);
  readonly disabled = input(false);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly sent = output<string>();
  readonly draft = signal('');
  readonly pinned = signal(true);

  readonly styleVars = computed<Record<string, string>>(() => ({
    '--cb-height': typeof this.height() === 'number' ? `${this.height()}px` : String(this.height()),
    '--cb-radius': RADIUS[this.radius()],
  }));

  readonly classes = computed(() =>
    [
      'flex h-[var(--cb-height)] flex-col overflow-hidden rounded-[var(--cb-radius)] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-sm)]',
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' '),
  );

  isMine(message: ChatMessage): boolean {
    return message.authorId === this.me();
  }

  rowClass(message: ChatMessage): string {
    return ['flex items-end gap-2', this.isMine(message) ? 'flex-row-reverse' : '']
      .filter(Boolean)
      .join(' ');
  }

  bubbleClass(message: ChatMessage): string {
    return [
      'inline-block break-words rounded-2xl px-3 py-2 text-start text-sm leading-relaxed',
      this.isMine(message)
        ? 'bg-[var(--primary)] text-[var(--primary-foreground)] rounded-br-sm'
        : 'bg-[var(--surface-muted)] text-[var(--foreground)] rounded-bl-sm',
    ].join(' ');
  }

  onScroll(event: Event): void {
    const list = event.target as HTMLDivElement;
    this.pinned.set(list.scrollHeight - list.scrollTop - list.clientHeight < 48);
  }

  onInput(event: Event): void {
    this.draft.set((event.target as HTMLTextAreaElement).value);
    const input = this.input?.nativeElement;
    if (!input) return;
    input.style.height = 'auto';
    input.style.height = `${Math.min(input.scrollHeight, 128)}px`;
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.send();
    }
  }

  send(): void {
    const text = this.draft().trim();
    if (!text || this.disabled()) return;
    this.sent.emit(text);
    this.draft.set('');
    this.pinned.set(true);
    const list = this.list?.nativeElement;
    if (list) list.scrollTo({ top: list.scrollHeight });
    if (this.input) this.input.nativeElement.style.height = 'auto';
  }
}
