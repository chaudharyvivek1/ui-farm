import { CommonModule } from '@angular/common';
import { Component, TemplateRef, computed, contentChild, input, output } from '@angular/core';

export type ListItem = {
  id: string;
  title: string;
  subtitle?: string;
  href?: string;
  /** Leading slot, e.g. an emoji or initials. */
  leading?: string;
  /** Trailing slot, e.g. a count or a date. */
  trailing?: string;
  disabled?: boolean;
};

export type ListVariant = 'plain' | 'cards' | 'dense';

type Radius = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
type Gap = 'none' | 'xs' | 'sm' | 'md' | 'lg';

const RADIUS: Record<Radius, string> = {
  none: '0px',
  xs: 'var(--radius-xs)',
  sm: 'var(--radius-sm)',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  xl: 'var(--radius-xl)',
  full: '9999px',
};

const GAP: Record<Gap, string> = {
  none: '0',
  xs: '0.25rem',
  sm: '0.5rem',
  md: '0.75rem',
  lg: '1rem',
};

/** Resolve a radius token, a pixel count or any CSS length. */
const radiusOf = (value: Radius | number = 'lg') =>
  typeof value === 'number' ? `${value}px` : (RADIUS[value] ?? value);

/** Resolve a gap token, a pixel count or any CSS length. */
const gapOf = (value: Gap | number = 'sm') =>
  typeof value === 'number' ? `${value}px` : (GAP[value] ?? value);

/**
 * Rows with an optional leading and trailing slot. The React `renderItem`
 * callback becomes a projected template:
 *
 *   <uif-list [items]="rows">
 *     <ng-template #listRow let-item><span>{{ item.title }}</span></ng-template>
 *   </uif-list>
 */
@Component({
  selector: 'uif-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="classes()" [style.--ls-radius]="radiusValue()" [style.--ls-gap]="gapValue()">
      <div class="mb-2 flex items-center justify-between gap-3 empty:hidden">
        <ng-content select="[uifListHeader]" />
      </div>

      @if (loading()) {
        <ul [class]="listClasses()" aria-hidden="true">
          @for (row of skeletonRows; track row) {
            <li [class]="skeletonRowClasses()">
              <span class="size-8 shrink-0 animate-pulse rounded-full bg-[var(--surface-muted)]"></span>
              <span class="flex-1 space-y-1.5">
                <span class="block h-3.5 w-1/3 animate-pulse rounded-md bg-[var(--surface-muted)]"></span>
                <span class="block h-3.5 w-1/2 animate-pulse rounded-md bg-[var(--surface-muted)]"></span>
              </span>
            </li>
          }
        </ul>
      } @else if (items().length === 0) {
        <div
          class="grid place-items-center gap-1 rounded-[var(--ls-radius)] border border-dashed border-[var(--border)] px-4 py-10 text-center"
        >
          <p class="text-sm font-medium text-[var(--foreground)]">{{ emptyTitle() }}</p>
          <p class="text-xs text-[var(--muted)]">{{ emptyDescription() }}</p>
        </div>
      } @else {
        <ul [class]="listClasses()">
          @for (item of items(); track item.id) {
            <li>
              @if (selectable()) {
                <button
                  type="button"
                  [class]="rowClasses(item)"
                  [attr.aria-current]="selectedId() === item.id ? 'true' : null"
                  [disabled]="!!item.disabled"
                  (click)="select.emit(item)"
                >
                  <ng-container
                    *ngTemplateOutlet="rowTemplate() ?? body; context: { $implicit: item }"
                  />
                </button>
              } @else if (item.href) {
                <a
                  [href]="item.href"
                  [class]="rowClasses(item)"
                  [attr.aria-current]="selectedId() === item.id ? 'true' : null"
                  [attr.aria-disabled]="item.disabled || null"
                >
                  <ng-container
                    *ngTemplateOutlet="rowTemplate() ?? body; context: { $implicit: item }"
                  />
                </a>
              } @else {
                <div [class]="rowClasses(item)" [attr.aria-disabled]="item.disabled || null">
                  <ng-container
                    *ngTemplateOutlet="rowTemplate() ?? body; context: { $implicit: item }"
                  />
                </div>
              }
            </li>
          }
        </ul>
      }
    </div>

    <ng-template #body let-item>
      @if (item.leading) {
        <span class="shrink-0">{{ item.leading }}</span>
      }
      <span class="min-w-0 flex-1 space-y-0.5">
        <span class="block truncate text-sm font-medium text-[var(--foreground)]">{{ item.title }}</span>
        @if (item.subtitle) {
          <span class="block truncate text-xs text-[var(--muted)]">{{ item.subtitle }}</span>
        }
      </span>
      @if (item.trailing) {
        <span class="shrink-0 text-xs text-[var(--muted)]">{{ item.trailing }}</span>
      }
    </ng-template>
  `,
})
export class ListComponent {
  /** Rows. */
  readonly items = input<ListItem[]>([]);
  /** Row treatment: divided rows, cards with a gap, or tighter rows. */
  readonly variant = input<ListVariant>('plain');
  /** Hairline between rows. */
  readonly dividers = input(true);
  /** Rows become buttons with a selected state. */
  readonly selectable = input(false);
  /** Currently selected row. */
  readonly selectedId = input<string | undefined>(undefined);
  /** Skeleton rows instead of the items. */
  readonly loading = input(false);
  /** Corner rounding of card rows: a token name or a number of pixels. */
  readonly radius = input<Radius | number>('lg');
  /** Gap between the row slots: a token name or a number of pixels. */
  readonly gap = input<Gap | number>('sm');
  /** Shown when `items` is empty. */
  readonly emptyTitle = input('Nothing to show');
  readonly emptyDescription = input('Items will appear here.');
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  /** Called when a row is chosen. */
  readonly select = output<ListItem>();

  /** Replaces the default row body when a `#listRow` template is projected. */
  readonly rowTemplate = contentChild<TemplateRef<{ $implicit: ListItem }>>('listRow');

  readonly skeletonRows = [0, 1, 2];

  readonly cards = computed(() => this.variant() === 'cards');

  readonly radiusValue = computed(() => radiusOf(this.radius()));
  readonly gapValue = computed(() => gapOf(this.gap()));

  readonly classes = computed(() =>
    ['w-full', this.extraClass()].filter(Boolean).join(' '),
  );

  readonly listClasses = computed(() =>
    this.cards()
      ? 'w-full space-y-[var(--ls-gap)]'
      : this.dividers()
        ? 'w-full divide-y divide-[var(--border)]'
        : 'w-full',
  );

  rowClasses(item: ListItem): string {
    return [
      'flex w-full items-center gap-[var(--ls-gap)] text-left transition-colors duration-150',
      this.variant() === 'dense' ? 'px-3 py-2' : 'px-4 py-3',
      this.cards() &&
        'rounded-[var(--ls-radius)] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-sm)]',
      this.cards() && 'hover:border-[var(--primary)]/40',
      !this.cards() && 'hover:bg-[var(--surface-muted)]',
      this.selectable() &&
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
      this.selectedId() === item.id && 'bg-[var(--primary)]/10',
      item.disabled && 'pointer-events-none opacity-50',
    ]
      .filter(Boolean)
      .join(' ');
  }

  skeletonRowClasses(): string {
    return [
      'flex items-center gap-[var(--ls-gap)]',
      this.variant() === 'dense' ? 'px-3 py-2' : 'px-4 py-3',
      this.cards() &&
        'rounded-[var(--ls-radius)] border border-[var(--border)] bg-[var(--surface)]',
    ]
      .filter(Boolean)
      .join(' ');
  }
}
