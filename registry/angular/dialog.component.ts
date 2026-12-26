import {
  Component,
  ElementRef,
  OnInit,
  computed,
  effect,
  input,
  model,
  output,
  viewChild,
} from '@angular/core';

type Radius = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

const RADIUS: Record<Radius, string> = {
  none: '0px',
  xs: 'var(--radius-xs)',
  sm: 'var(--radius-sm)',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  xl: 'var(--radius-xl)',
  full: '9999px',
};

/**
 * The panel is a native <dialog>, opened with showModal(). The browser puts it
 * in the top layer, traps focus inside it, closes it on Escape and returns
 * focus to the trigger — none of which needs a hand-written backdrop, focus
 * loop or key listener. The scrim is ::backdrop, painted with --overlay.
 */
@Component({
  selector: 'uif-dialog',
  standalone: true,
  template: `
    <dialog
      #panel
      tabindex="-1"
      [class]="classes()"
      [attr.aria-labelledby]="title() ? titleId : null"
      [style.--dialog-radius]="radiusValue()"
      (cancel)="onCancel($event)"
      (click)="onBackdropClick($event)"
      (close)="onClose()"
    >
      <button
        type="button"
        aria-label="Close dialog"
        class="absolute right-4 top-4 rounded-full p-1.5 text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
        (click)="close()"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="size-4">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>

      @if (title() || description()) {
        <div class="mb-4 space-y-1.5 pr-8">
          @if (title()) {
            <h2 [id]="titleId" class="text-xl font-bold tracking-tight">{{ title() }}</h2>
          }
          @if (description()) {
            <p class="text-sm leading-relaxed text-[var(--muted)]">{{ description() }}</p>
          }
        </div>
      }

      <ng-content />

      <div class="mt-6 flex flex-wrap justify-end gap-3">
        <button
          type="button"
          class="inline-flex items-center justify-center rounded-full border-2 border-[var(--border)] px-6 py-3 text-base font-medium text-[var(--foreground)] transition-all hover:bg-[var(--surface-muted)]"
          (click)="close()"
        >
          Cancel
        </button>
        <button
          type="button"
          class="inline-flex items-center justify-center rounded-full bg-[var(--primary)] px-6 py-3 text-base font-medium text-[var(--primary-foreground)] shadow-md transition-all hover:brightness-110"
          (click)="confirmed.emit(); close()"
        >
          Confirm
        </button>
      </div>
    </dialog>
  `,
})
export class DialogComponent implements OnInit {
  /** Two-way bindable: [(open)]="isOpen". */
  readonly open = model(false);
  /** Initial visibility when the dialog is uncontrolled. */
  readonly defaultOpen = input(false);
  /** Clicking the backdrop closes the dialog. */
  readonly dismissOnBackdrop = input(true);
  /** Corner rounding of the panel, bridged as --dialog-radius. */
  readonly radius = input<Radius | number>('xl');
  readonly title = input('');
  readonly description = input('');
  readonly confirmed = output<void>();

  readonly titleId = `uif-dialog-title-${Math.random().toString(36).slice(2, 9)}`;

  private readonly panel = viewChild<ElementRef<HTMLDialogElement>>('panel');

  readonly classes = computed(() =>
    [
      'fixed inset-0 z-50 m-auto w-[calc(100%_-_2rem)] max-w-lg',
      'rounded-[var(--dialog-radius)] border border-[var(--border)] bg-[var(--surface)] p-6',
      'text-[var(--foreground)] shadow-lg',
      'backdrop:bg-[var(--overlay)] backdrop:backdrop-blur-sm focus:outline-none',
    ].join(' '),
  );

  constructor() {
    // showModal() and close() are the browser's own open/close path: top layer,
    // focus trap, Escape and the focus return all come with them.
    effect(() => {
      const element = this.panel()?.nativeElement;
      if (!element) return;

      if (this.open() && !element.open) {
        element.showModal();
        // Focus the panel itself, so a screen reader announces the dialog title
        // rather than the first button inside it.
        element.focus();
      }
      if (!this.open() && element.open) {
        element.close();
      }
    });

    effect((onCleanup) => {
      if (!this.open()) return;
      const original = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      onCleanup(() => {
        document.body.style.overflow = original;
      });
    });
  }

  ngOnInit(): void {
    if (this.defaultOpen()) this.open.set(true);
  }

  radiusValue(): string {
    const value = this.radius();
    return typeof value === 'number' ? `${value}px` : (RADIUS[value as Radius] ?? value);
  }

  /** Escape: the native dialog asks to cancel; we close through the model. */
  onCancel(event: Event): void {
    event.preventDefault();
    this.close();
  }

  /** A click whose target is the dialog itself landed on the backdrop. */
  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget && this.dismissOnBackdrop()) {
      this.close();
    }
  }

  /** Keeps the model in step when the browser closes the dialog itself. */
  onClose(): void {
    if (this.open()) this.open.set(false);
  }

  close(): void {
    this.open.set(false);
  }
}
