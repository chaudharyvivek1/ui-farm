import { CommonModule } from '@angular/common';
import { Component, computed, input } from '@angular/core';

export type EmptyStateTone = 'neutral' | 'danger';
export type EmptyStateSize = 'sm' | 'md' | 'lg';

type Radius = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

const SIZE_MAP: Record<EmptyStateSize, string> = {
  sm: 'gap-2 py-8',
  md: 'gap-3 py-14',
  lg: 'gap-4 py-20',
};

const ICON_SIZE: Record<EmptyStateSize, string> = {
  sm: 'size-8',
  md: 'size-12',
  lg: 'size-16',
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

/** Resolve a radius token, a pixel count or any CSS length. */
const radiusOf = (value: Radius | number = 'lg') =>
  typeof value === 'number' ? `${value}px` : (RADIUS[value] ?? value);

/**
 * The "nothing here yet" block. Slots are projected with an attribute:
 *
 *   <uif-empty-state title="No invoices" description="They will appear here.">
 *     <svg uifEmptyIcon>…</svg>
 *     <button uifEmptyAction>New invoice</button>
 *     <a uifEmptySecondaryAction href="/help">Learn more</a>
 *   </uif-empty-state>
 */
@Component({
  selector: 'uif-empty-state',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="classes()" [style.--es-radius]="radiusValue()">
      <span aria-hidden="true" [class]="iconClasses()">
        <ng-content select="[uifEmptyIcon]" />
      </span>

      <div class="max-w-sm space-y-1">
        <p class="break-words text-base font-semibold text-[var(--foreground)]">{{ title() }}</p>
        @if (description()) {
          <p class="break-words text-sm leading-relaxed text-[var(--muted)]">{{ description() }}</p>
        }
      </div>

      <div class="mt-1 flex flex-wrap items-center justify-center gap-2 empty:hidden">
        <ng-content select="[uifEmptyAction]" />
        <ng-content select="[uifEmptySecondaryAction]" />
      </div>
    </div>
  `,
})
export class EmptyStateComponent {
  /** Main line. */
  readonly title = input('Nothing here yet');
  /** Two lines of help at most. */
  readonly description = input('');
  /** Error variants use danger. */
  readonly tone = input<EmptyStateTone>('neutral');
  /** Padding and icon size. */
  readonly size = input<EmptyStateSize>('md');
  /** Dashed border around the block. */
  readonly bordered = input(true);
  /** Corner rounding of the dashed border: a token name or a number of pixels. */
  readonly radius = input<Radius | number>('lg');
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly radiusValue = computed(() => radiusOf(this.radius()));

  readonly classes = computed(() =>
    [
      'flex flex-col items-center justify-center px-6 text-center',
      SIZE_MAP[this.size()],
      this.bordered()
        ? 'rounded-[var(--es-radius)] border border-dashed border-[var(--border)]'
        : '',
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' '),
  );

  /** The icon slot: hidden entirely when nothing is projected into it. */
  readonly iconClasses = computed(() =>
    [
      'grid shrink-0 place-items-center [&_svg]:size-full empty:hidden',
      ICON_SIZE[this.size()],
      this.tone() === 'danger' ? 'text-[var(--danger)]' : 'text-[var(--muted)]',
    ].join(' '),
  );
}
