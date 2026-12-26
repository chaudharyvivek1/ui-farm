import { CommonModule } from '@angular/common';
import { Component, computed, input } from '@angular/core';

export type StatCardSize = 'sm' | 'md' | 'lg';
type Radius = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
type Elevation = 'none' | 'sm' | 'md' | 'lg' | 'glow';
type Tone = 'neutral' | 'muted' | 'primary' | 'secondary' | 'accent' | 'danger' | 'success' | 'warning';

/** Inner spacing and value size per size token. */
const SIZE_MAP: Record<StatCardSize, { pad: string; value: string }> = {
  sm: { pad: '1rem', value: 'text-xl' },
  md: { pad: '1.25rem', value: 'text-2xl' },
  lg: { pad: '1.5rem', value: 'text-3xl' },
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

/** Resolve a radius token, a pixel count or any CSS length. */
const radiusOf = (value: Radius | number = 'lg') =>
  typeof value === 'number' ? `${value}px` : (RADIUS[value] ?? value);

const elevationOf = (value: Elevation = 'sm') => ELEVATION[value] ?? value;

/** The CSS variable a tone name resolves to. */
const toneVar = (value: Tone = 'neutral') => `var(${TONE[value] ?? value})`;

const SHELL =
  'rounded-[var(--sc-radius)] border border-[var(--border)] bg-[var(--sc-bg)] p-[var(--sc-pad)] shadow-[var(--sc-shadow)]';

/** A metric tile. The icon and the sparkline are projected slots. */
@Component({
  selector: 'uif-stat-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      [class]="shellClasses()"
      [style.--sc-radius]="radiusValue()"
      [style.--sc-pad]="padValue()"
      [style.--sc-bg]="backgroundValue()"
      [style.--sc-shadow]="shadowValue()"
      [attr.aria-busy]="loading() ? 'true' : null"
    >
      @if (loading()) {
        <span class="sr-only">Loading {{ label() }}</span>
        <!-- The Skeleton component's classes, inlined so the file stays standalone. -->
        <div class="h-3.5 w-20 animate-pulse rounded-md bg-[var(--surface-muted)]" aria-hidden="true"></div>
        <div class="mt-3 h-7 w-28 animate-pulse rounded-md bg-[var(--surface-muted)]" aria-hidden="true"></div>
        <div class="mt-2 h-3.5 w-16 animate-pulse rounded-md bg-[var(--surface-muted)]" aria-hidden="true"></div>
      } @else {
        <div class="flex items-start justify-between gap-3">
          <div class="flex min-w-0 items-center gap-1.5">
            <p class="truncate text-xs font-medium uppercase tracking-wide text-[var(--muted)]">
              {{ label() }}
            </p>
            @if (hint()) {
              <span
                aria-hidden="true"
                [attr.title]="hint()"
                class="grid size-4 shrink-0 cursor-help place-items-center rounded-full border border-[var(--border)] text-[9px] text-[var(--muted)]"
              >
                ?
              </span>
              <span class="sr-only">{{ hint() }}</span>
            }
          </div>
          <span
            aria-hidden="true"
            class="grid size-8 shrink-0 place-items-center rounded-[var(--radius-sm)] bg-[var(--primary)]/10 text-[var(--primary)] [&_svg]:size-4 empty:hidden"
          >
            <ng-content select="[uifStatIcon]" />
          </span>
        </div>

        <p
          [class]="valueClasses()"
          [attr.title]="valueText()"
        >
          {{ value() }}
        </p>

        @if (trend(); as trendDirection) {
          <p class="mt-1 flex flex-wrap items-center gap-1.5 text-xs">
            <span
              [class]="chipClasses()"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="size-3"
              >
                <path [attr.d]="arrowPath()" />
              </svg>
              {{ trendDirection === 'flat' ? 'no change' : trendDirection + ' ' + deltaMagnitude() + '%' }}
            </span>
            @if (deltaLabel()) {
              <span class="text-[var(--muted)]">{{ deltaLabel() }}</span>
            }
          </p>
        }

        <div class="mt-3 h-10 empty:hidden">
          <ng-content select="[uifStatChart]" />
        </div>
      }
    </div>
  `,
})
export class StatCardComponent {
  /** What the number is. */
  readonly label = input.required<string>();
  /** The metric. Strings allow '12.4k'. */
  readonly value = input<string | number>('');
  /** Percentage change, positive or negative. */
  readonly delta = input<number | undefined>(undefined);
  /** Comparison text, e.g. 'vs last month'. */
  readonly deltaLabel = input('');
  /** Flips the colour rule for churn-style metrics. */
  readonly upIsGood = input(true);
  /** Tooltip text on the label. */
  readonly hint = input('');
  /** Padding and value size. */
  readonly size = input<StatCardSize>('md');
  /** Renders skeleton bars instead of the metric. */
  readonly loading = input(false);
  /** Corner rounding: a token name or a number of pixels. */
  readonly radius = input<Radius | number>('lg');
  /** Shadow depth. */
  readonly elevation = input<Elevation>('sm');
  /** Background from the token set. */
  readonly tone = input<Tone>('neutral');
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly radiusValue = computed(() => radiusOf(this.radius()));
  readonly padValue = computed(() => SIZE_MAP[this.size()].pad);
  readonly backgroundValue = computed(() => toneVar(this.tone()));
  readonly shadowValue = computed(() => elevationOf(this.elevation()));

  readonly shellClasses = computed(() => [SHELL, this.extraClass()].filter(Boolean).join(' '));

  readonly valueClasses = computed(() =>
    [
      'mt-2 truncate font-bold tabular-nums text-[var(--foreground)]',
      SIZE_MAP[this.size()].value,
    ].join(' '),
  );

  readonly valueText = computed(() => String(this.value()));

  /** 'up', 'down' or 'flat' — or null when there is no delta at all. */
  readonly trend = computed<'up' | 'down' | 'flat' | null>(() => {
    const delta = this.delta();
    if (delta === undefined) return null;
    return delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat';
  });

  /** A flat delta is neither good nor bad, so it gets the neutral chip. */
  readonly good = computed<boolean | null>(() => {
    const trend = this.trend();
    if (trend !== 'up' && trend !== 'down') return null;
    return this.upIsGood() ? trend === 'up' : trend === 'down';
  });

  readonly chipClasses = computed(() =>
    [
      'inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 font-medium tabular-nums',
      this.good() === null
        ? 'bg-[var(--surface-muted)] text-[var(--muted)]'
        : this.good()
          ? 'bg-[var(--success)]/12 text-[var(--success)]'
          : 'bg-[var(--danger)]/12 text-[var(--danger)]',
    ].join(' '),
  );

  readonly deltaMagnitude = computed(() => Math.abs(this.delta() ?? 0));

  readonly arrowPath = computed(() => {
    const trend = this.trend();
    if (trend === 'up') return 'M12 19V5M5 12l7-7 7 7';
    if (trend === 'down') return 'M12 5v14M19 12l-7 7-7-7';
    return 'M5 12h14';
  });
}
