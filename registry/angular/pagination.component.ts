import { CommonModule } from '@angular/common';
import { Component, computed, input, model, output } from '@angular/core';

export type PaginationVariant = 'outline' | 'ghost' | 'solid';

/** A page number, or an ellipsis that jumps five pages in one direction. */
type Cell = number | 'gap';
type Size = 'sm' | 'md' | 'lg';
type Radius = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

const HEIGHT: Record<Size, string> = { sm: '2rem', md: '2.5rem', lg: '3rem' };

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
const radiusOf = (value: Radius | number = 'md') =>
  typeof value === 'number' ? `${value}px` : (RADIUS[value] ?? value);

/** The visible window: first page, last page, siblings, ellipses between. */
function windowed(page: number, count: number, siblings: number): Cell[] {
  const span = siblings * 2 + 5;
  if (count <= span) return Array.from({ length: count }, (_, index) => index + 1);

  const start = Math.max(page - siblings, 2);
  const end = Math.min(page + siblings, count - 1);
  const cells: Cell[] = [1];
  if (start > 2) cells.push('gap');
  for (let p = start; p <= end; p += 1) cells.push(p);
  if (end < count - 1) cells.push('gap');
  cells.push(count);
  return cells;
}

const BUTTON_BASE =
  'grid h-[var(--pg-h)] min-w-9 place-items-center border px-2 text-sm transition-colors duration-[var(--motion-fast)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:pointer-events-none disabled:opacity-40';

const VARIANT_CLASS: Record<PaginationVariant, string> = {
  outline:
    'border-[var(--border)] bg-transparent text-[var(--foreground)] hover:bg-[var(--surface-muted)]',
  ghost:
    'border-transparent bg-transparent text-[var(--foreground)] hover:bg-[var(--surface-muted)]',
  solid:
    'border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--surface-muted)]',
};

