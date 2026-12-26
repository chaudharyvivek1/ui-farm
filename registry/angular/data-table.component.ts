import { Component, HostListener, computed, input, output, signal } from '@angular/core';
import { DropdownItem, DropdownMenuComponent } from './dropdown-menu.component';

let nextId = 0;

export type ColumnType = 'text' | 'number' | 'currency' | 'date' | 'badge';
export type TableDensity = 'sm' | 'md' | 'lg';

export interface DataTableColumn {
  key: string;
  header: string;
  align?: 'left' | 'center' | 'right';
  /** CSS width, e.g. "180px" or "20%". */
  width?: string;
  sortable?: boolean;
  type?: ColumnType;
  badgeTones?: Record<string, string>;
  /** Hides the column below this breakpoint. */
  hideBelow?: 'sm' | 'md' | 'lg';
  className?: string;
}

export interface DataTableAction {
  label: string;
  danger?: boolean;
  disabled?: boolean;
  hidden?: boolean;
}

const RADIUS: Record<string, string> = {
  none: '0px',
  xs: 'var(--radius-xs)',
  sm: 'var(--radius-sm)',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  xl: 'var(--radius-xl)',
  full: '9999px',
};

/* One density scale, shared with Table. */
const DENSITY: Record<TableDensity, { padX: string; padY: string; headPadY: string; text: string }> = {
  sm: { padX: '0.75rem', padY: '0.5rem', headPadY: '0.5rem', text: '0.75rem' },
  md: { padX: '1rem', padY: '0.875rem', headPadY: '0.75rem', text: '0.875rem' },
  lg: { padX: '1.25rem', padY: '1rem', headPadY: '0.875rem', text: '1rem' },
};

const ALIGN: Record<string, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

const HIDE_BELOW: Record<string, string> = {
  sm: 'hidden sm:table-cell',
  md: 'hidden md:table-cell',
  lg: 'hidden lg:table-cell',
};

const formatIndian = (value: number, decimals: number) => {
  const fixed = Math.abs(value).toFixed(decimals);
  const [whole, fraction] = fixed.split('.');
  let grouped = whole;
  if (whole.length > 3) {
    grouped = `${whole.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',')},${whole.slice(-3)}`;
  }
  return fraction ? `${grouped}.${fraction}` : grouped;
};

const TONES: Record<string, string> = {
  success: 'border-[var(--success)]/25 bg-[var(--success)]/12 text-[var(--success)]',
  warning: 'border-[var(--warning)]/25 bg-[var(--warning)]/12 text-[var(--warning)]',
  danger: 'border-[var(--danger)]/25 bg-[var(--danger)]/12 text-[var(--danger)]',
  primary: 'border-[var(--primary)]/25 bg-[var(--primary)]/12 text-[var(--primary)]',
  default: 'border-[var(--border)] bg-[var(--surface-muted)] text-[var(--foreground)]',
};

