import { Component, computed, input } from '@angular/core';

type BadgeVariant =
  | 'default'
  | 'primary'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger'
  | 'outline';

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

const RADIUS: Record<string, string> = {
  none: '0px',
  xs: 'var(--radius-xs)',
  sm: 'var(--radius-sm)',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  xl: 'var(--radius-xl)',
  full: '9999px',
};

/* Padding, text size and the dot scale together, exactly as in the React file. */
const SIZES: Record<Size, { padX: string; padY: string; text: string; dot: string }> = {
  sm: { padX: '0.5rem', padY: '0.0625rem', text: '0.6875rem', dot: '0.3125rem' },
  md: { padX: '0.625rem', padY: '0.125rem', text: '0.75rem', dot: '0.375rem' },
  lg: { padX: '0.75rem', padY: '0.25rem', text: '0.875rem', dot: '0.4375rem' },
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

@Component({
  selector: 'uif-badge',
  standalone: true,
  template: `
    <span
      [class]="classes()"
      [style.--badge-radius]="radiusValue()"
      [style.--badge-pad-x]="sizeStyle().padX"
      [style.--badge-pad-y]="sizeStyle().padY"
      [style.--badge-text]="sizeStyle().text"
      [style.--badge-dot]="sizeStyle().dot"
      [style.--badge-tone]="toneValue() || null"
    >
      @if (dot()) {
        <span
          aria-hidden="true"
          class="size-[var(--badge-dot)] rounded-full bg-current"
        ></span>
      }
      <ng-content />
    </span>
  `,
})
export class BadgeComponent {
  readonly variant = input<BadgeVariant>('default');
  /** Control height and text size. */
  readonly size = input<Size>('md');
  /** Corner rounding: a token name or a number of pixels. */
  readonly radius = input<string | number>('full');
  /** Colour family; overrides the one the variant implies. */
  readonly tone = input<Tone | undefined>(undefined);
  /** Renders a small dot before the label. */
  readonly dot = input(false);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  private readonly base =
    'inline-flex items-center gap-1.5 rounded-[var(--badge-radius)] border px-[var(--badge-pad-x)] py-[var(--badge-pad-y)] text-[length:var(--badge-text)] font-semibold leading-5';

  private readonly variants: Record<BadgeVariant, string> = {
    default:
      'border-[var(--border)] bg-[var(--surface-muted)] text-[var(--foreground)]',
    primary:
      'border-[var(--primary)]/25 bg-[var(--primary)]/12 text-[var(--primary)]',
    accent:
      'border-[var(--accent)]/25 bg-[var(--accent)]/12 text-[var(--accent)]',
    success: 'border-[var(--success)]/25 bg-[var(--success)]/12 text-[var(--success)]',
    warning: 'border-[var(--warning)]/25 bg-[var(--warning)]/12 text-[var(--warning)]',
    danger: 'border-[var(--danger)]/25 bg-[var(--danger)]/12 text-[var(--danger)]',
    outline: 'border-[var(--border)] bg-transparent text-[var(--muted-foreground)]',
  };

  /* When a tone is given it replaces the variant's colour family. */
  private readonly toneClasses =
    'border-[var(--badge-tone)]/25 bg-[var(--badge-tone)]/12 text-[var(--badge-tone)]';

  readonly classes = computed(() =>
    [
      this.base,
      this.tone() ? this.toneClasses : this.variants[this.variant()],
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' '),
  );

  sizeStyle() {
    return SIZES[this.size()];
  }

  radiusValue(): string {
    const value = this.radius();
    if (typeof value === 'number') return `${value}px`;
    return RADIUS[value] ?? value;
  }

  toneValue(): string {
    const tone = this.tone();
    return tone ? TONE[tone] : '';
  }
}