@Component({
  selector: 'uif-pagination',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav
      aria-label="Pagination"
      [class]="classes()"
      [style.--pg-h]="heightValue()"
      [style.--pg-radius]="radiusValue()"
    >
      @if (showRangeLabel()) {
        <p class="text-sm text-[var(--muted)]">
          Showing {{ from() }}-{{ to() }} of {{ totalItems() }}
        </p>
      }

      @if (pageSizeOptions().length > 0) {
        <label class="flex items-center gap-2 text-sm text-[var(--muted)]">
          <span class="whitespace-nowrap">Rows per page</span>
          <select
            [value]="pageSize()"
            [disabled]="disabled()"
            (change)="onPageSizeChange($event)"
            class="h-[var(--pg-h)] rounded-[var(--pg-radius)] border border-[var(--border-strong)] bg-[var(--surface)] px-2 text-sm text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
          >
            @for (option of pageSizeOptions(); track option) {
              <option [value]="option">{{ option }}</option>
            }
          </select>
        </label>
      }

      <ul class="ms-auto flex flex-wrap items-center gap-1">
        <li>
          <button
            type="button"
            (click)="go(current() - 1)"
            [disabled]="disabled() || current() === 1"
            aria-label="Previous page"
            [class]="stepButtonClasses()"
          >
            <span class="hidden sm:inline">Previous</span>
            <span class="sm:hidden" aria-hidden="true">&larr;</span>
          </button>
        </li>

        @for (cell of cells(); track $index; let index = $index) {
          @if (cell === 'gap') {
            <li>
              <button
                type="button"
                (click)="go(gapTarget(index))"
                [disabled]="disabled() || gapTarget(index) === current()"
                [attr.aria-label]="isBackwards(index) ? 'Jump back five pages' : 'Jump forward five pages'"
                [class]="gapButtonClasses()"
              >
                <span aria-hidden="true">&hellip;</span>
              </button>
            </li>
          } @else {
            <li>
              <button
                type="button"
                (click)="go(cell)"
                [disabled]="disabled()"
                [attr.aria-current]="cell === current() ? 'page' : null"
                [attr.aria-label]="'Page ' + cell"
                [class]="pageButtonClasses(cell)"
              >
                {{ cell }}
              </button>
            </li>
          }
        }

        <li>
          <button
            type="button"
            (click)="go(current() + 1)"
            [disabled]="disabled() || current() === pages()"
            aria-label="Next page"
            [class]="stepButtonClasses()"
          >
            <span class="hidden sm:inline">Next</span>
            <span class="sm:hidden" aria-hidden="true">&rarr;</span>
          </button>
        </li>
      </ul>
    </nav>
  `,
})
export class PaginationComponent {
  /** Total pages. */
  readonly pageCount = input(1);
  /** Numbers shown on each side of the current page. */
  readonly siblingCount = input(1);
  /** Button height. */
  readonly size = input<Size>('md');
  /** Corner rounding: a token name or a number of pixels. */
  readonly radius = input<Radius | number>('md');
  /** Look of the page buttons. */
  readonly variant = input<PaginationVariant>('outline');
  /** Shows "Showing 21-40 of 312". Needs `totalItems` and `pageSize`. */
  readonly showRange = input(true);
  /** Total number of items, for the range label. */
  readonly totalItems = input<number | undefined>(undefined);
  /** Items per page, for the range maths. */
  readonly pageSize = input<number | undefined>(undefined);
  /** Adds a page-size select. */
  readonly pageSizeOptions = input<number[]>([]);
  /** Disables every control. */
  readonly disabled = input(false);
  /** Two-way bindable: [(page)]="currentPage". */
  readonly page = model(1);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  /** Called with the next page. */
  readonly pageChange = output<number>();
  /** Called when the page size changes. */
  readonly pageSizeChange = output<number>();

  /** Total pages, never less than one. */
  readonly pages = computed(() => Math.max(1, Math.floor(this.pageCount())));
  /** Current page, clamped to the range. */
  readonly current = computed(() => Math.min(Math.max(1, this.page()), this.pages()));
  readonly cells = computed(() =>
    windowed(this.current(), this.pages(), Math.max(0, this.siblingCount())),
  );

  readonly showRangeLabel = computed(
    () =>
      this.showRange() &&
      typeof this.totalItems() === 'number' &&
      typeof this.pageSize() === 'number' &&
      (this.pageSize() as number) > 0,
  );
  readonly from = computed(() =>
    this.showRangeLabel() ? (this.current() - 1) * (this.pageSize() as number) + 1 : 0,
  );
  readonly to = computed(() =>
    this.showRangeLabel()
      ? Math.min(this.current() * (this.pageSize() as number), this.totalItems() as number)
      : 0,
  );

  readonly heightValue = computed(() => HEIGHT[this.size()]);
  readonly radiusValue = computed(() => radiusOf(this.radius()));

  readonly classes = computed(() =>
    ['flex flex-wrap items-center gap-3', this.extraClass()].filter(Boolean).join(' '),
  );

  /** Previous / Next: the variant look with room for a word. */
  stepButtonClasses(): string {
    return [BUTTON_BASE, VARIANT_CLASS[this.variant()], 'rounded-[var(--pg-radius)] px-3'].join(' ');
  }

  gapButtonClasses(): string {
    return [
      BUTTON_BASE,
      'border-transparent bg-transparent text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]',
      'rounded-[var(--pg-radius)]',
    ].join(' ');
  }

  pageButtonClasses(cell: number): string {
    const active = cell === this.current();
    return [
      BUTTON_BASE,
      'rounded-[var(--pg-radius)]',
      active
        ? 'border-[var(--primary)] bg-[var(--primary)] font-semibold text-[var(--primary-foreground)]'
        : VARIANT_CLASS[this.variant()],
    ].join(' ');
  }

  /** Whether the ellipsis at `index` points backwards from the current page. */
  isBackwards(index: number): boolean {
    return index < this.cells().indexOf(this.current());
  }

  /** The page an ellipsis jumps to: five in one direction, clamped. */
  gapTarget(index: number): number {
    const target = this.isBackwards(index) ? this.current() - 5 : this.current() + 5;
    return Math.min(Math.max(target, 1), this.pages());
  }

  go(next: number): void {
    if (this.disabled() || next < 1 || next > this.pages() || next === this.current()) return;
    this.page.set(next);
    this.pageChange.emit(next);
  }

  onPageSizeChange(event: Event): void {
    this.pageSizeChange.emit(Number((event.target as HTMLSelectElement).value));
  }
}
