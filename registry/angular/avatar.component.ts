import { Component, computed, input, output, signal } from '@angular/core';

type Size = 'sm' | 'md' | 'lg';

type Tone =
  | 'neutral'
  | 'muted'
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'danger'
  | 'success'
  | 'warning';

/* One size scale, shared with every other component. */
const SIZES: Record<Size, { box: string; text: string; dot: string }> = {
  sm: { box: '2rem', text: '0.75rem', dot: '0.5rem' },
  md: { box: '2.5rem', text: '0.875rem', dot: '0.625rem' },
  lg: { box: '3.5rem', text: '1rem', dot: '0.75rem' },
};

const TONE: Record<Tone, string> = {
  neutral: 'var(--surface)',
  muted: 'var(--surface-muted)',
  primary: 'var(--primary)',
  secondary: 'var(--secondary)',
  accent: 'var(--accent)',
  danger: 'var(--danger)',
  success: 'var(--success)',
  warning: 'var(--warning)',
};

/* Tones that point at a surface token need a readable foreground; the rest
   are colour tokens and can carry their own colour as text. */
const SURFACE_TONES: Tone[] = ['neutral', 'muted'];

const STATUS_TONE: Record<string, string> = {
  online: 'bg-[var(--success)]',
  away: 'bg-[var(--warning)]',
  offline: 'bg-[var(--muted)]',
};

@Component({
  selector: 'uif-avatar',
  standalone: true,
  template: `
    <span
      [class]="classes()"
      [style.--avatar-size]="sizeStyle().box"
      [style.--avatar-text]="sizeStyle().text"
      [style.--avatar-dot]="sizeStyle().dot"
      [style.--avatar-tone]="toneValue()"
      [style.--avatar-fg]="foreground()"
    >
      @if (src() && !failed()) {
        <img
          [src]="src()"
          [alt]="alt() || name()"
          class="size-full object-cover"
          (error)="onError()"
        />
      } @else {
        <span [attr.aria-hidden]="name() ? null : true">{{ initials() }}</span>
      }

      @if (status()) {
        <span
          [attr.aria-label]="'Status: ' + status()"
          [class]="statusClasses()"
        ></span>
      }
    </span>
  `,
})
export class AvatarComponent {
  readonly src = input<string>();
  readonly alt = input('');
  /** Used for the initials fallback when the image is missing or fails. */
  readonly name = input('');
  /** Control height and text size. */
  readonly size = input<Size>('md');
  /** Colour of the initials fallback. Defaults to 'primary'. */
  readonly tone = input<Tone | undefined>(undefined);
  /** Explicit fallback colour; wins over `tone`. */
  readonly fallbackTone = input<Tone | undefined>(undefined);
  /** Shows a status ring around the avatar. */
  readonly status = input<'online' | 'away' | 'offline' | undefined>(undefined);
  /** Called once when the image fails to load, before the fallback shows. */
  readonly imageError = output<void>();
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly failed = signal(false);

  readonly initials = computed(() =>
    this.name()
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join(''),
  );

  readonly resolvedTone = computed<Tone>(
    () => this.fallbackTone() ?? this.tone() ?? 'primary',
  );

  readonly toneValue = computed(() => TONE[this.resolvedTone()]);

  readonly foreground = computed(() =>
    SURFACE_TONES.includes(this.resolvedTone())
      ? 'var(--muted-foreground)'
      : this.toneValue(),
  );

  sizeStyle() {
    return SIZES[this.size()];
  }

  readonly classes = computed(() =>
    [
      'relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full border border-[var(--border)] font-semibold',
      'size-[var(--avatar-size)] text-[length:var(--avatar-text)]',
      this.src() && !this.failed()
        ? 'bg-[var(--surface-muted)]'
        : 'bg-[var(--avatar-tone)]/15 text-[var(--avatar-fg)]',
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' '),
  );

  readonly statusClasses = computed(() =>
    [
      'absolute bottom-0 right-0 size-[var(--avatar-dot)] rounded-full ring-2 ring-[var(--surface)]',
      STATUS_TONE[this.status() ?? 'offline'],
    ]
      .filter(Boolean)
      .join(' '),
  );

  onError(): void {
    this.failed.set(true);
    this.imageError.emit();
  }
}
