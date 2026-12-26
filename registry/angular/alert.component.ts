import { Component, computed, input, output, signal } from '@angular/core';

type AlertVariant = 'info' | 'success' | 'warning' | 'danger';
type Radius = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
type Tone = 'neutral' | 'muted' | 'primary' | 'secondary' | 'accent' | 'danger' | 'success' | 'warning';

const RADIUS: Record<Radius, string> = {
  none: '0px',
  xs: 'var(--radius-xs)',
  sm: 'var(--radius-sm)',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  xl: 'var(--radius-xl)',
  full: '9999px',
};

/** The CSS variable each tone name resolves to (toneMap in lib/ui/tokens). */
const TONE: Record<Tone, string> = {
  neutral: '--surface',
  muted: '--surface-muted',
  primary: '--primary',
  secondary: '--secondary',
  accent: '--accent',
  danger: '--danger',
  success: '--success',
  warning: '--warning',
};

@Component({
  selector: 'uif-alert',
  standalone: true,
  template: `
    @if (!dismissed()) {
      <div
        [class]="classes()"
        [attr.role]="variant() === 'danger' ? 'alert' : 'status'"
        [style.--alert-radius]="radiusValue()"
        [style.--alert-tone]="toneValue()"
      >
        @if (icon()) {
          @if (customIcon()) {
            <span aria-hidden="true" [class]="iconWrapClasses()">
              <ng-content select="[uifAlertIcon]" />
            </span>
          } @else {
            <svg
              [class]="iconClasses()"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              @switch (variant()) {
                @case ('success') { <path d="M20 6 9 17l-5-5" /> }
                @case ('warning') { <path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" /> }
                @case ('danger') { <path d="M12 9v4M12 17h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" /> }
                @default { <path d="M12 16v-4M12 8h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" /> }
              }
            </svg>
          }
        }

        <div class="min-w-0 flex-1 space-y-1"><ng-content /></div>

        @if (dismissible()) {
          <button
            type="button"
            aria-label="Dismiss"
            class="-mr-1 -mt-1 flex size-6 shrink-0 items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
            (click)="onDismiss()"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="size-3.5">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        }
      </div>
    }
  `,
})
export class AlertComponent {
  readonly variant = input<AlertVariant>('info');
  /** `true` shows the built-in status icon, `false` hides it. */
  readonly icon = input(true);
  /** Set true and project an element with the `uifAlertIcon` attribute to replace the built-in icon. */
  readonly customIcon = input(false);
  readonly radius = input<Radius | number>('xl');
  /** Colour family; overrides the one the variant implies. */
  readonly tone = input<Tone>();
  readonly dismissible = input(false);
  /** onDismiss in React. */
  readonly dismiss = output<void>();

  readonly dismissed = signal(false);

  private readonly variants: Record<AlertVariant, string> = {
    info: 'border-[var(--primary)]/25 bg-[var(--primary)]/10 text-[var(--muted-foreground)]',
    success: 'border-[var(--success)]/25 bg-[var(--success)]/10 text-[var(--muted-foreground)]',
    warning: 'border-[var(--warning)]/25 bg-[var(--warning)]/10 text-[var(--muted-foreground)]',
    danger: 'border-[var(--danger)]/25 bg-[var(--danger)]/10 text-[var(--muted-foreground)]',
  };

  /** A tone overrides the variant's colour family, the same way it does on Badge. */
  private readonly toneClasses =
    'border-[var(--alert-tone)]/25 bg-[var(--alert-tone)]/10 text-[var(--muted-foreground)]';

  private readonly titleTone: Record<AlertVariant, string> = {
    info: 'text-[var(--primary)]',
    success: 'text-[var(--success)]',
    warning: 'text-[var(--warning)]',
    danger: 'text-[var(--danger)]',
  };

  readonly classes = computed(() =>
    [
      'relative flex gap-3 rounded-[var(--alert-radius)] border p-4 text-sm leading-relaxed',
      this.tone() ? this.toneClasses : this.variants[this.variant()],
    ].join(' '),
  );

  private readonly iconTone = computed(() =>
    this.tone() ? 'text-[var(--alert-tone)]' : this.titleTone[this.variant()],
  );

  readonly iconClasses = computed(() => ['mt-0.5 size-5 shrink-0', this.iconTone()].join(' '));

  readonly iconWrapClasses = computed(() => ['mt-0.5 flex shrink-0', this.iconTone()].join(' '));

  radiusValue(): string {
    const value = this.radius();
    return typeof value === 'number' ? `${value}px` : (RADIUS[value as Radius] ?? value);
  }

  /** The `--alert-tone` value, or null when no tone overrides the variant. */
  toneValue(): string | null {
    const tone = this.tone();
    return tone ? `var(${TONE[tone] ?? tone})` : null;
  }

  onDismiss(): void {
    this.dismissed.set(true);
    this.dismiss.emit();
  }
}

@Component({
  selector: 'uif-alert-title',
  standalone: true,
  template: `<p class="font-semibold text-[var(--foreground)]"><ng-content /></p>`,
})
export class AlertTitleComponent {}

@Component({
  selector: 'uif-alert-description',
  standalone: true,
  template: `<p class="text-[var(--muted)]"><ng-content /></p>`,
})
export class AlertDescriptionComponent {}