@Component({
  selector: 'uif-data-table',
  standalone: true,
  imports: [DropdownMenuComponent],
  template: `
    <div
      class="w-full"
      [style.--tbl-radius]="radiusValue()"
      [style.--tbl-pad-x]="densityVars().padX"
      [style.--tbl-pad-y]="densityVars().padY"
      [style.--tbl-head-pad-y]="densityVars().headPadY"
      [style.--tbl-text]="densityVars().text"
    >
      @if (showColumnControl()) {
        <div class="uif-dt-control relative mb-3 flex justify-end">
          <button
            type="button"
            [attr.aria-expanded]="panelOpen()"
            [attr.aria-controls]="panelId"
            (click)="panelOpen.set(!panelOpen())"
            class="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
          >
            Columns
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="size-3.5 text-[var(--muted)]"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>

          @if (panelOpen()) {
            <div
              [id]="panelId"
              role="group"
              aria-label="Visible columns"
              class="absolute right-0 top-full z-30 mt-2 w-56 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-lg"
            >
              @for (column of columns(); track column.key) {
                <label
                  [class]="
                    'flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm text-[var(--foreground)] ' +
                    (isLocked(column) ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:bg-[var(--surface-muted)]')
                  "
                >
                  <input
                    type="checkbox"
                    [checked]="isVisible(column)"
                    [disabled]="isLocked(column)"
                    (change)="toggleColumn(column.key)"
                    class="size-4 cursor-pointer rounded border border-[var(--border)] accent-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                  />
                  <span class="truncate">{{ column.header }}</span>
                </label>
              }
            </div>
          }
        </div>
      }

      <div class="w-full overflow-x-auto rounded-[var(--tbl-radius)] border border-[var(--border)]">
        <table class="w-full border-collapse text-left text-[length:var(--tbl-text)]">
          @if (caption()) {
            <caption class="border-b border-[var(--border)] px-[var(--tbl-pad-x)] py-2.5 text-left text-xs text-[var(--muted)]">
              {{ caption() }}
            </caption>
          }

          <thead [class]="stickyHeader() ? 'sticky top-0 z-10' : ''">
            <tr class="bg-[var(--surface-muted)]/60">
              @for (column of visibleColumns(); track column.key) {
                <th
                  scope="col"
                  [style.width]="column.width || null"
                  [attr.aria-sort]="ariaSort(column)"
                  [class]="headClasses(column)"
                >
                  @if (sortable() && column.sortable) {
                    <button
                      type="button"
                      (click)="toggleSort(column)"
                      class="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                    >
                      {{ column.header }}
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.4"
                        stroke-linecap="round"
                        [class]="sortIconClasses(column)"
                        aria-hidden="true"
                      >
                        <path d="m6 15 6-6 6 6" />
                      </svg>
                    </button>
                  } @else {
                    {{ column.header }}
                  }
                </th>
              }

              @if (hasActions()) {
                <th
                  scope="col"
                  class="whitespace-nowrap px-[var(--tbl-pad-x)] py-[var(--tbl-head-pad-y)] text-right text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
                >
                  {{ actionsHeader() }}
                </th>
              }
            </tr>
          </thead>

          <tbody class="divide-y divide-[var(--border)]">
            @if (loading()) {
              @for (row of skeletonRows(); track $index) {
                <tr>
                  @for (column of visibleColumns(); track column.key) {
                    <td [class]="cellPadding(column)">
                      <div class="h-3.5 w-3/4 animate-pulse rounded bg-[var(--surface-muted)]"></div>
                    </td>
                  }
                  @if (hasActions()) {
                    <td [class]="cellPadding(null)">
                      <div class="ml-auto h-3.5 w-10 animate-pulse rounded bg-[var(--surface-muted)]"></div>
                    </td>
                  }
                </tr>
              }
            } @else if (pagedRows().length === 0) {
              <tr>
                <td
                  [attr.colspan]="visibleColumns().length + (hasActions() ? 1 : 0)"
                  class="px-4 py-12 text-center text-sm text-[var(--muted)]"
                >
                  {{ empty() }}
                </td>
              </tr>
            } @else {
              @for (row of pagedRows(); track $index; let rowIndex = $index) {
                <tr
                  [attr.tabindex]="onRowClick() ? 0 : null"
                  (click)="handleRowClick(row)"
                  (keydown)="handleRowKeydown($event, row)"
                  [class]="rowClasses(rowIndex)"
                >
                  @for (column of visibleColumns(); track column.key) {
                    <td [class]="cellClasses(column)">
                      @switch (column.type) {
                        @case ('currency') { {{ asCurrency(row[column.key]) }} }
                        @case ('number') { {{ asNumber(row[column.key]) }} }
                        @case ('date') { {{ asDate(row[column.key]) }} }
                        @case ('badge') {
                          <span
                            [class]="
                              'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ' +
                              badgeClass(column, row[column.key])
                            "
                          >
                            <span class="size-1.5 rounded-full bg-current" aria-hidden="true"></span>
                            {{ row[column.key] }}
                          </span>
                        }
                        @default { {{ row[column.key] }} }
                      }
                    </td>
                  }

                  @if (hasActions()) {
                    <td
                      [class]="cellPadding(null) + ' text-right'"
                      (click)="$event.stopPropagation()"
                      (keydown)="$event.stopPropagation()"
                    >
                      @if (showMenu()) {
                        <uif-dropdown-menu [items]="menuItems(row)" width="w-44" />
                      } @else {
                        <span class="inline-flex items-center gap-1">
                          @for (action of visibleActions(row); track action.label) {
                            <button
                              type="button"
                              [disabled]="!!action.disabled"
                              (click)="actionClicked.emit({ action: action.label, row })"
                              [class]="actionClasses(action)"
                            >
                              {{ action.label }}
                            </button>
                          }
                        </span>
                      }
                    </td>
                  }
                </tr>
              }
            }
          </tbody>
        </table>
      </div>

      @if (pageSize() && !loading() && sortedRows().length > pageSize()) {
        <div class="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--muted)]">
          <span>
            Showing {{ currentPage() * pageSize() + 1 }}–{{ min((currentPage() + 1) * pageSize(), sortedRows().length) }}
            of {{ sortedRows().length }}
          </span>
          <span class="flex items-center gap-2">
            <button
              type="button"
              (click)="page.set(currentPage() - 1)"
              [disabled]="currentPage() === 0"
              class="rounded-lg border border-[var(--border)] px-3 py-1.5 font-medium transition-colors hover:border-[var(--primary)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:opacity-40"
            >
              Previous
            </button>
            <span class="tabular-nums">{{ currentPage() + 1 }} / {{ pageCount() }}</span>
            <button
              type="button"
              (click)="page.set(currentPage() + 1)"
              [disabled]="currentPage() >= pageCount() - 1"
              class="rounded-lg border border-[var(--border)] px-3 py-1.5 font-medium transition-colors hover:border-[var(--primary)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:opacity-40"
            >
              Next
            </button>
          </span>
        </div>
      }

      @if (footer()) {
        <div class="mt-3 text-xs text-[var(--muted)]">{{ footer() }}</div>
      }
    </div>
  `,
})
export class DataTableComponent {
  readonly columns = input<DataTableColumn[]>([]);
  readonly data = input<Record<string, unknown>[]>([]);
  /** Row actions — rendered as buttons, or in a menu when there are more than two. */
  readonly actions = input<DataTableAction[]>([]);
  readonly actionsHeader = input('Actions');
  /** "auto" shows buttons for 1–2 actions and a menu beyond that. */
  readonly actionsVariant = input<'auto' | 'inline' | 'menu'>('auto');
  readonly caption = input('');
  readonly loading = input(false);
  readonly loadingRows = input(5);
  readonly empty = input('No records yet.');
  readonly striped = input(false);
  readonly dense = input(false);
  readonly hoverable = input(true);
  readonly stickyHeader = input(false);
  /** Row height and text size. Defaults to "sm" when `dense` is set. */
  readonly density = input<TableDensity | undefined>(undefined);
  /** Corner rounding of the frame: a token name or a number of pixels. */
  readonly radius = input<string | number>('lg');
  /** Which columns are visible, keyed by `column.key`. Missing means visible. */
  readonly columnVisibility = input<Record<string, boolean> | undefined>(undefined);
  /** Initial visibility when the table owns the state. */
  readonly defaultColumnVisibility = input<Record<string, boolean>>({});
  /** Shows the Columns button that toggles columns on and off. */
  readonly showColumnControl = input(false);
  /** Enables click-to-sort on columns marked sortable. */
  readonly sortable = input(false);
  readonly defaultSort = input<{ key: string; direction: 'asc' | 'desc' } | undefined>(undefined);
  /** Client-side pagination. 0 renders every row. */
  readonly pageSize = input(0);
  /** Makes the whole row clickable. */
  readonly onRowClick = input(false);
  readonly footer = input('');

