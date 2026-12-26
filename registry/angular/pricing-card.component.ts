import { Component, computed, input } from '@angular/core';

export type PricingFeature = { label: string; included?: boolean; note?: string };
type Radius = 'none' | 'md' | 'lg' | 'xl';

const RADIUS: Record<Radius, string> = {
  none: '0px',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  xl: 'var(--radius-xl)',
};

@Component({
  selector: 'uif-pricing-card',
  standalone: true,
  template: `
    <div [class]="classes()" [style.--pc-radius]="radiusValue()" [style.--pc-shadow]="shadow()">
      @if (featured()) {
        <span
          class="absolute -top-3 start-6 rounded-full bg-[var(--primary)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--primary-foreground)]"
        >
          {{ badge() }}
        </span>
      }

      <div class="space-y-1">
        <div class="flex flex-wrap items-center gap-2">
          <h3 class="text-base font-semibold text-[var(--foreground)]">{{ name() }}</h3>
          @if (current()) {
            <span
              class="rounded-full bg-[var(--success)]/12 px-2 py-0.5 text-[10px] font-medium text-[var(--success)]"
            >
              Current plan
            </span>
          }
        </div>
        @if (description()) {
          <p class="text-sm leading-relaxed text-[var(--muted)]">{{ description() }}</p>
        }
      </div>

      <div class="flex flex-wrap items-baseline gap-1.5">
        <span class="text-3xl font-bold tabular-nums text-[var(--foreground)]">{{ price() }}</span>
        @if (period()) {
          <span class="text-sm text-[var(--muted)]">{{ period() }}</span>
        }
        @if (originalPrice()) {
          <span class="text-sm text-[var(--muted)] line-through">{{ originalPrice() }}</span>
        }
      </div>

      @if (features().length) {
        <ul class="space-y-2 border-t border-[var(--border)] pt-4">
          @for (f of features(); track $index) {
            <li [class]="rowClass(f)">
              <span aria-hidden="true" [class]="markClass(f)">
                {{ f.included === false ? '×' : '✓' }}
              </span>
              <span class="min-w-0">
                {{ f.label }}
                @if (f.note) {
                  <span class="block text-xs text-[var(--muted)]">{{ f.note }}</span>
                }
              </span>
            </li>
          }
        </ul>
      }

      <div class="mt-auto space-y-2 pt-2">
        <ng-content select="[card-cta]" />
        @if (footnote()) {
          <p class="text-center text-xs text-[var(--muted)]">{{ footnote() }}</p>
        }
      </div>
    </div>
  `,
})
export class PricingCardComponent {
  readonly name = input.required<string>();
  readonly price = input.required<string | number>();
  readonly period = input('/month');
  readonly originalPrice = input('');
  readonly description = input('');
  readonly features = input<PricingFeature[]>([]);
  readonly footnote = input('');
  readonly featured = input(false);
  readonly badge = input('Popular');
  readonly current = input(false);
  readonly radius = input<Radius>('xl');
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly radiusValue = computed(() => RADIUS[this.radius()]);
  readonly shadow = computed(() => (this.featured() ? 'var(--shadow-lg)' : 'var(--shadow-sm)'));

  readonly classes = computed(() =>
    [
      'relative flex min-w-0 flex-col gap-4 border bg-[var(--surface)] p-6',
      'rounded-[var(--pc-radius)] shadow-[var(--pc-shadow)]',
      this.featured()
        ? 'border-[var(--primary)] ring-1 ring-[var(--primary)]'
        : 'border-[var(--border)]',
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' '),
  );

  rowClass(f: PricingFeature): string {
    return [
      'flex items-start gap-2 text-sm',
      f.included === false ? 'text-[var(--muted)]' : 'text-[var(--foreground)]',
    ].join(' ');
  }

  markClass(f: PricingFeature): string {
    return [
      'mt-0.5 grid size-4 shrink-0 place-items-center rounded-full',
      f.included === false
        ? 'bg-[var(--surface-muted)] text-[var(--muted)]'
        : 'bg-[var(--success)]/15 text-[var(--success)]',
    ].join(' ');
  }
}
