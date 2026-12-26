import { CommonModule } from '@angular/common';
import { Component, Injectable, computed, effect, inject, input, output, signal } from '@angular/core';

export type ToastTone = 'info' | 'success' | 'warning' | 'danger' | 'loading';

export type ToastPosition = 'top-right' | 'top-center' | 'bottom-right' | 'bottom-center';

/** The one action a toast may carry, such as Undo. */
export type ToastAction = {
  label: string;
  onClick: () => void;
};

type Radius = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
type Elevation = 'none' | 'sm' | 'md' | 'lg' | 'glow';

/** Everything a caller may pass to `toast.push(...)`; the stack owns the key. */
export type ToastOptions = {
  title: string;
  description?: string;
  tone?: ToastTone;
  duration?: number;
  action?: ToastAction;
  dismissible?: boolean;
  pauseOnHover?: boolean;
  radius?: Radius | number;
  elevation?: Elevation;
  width?: number;
};

const RADIUS: Record<Radius, string> = {
  none: '0px',
  xs: 'var(--radius-xs)',
  sm: 'var(--radius-sm)',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  xl: 'var(--radius-xl)',
  full: '9999px',
};

const ELEVATION: Record<Elevation, string> = {
  none: 'none',
  sm: 'var(--shadow-sm)',
  md: 'var(--shadow-md)',
  lg: 'var(--shadow-lg)',
  glow: 'var(--shadow-glow)',
};

/** Resolve a radius token, a pixel count or any CSS length. */
const radiusOf = (value: Radius | number = 'lg') =>
  typeof value === 'number' ? `${value}px` : (RADIUS[value] ?? value);

const elevationOf = (value: Elevation = 'md') => ELEVATION[value] ?? value;

const toPx = (value: number | string) => (typeof value === 'number' ? `${value}px` : value);

const TONE_RING: Record<ToastTone, string> = {
  info: 'border-[var(--primary)]/30',
  success: 'border-[var(--success)]/30',
  warning: 'border-[var(--warning)]/30',
  danger: 'border-[var(--danger)]/30',
  loading: 'border-[var(--border)]',
};

const TONE_COLOR: Record<ToastTone, string> = {
  info: 'var(--primary)',
  success: 'var(--success)',
  warning: 'var(--warning)',
  danger: 'var(--danger)',
  loading: 'var(--muted)',
};

const POSITION_CLASS: Record<ToastPosition, string> = {
  'top-right': 'top-4 end-4 items-end',
  'top-center': 'top-4 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 items-center',
  'bottom-right': 'bottom-4 end-4 items-end',
  'bottom-center': 'bottom-4 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 items-center',
};

@Component({
  selector: 'uif-toast',
  standalone: true,
  imports: [CommonModule],
  /* The two keyframes the toast needs. They live in the component, not in
     globals.css, so a copied file carries its own motion. */
  styles: [
    `
      @keyframes uif-toast-in {
        from {
          opacity: 0;
          transform: translateY(0.5rem);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }
      @keyframes uif-toast-timer {
        from {
          transform: scaleX(1);
        }
        to {
          transform: scaleX(0);
        }
      }
    `,
  ],
  template: `
    <div
      [attr.role]="tone() === 'danger' ? 'alert' : 'status'"
      [attr.aria-live]="tone() === 'danger' ? 'assertive' : 'polite'"
      aria-atomic="true"
      [class]="classes()"
      [style.--toast-radius]="radiusValue()"
      [style.--toast-width]="widthValue()"
      [style.--toast-shadow]="shadowValue()"
      [style.--toast-color]="colorValue()"
      [style.--toast-duration]="duration() + 'ms'"
      [style.--toast-icon-bg]="iconBackground()"
      (mouseenter)="pauseOnHover() && paused.set(true)"
      (mouseleave)="pauseOnHover() && paused.set(false)"
      (focus)="pauseOnHover() && paused.set(true)"
      (blur)="pauseOnHover() && paused.set(false)"
    >
      <span
        aria-hidden="true"
        class="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[var(--toast-icon-bg)] text-[var(--toast-color)]"
      >
        @switch (tone()) {
          @case ('success') {
            <svg viewBox="0 0 24 24" class="size-3.5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m5 13 4 4L19 7" />
            </svg>
          }
          @case ('warning') {
            <svg viewBox="0 0 24 24" class="size-3.5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true">
              <path d="M12 7.5v6M12 16.5h.01" />
            </svg>
          }
          @case ('danger') {
            <svg viewBox="0 0 24 24" class="size-3.5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          }
          @case ('loading') {
            <svg viewBox="0 0 24 24" class="size-3.5 animate-spin motion-reduce:animate-none" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" class="opacity-25" />
              <path d="M21 12a9 9 0 0 0-9-9" />
            </svg>
          }
          @default {
            <svg viewBox="0 0 24 24" class="size-3.5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true">
              <path d="M12 11v6M12 7.5h.01" />
            </svg>
          }
        }
      </span>

      <div class="min-w-0 flex-1 space-y-0.5">
        <p class="break-words text-sm font-medium text-[var(--foreground)]">{{ title() }}</p>
        @if (description()) {
          <p class="break-words text-xs leading-relaxed text-[var(--muted)]">{{ description() }}</p>
        }
        @if (action(); as toastAction) {
          <button
            type="button"
            (click)="toastAction.onClick()"
            class="mt-1 rounded-sm text-xs font-medium text-[var(--primary)] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
          >
            {{ toastAction.label }}
          </button>
        }
      </div>

      @if (dismissible()) {
        <button
          type="button"
          (click)="closed.emit()"
          aria-label="Dismiss notification"
          class="-me-1 -mt-1 shrink-0 rounded-md p-1 text-[var(--muted)] transition-colors duration-[var(--motion-fast)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
        >
          <svg viewBox="0 0 24 24" class="size-3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      }

      @if (timed()) {
        <span
          aria-hidden="true"
          class="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-[var(--toast-color)] animate-[uif-toast-timer_var(--toast-duration)_linear_forwards] motion-reduce:animate-none"
          [style.animation-play-state]="paused() ? 'paused' : 'running'"
        ></span>
      }
    </div>
  `,
})
export class ToastComponent {
  /** Bold first line. */
  readonly title = input.required<string>();
  /** Second line, one sentence. */
  readonly description = input('');
  /** Colour and icon. `loading` stays open until it is closed. */
  readonly tone = input<ToastTone>('info');
  /** Milliseconds before auto-dismiss. 0 keeps it open. */
  readonly duration = input(5000);
  /** One action, such as Undo. */
  readonly action = input<ToastAction | undefined>(undefined);
  /** Shows a close button. */
  readonly dismissible = input(true);
  /** Pauses the timer on hover and on keyboard focus. */
  readonly pauseOnHover = input(true);
  /** Corner rounding: a token name or a number of pixels. */
  readonly radius = input<Radius | number>('lg');
  /** Shadow depth. */
  readonly elevation = input<Elevation>('md');
  /** Width in pixels. */
  readonly width = input(320);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  /** Called when the toast dismisses itself or the close button is pressed. */
  readonly closed = output<void>();