  readonly actionClicked = output<{ action: string; row: Record<string, unknown> }>();
  readonly rowClicked = output<Record<string, unknown>>();
  readonly columnVisibilityChange = output<Record<string, boolean>>();

  readonly panelId = `uif-dt-columns-${++nextId}`;
  readonly panelOpen = signal(false);
  readonly page = signal(0);

  private readonly sortState = signal<{ key: string; direction: 'asc' | 'desc' } | null>(null);
  private readonly internalVisibility = signal<Record<string, boolean> | null>(null);

  readonly sort = computed(() => this.sortState() ?? this.defaultSort() ?? null);

  readonly resolvedDensity = computed<TableDensity>(() =>
    this.density() ?? (this.dense() ? 'sm' : 'md'),
  );

  readonly densityVars = computed(() => DENSITY[this.resolvedDensity()]);

  readonly radiusValue = computed(() =>
    typeof this.radius() === 'number'
      ? `${this.radius()}px`
      : (RADIUS[this.radius() as string] ?? this.radius()),
  );

  readonly visibility = computed<Record<string, boolean>>(
    () => this.columnVisibility() ?? this.internalVisibility() ?? this.defaultColumnVisibility(),
  );

  readonly visibleColumns = computed(() =>
    this.columns().filter((column) => this.visibility()[column.key] ?? true),
  );

