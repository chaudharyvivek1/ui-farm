import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  computed,
  effect,
  input,
  model,
  signal,
  viewChild,
} from '@angular/core';

type PanelSize = 'sm' | 'md' | 'lg';

const WIDTH: Record<PanelSize, string> = {
  sm: '340px',
  md: '380px',
  lg: '420px',
};

/**
 * A floating chat launcher with a panel. The panel content is projected:
 *
 *   <uif-chat-widget title="Support" [unread]="2">
 *     <uif-chat-box [messages]="thread" />
 *   </uif-chat-widget>
 */
@Component({
  selector: 'uif-chat-widget',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      [class]="classes()"
      [style.--cw-width]="widthValue()"
      (keydown)="onKeyDown($event)"
    >
      @if (isOpen()) {
        <div
          #panel
          [attr.id]="panelId"
          role="dialog"
          [attr.aria-label]="title()"
          tabindex="-1"
          class="flex h-[520px] max-h-[calc(100dvh-2rem)] w-[var(--cw-width)] flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-lg)] focus-visible:outline-none max-sm:fixed max-sm:inset-0 max-sm:h-full max-sm:max-h-none max-sm:w-full max-sm:rounded-none"
        >
          <header
            class="flex shrink-0 items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3"
          >
            <div class="min-w-0 space-y-0.5">
              <p class="truncate text-sm font-semibold text-[var(--foreground)]">{{ title() }}</p>
              @if (subtitle()) {
                <p class="truncate text-xs text-[var(--muted)]">{{ subtitle() }}</p>
              }
            </div>
            <button
              type="button"
              (click)="setOpen(false)"
              aria-label="Close chat"
              class="grid size-8 shrink-0 place-items-center rounded-full text-[var(--muted)] transition-colors duration-150 hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                class="size-4"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </header>

          <div class="min-h-0 flex-1"><ng-content /></div>
        </div>
      }

      @if (showTeaser() && !isOpen()) {
        <div
          class="max-w-[260px] rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-raised)] p-3 shadow-[var(--shadow-lg)]"
        >
          <p class="text-sm text-[var(--foreground)]">{{ teaser() }}</p>
          <div class="mt-2 flex items-center gap-2">
            <button
              type="button"
              (click)="setOpen(true)"
              class="rounded-full bg-[var(--primary)] px-3 py-1 text-xs font-medium text-[var(--primary-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
            >
              Open chat
            </button>
            <button
              type="button"
              (click)="showTeaser.set(false)"
              class="rounded-full px-3 py-1 text-xs text-[var(--muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
            >
              Dismiss
            </button>
          </div>
        </div>
      }

      <button
        #launcher
        type="button"
        (click)="setOpen(!isOpen())"
        [attr.aria-expanded]="isOpen()"
        [attr.aria-controls]="panelId"
        [attr.aria-label]="launcherLabel()"
        [class]="launcherClasses()"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="size-5"
        >
          @if (isOpen()) {
            <path d="M6 6l12 12M18 6 6 18" />
          } @else {
            <path d="M21 12a8 8 0 0 1-8 8H8l-5 3 1.5-5.5A8 8 0 1 1 21 12Z" />
          }
        </svg>
        @if (variant() === 'pill') {
          <span>Chat with us</span>
        }
        @if (unread() > 0 && !isOpen()) {
          <span
            aria-hidden="true"
            class="absolute -top-1 -end-1 grid min-w-5 place-items-center rounded-full bg-[var(--danger)] px-1 text-[10px] font-semibold leading-5 text-[var(--primary-foreground)]"
          >
            {{ badge() }}
          </span>
        }
      </button>
    </div>
  `,
})
export class ChatWidgetComponent {
  /** Panel header. */
  readonly title = input('Chat with us');
  /** Header second line. */
  readonly subtitle = input('');
  /** Which corner. */
  readonly position = input<'bottom-right' | 'bottom-left'>('bottom-right');
  /** Badge count on the launcher. */
  readonly unread = input(0);
  /** Message card text, shown after a delay. */
  readonly teaser = input('');
  /** Milliseconds before the teaser shows. */
  readonly teaserDelay = input(4000);
  /** Panel size: 340, 380 or 420 px wide. */
  readonly size = input<PanelSize>('md');
  /** Round launcher, or a wide launcher with a label. */
  readonly variant = input<'bubble' | 'pill'>('bubble');
  /** Two-way bindable: [(open)]="chatOpen". */
  readonly open = model(false);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly showTeaser = signal(false);

  readonly panelId = `uif-chat-widget-${Math.random().toString(36).slice(2, 9)}`;

  private readonly panel = viewChild<ElementRef<HTMLDivElement>>('panel');
  private readonly launcher = viewChild.required<ElementRef<HTMLButtonElement>>('launcher');
  private wasOpen = false;

  readonly isOpen = computed(() => this.open());

  readonly widthValue = computed(() => WIDTH[this.size()]);
  readonly badge = computed(() => (this.unread() > 9 ? '9+' : String(this.unread())));

  readonly classes = computed(() =>
    [
      'fixed bottom-4 z-50 flex flex-col gap-3',
      this.position() === 'bottom-left' ? 'start-4 items-start' : 'end-4 items-end',
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' '),
  );

  readonly launcherClasses = computed(() =>
    [
      'relative inline-flex items-center gap-2 bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[var(--shadow-lg)] transition-transform duration-150 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]',
      this.variant() === 'pill'
        ? 'h-12 rounded-full px-4 text-sm font-medium'
        : 'size-14 justify-center rounded-full',
    ].join(' '),
  );

  readonly launcherLabel = computed(() => {
    if (this.isOpen()) return 'Close chat';
    const unread = this.unread();
    if (unread > 0) return `Open chat, ${unread} unread message${unread === 1 ? '' : 's'}`;
    return 'Open chat';
  });

  constructor() {
    /* Focus moves into the panel when it opens and back to the launcher
       when it closes, so keyboard users are never stranded. */
    effect(() => {
      const isOpen = this.isOpen();
      if (isOpen && !this.wasOpen) this.panel()?.nativeElement.focus();
      if (!isOpen && this.wasOpen) this.launcher().nativeElement.focus();
      this.wasOpen = isOpen;
    });

    effect(
      (onCleanup) => {
        if (!this.teaser() || this.isOpen()) return;
        const timer = setTimeout(() => this.showTeaser.set(true), this.teaserDelay());
        onCleanup(() => clearTimeout(timer));
      },
      { allowSignalWrites: true },
    );
  }

  setOpen(next: boolean): void {
    this.open.set(next);
    if (next) this.showTeaser.set(false);
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && this.isOpen()) {
      event.stopPropagation();
      this.setOpen(false);
    }
  }
}