  readonly paused = signal(false);

  /** A `loading` toast, or one with duration 0, never times out. */
  readonly timed = computed(() => this.duration() > 0 && this.tone() !== 'loading');

  readonly radiusValue = computed(() => radiusOf(this.radius()));
  readonly widthValue = computed(() => toPx(this.width()));
  readonly shadowValue = computed(() => elevationOf(this.elevation()));
  readonly colorValue = computed(() => TONE_COLOR[this.tone()]);
  readonly iconBackground = computed(
    () => `color-mix(in srgb, ${TONE_COLOR[this.tone()]} 16%, transparent)`,
  );

  readonly classes = computed(() =>
    [
      'pointer-events-auto relative flex w-[var(--toast-width)] max-w-full items-start gap-3 overflow-hidden',
      'rounded-[var(--toast-radius)] border bg-[var(--surface-raised)] p-3 shadow-[var(--toast-shadow)]',
      'animate-[uif-toast-in_var(--motion-base)_ease-out] motion-reduce:animate-none',
      TONE_RING[this.tone()],
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' '),
  );

  constructor() {
    effect((onCleanup) => {
      if (!this.timed() || this.paused()) return;
      const timer = setTimeout(() => this.closed.emit(), this.duration());
      onCleanup(() => clearTimeout(timer));
    });
  }
}

type ToastEntry = { key: number; toast: ToastOptions };

/** The Angular stand-in for the `useToast()` hook: inject it and push a toast. */
@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly entries = signal<ToastEntry[]>([]);
  private counter = 0;

  readonly toasts = this.entries.asReadonly();

  push(toast: ToastOptions): number {
    this.counter += 1;
    const key = this.counter;
    this.entries.update((list) => [...list, { key, toast }]);
    return key;
  }

  dismiss(key: number): void {
    this.entries.update((list) => list.filter((entry) => entry.key !== key));
  }

  clear(): void {
    this.entries.set([]);
  }
}

/** The stack: sits in a corner and renders the visible toasts. */
@Component({
  selector: 'uif-toast-stack',
  standalone: true,
  imports: [CommonModule, ToastComponent],
  template: `
    <div aria-live="polite" aria-atomic="false" [class]="classes()">
      @if (hidden() > 0) {
        <span
          class="pointer-events-auto rounded-full border border-[var(--border)] bg-[var(--surface-raised)] px-2.5 py-0.5 text-xs text-[var(--muted)]"
        >
          +{{ hidden() }} more
        </span>
      }
      @for (item of visible(); track item.key) {
        <uif-toast
          [title]="item.toast.title"
          [description]="item.toast.description ?? ''"
          [tone]="item.toast.tone ?? 'info'"
          [duration]="item.toast.duration ?? duration()"
          [action]="item.toast.action"
          [dismissible]="item.toast.dismissible ?? dismissible()"
          [pauseOnHover]="item.toast.pauseOnHover ?? pauseOnHover()"
          [radius]="item.toast.radius ?? radius()"
          [elevation]="item.toast.elevation ?? elevation()"
          [width]="item.toast.width ?? width()"
          (closed)="service.dismiss(item.key)"
        />
      }
    </div>
  `,
})
export class ToastStackComponent {
  /** Corner the stack sits in. */
  readonly position = input<ToastPosition>('bottom-right');
  /** Visible toasts before the rest collapse into "+N more". */
  readonly max = input(3);
  /** Default auto-dismiss for every toast in the stack. */
  readonly duration = input(5000);
  /** Pauses every timer on hover and on focus. */
  readonly pauseOnHover = input(true);
  /** Default for the close button. */
  readonly dismissible = input(true);
  /** Default corner rounding. */
  readonly radius = input<Radius | number>('lg');
  /** Default shadow depth. */
  readonly elevation = input<Elevation>('md');
  /** Default width in pixels. */
  readonly width = input(320);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly service = inject(ToastService);

  readonly visible = computed(() => this.service.toasts().slice(-Math.max(1, this.max())));
  readonly hidden = computed(() => this.service.toasts().length - this.visible().length);

  readonly classes = computed(() =>
    [
      'pointer-events-none fixed z-[60] flex max-w-[calc(100vw-2rem)] flex-col gap-2',
      POSITION_CLASS[this.position()],
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' '),
  );
}