  readonly hasActions = computed(() => this.actions().length > 0);

  readonly showMenu = computed(
    () =>
      this.actionsVariant() === 'menu' ||
      (this.actionsVariant() === 'auto' && this.actions().length > 2),
  );

  readonly skeletonRows = computed(() =>
    Array.from({ length: Math.max(1, this.loadingRows()) }),
  );

  readonly sortedRows = computed(() => {
    const current = this.sort();
    if (!current) return this.data();
    return [...this.data()].sort((a, b) => {
      const left = a[current.key] as never;
      const right = b[current.key] as never;

      if (left === right) return 0;
      // Empty cells stay at the bottom in both directions.
      if (left === null || left === undefined || left === '') return 1;
      if (right === null || right === undefined || right === '') return -1;

      const result =
        typeof left === 'number' && typeof right === 'number'
          ? left - right
          : String(left).localeCompare(String(right), 'en-IN', {
              numeric: true,
              sensitivity: 'base',
            });

      return current.direction === 'asc' ? result : -result;
    });
  });

  readonly pageCount = computed(() =>
    this.pageSize() ? Math.max(1, Math.ceil(this.sortedRows().length / this.pageSize())) : 1,
  );

  readonly currentPage = computed(() => Math.min(this.page(), this.pageCount() - 1));

  readonly pagedRows = computed(() => {
    const size = this.pageSize();
    if (!size) return this.sortedRows();
    const start = this.currentPage() * size;
    return this.sortedRows().slice(start, start + size);
  });

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.uif-dt-control')) this.panelOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.panelOpen.set(false);
  }

  /* ------------------------------------------------------------ columns */

  isVisible(column: DataTableColumn): boolean {
    return this.visibility()[column.key] ?? true;
  }

  isLocked(column: DataTableColumn): boolean {
    return this.isVisible(column) && this.visibleColumns().length <= 1;
  }

  toggleColumn(key: string): void {
    const next = !(this.visibility()[key] ?? true);
    // Keep at least one column on screen.
    if (!next && this.visibleColumns().length <= 1) return;
    const map = { ...this.visibility(), [key]: next };
    this.internalVisibility.set(map);
    this.columnVisibilityChange.emit(map);
  }

  /* ------------------------------------------------------------- sorting */

  toggleSort(column: DataTableColumn): void {
    if (!this.sortable() || !column.sortable) return;
    const current = this.sort();
    this.page.set(0);
    if (current?.key !== column.key) {
      this.sortState.set({ key: column.key, direction: 'asc' });
      return;
    }
    this.sortState.set({
      key: column.key,
      direction: current.direction === 'asc' ? 'desc' : 'asc',
    });
  }

  ariaSort(column: DataTableColumn): string | null {
    const current = this.sort();
    if (current?.key !== column.key) return null;
    return current.direction === 'asc' ? 'ascending' : 'descending';
  }

  sortIconClasses(column: DataTableColumn): string {
    const current = this.sort();
    const isSorted = current?.key === column.key;
    return [
      'size-3 transition-transform',
      isSorted ? 'text-[var(--primary)]' : 'opacity-40',
      isSorted && current?.direction === 'desc' ? 'rotate-180' : '',
    ].join(' ');
  }

  /* -------------------------------------------------------------- classes */

  /** Padding and text size read the density variables the host writes. */
  readonly rowPadding = computed(() => 'px-[var(--tbl-pad-x)] py-[var(--tbl-pad-y)]');
  readonly headPadding = computed(() => 'px-[var(--tbl-pad-x)] py-[var(--tbl-head-pad-y)]');

  cellPadding(column: DataTableColumn | null): string {
    return [
      this.rowPadding(),
      column?.hideBelow ? (HIDE_BELOW[column.hideBelow] ?? '') : '',
    ].join(' ');
  }

  headClasses(column: DataTableColumn): string {
    return [
      this.headPadding(),
      'whitespace-nowrap text-xs font-semibold uppercase tracking-wider text-[var(--muted)]',
      ALIGN[column.align ?? 'left'] ?? ALIGN['left'],
      column.hideBelow ? (HIDE_BELOW[column.hideBelow] ?? '') : '',
    ].join(' ');
  }

  cellClasses(column: DataTableColumn): string {
    return [
      this.rowPadding(),
      'text-[var(--muted-foreground)]',
      ALIGN[column.align ?? 'left'] ?? ALIGN['left'],
      column.type === 'number' || column.type === 'currency' ? 'tabular-nums' : '',
      column.type === 'text' && column.align !== 'right' ? 'text-[var(--foreground)]' : '',
      column.hideBelow ? (HIDE_BELOW[column.hideBelow] ?? '') : '',
      column.className ?? '',
    ].join(' ');
  }

  rowClasses(rowIndex: number): string {
    return [
      this.hoverable() ? 'transition-colors hover:bg-[var(--surface-muted)]/50' : '',
      this.striped() && rowIndex % 2 === 1 ? 'bg-[var(--surface-muted)]/25' : '',
      this.onRowClick()
        ? 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--ring)]'
        : '',
    ].join(' ');
  }

  actionClasses(action: DataTableAction): string {
    return [
      'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
      action.danger
        ? 'text-[var(--danger)] hover:bg-[var(--danger)]/10'
        : 'text-[var(--primary)] hover:bg-[var(--primary)]/10',
    ].join(' ');
  }

  /* -------------------------------------------------------------- actions */

  visibleActions(row: Record<string, unknown>): DataTableAction[] {
    return this.actions().filter((action) => !action.hidden);
  }

  menuItems(row: Record<string, unknown>): DropdownItem[] {
    return this.visibleActions(row).map((action, index) => ({
      label: action.label,
      danger: action.danger,
      disabled: action.disabled,
      separatorBefore: Boolean(action.danger) && index > 0,
    }));
  }

  handleRowClick(row: Record<string, unknown>): void {
    if (this.onRowClick()) this.rowClicked.emit(row);
  }

  handleRowKeydown(event: KeyboardEvent, row: Record<string, unknown>): void {
    if (!this.onRowClick()) return;
    // Only the row itself: Enter on an inner button belongs to that button.
    if (event.target !== event.currentTarget) return;
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    this.rowClicked.emit(row);
  }

  /* ----------------------------------------------------------- formatting */

  badgeClass(column: DataTableColumn, value: unknown): string {
    const tone = column.badgeTones?.[String(value)] ?? 'default';
    return TONES[tone] ?? TONES.default;
  }

  asCurrency(value: unknown): string {
    const numeric = Number(value);
    return Number.isNaN(numeric) ? '—' : `₹${formatIndian(numeric, 2)}`;
  }

  asNumber(value: unknown): string {
    const numeric = Number(value);
    return Number.isNaN(numeric) ? '—' : formatIndian(numeric, 0);
  }

  asDate(value: unknown): string {
    const date = new Date(String(value));
    return Number.isNaN(date.getTime())
      ? '—'
      : date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  min(a: number, b: number): number {
    return Math.min(a, b);
  }
}
