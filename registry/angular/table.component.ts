import { Component, computed, input } from '@angular/core';

type TableDensity = 'sm' | 'md' | 'lg';

const RADIUS: Record<string, string> = {
  none: '0px',
  xs: 'var(--radius-xs)',
  sm: 'var(--radius-sm)',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  xl: 'var(--radius-xl)',
  full: '9999px',
};

/* One density scale, shared with DataTable. The header and the cells keep
   separate vertical padding so the header stays a little tighter. */
export const TABLE_DENSITY: Record<
  TableDensity,
  { padX: string; padY: string; headPadY: string; text: string }
> = {
  sm: { padX: '0.75rem', padY: '0.5rem', headPadY: '0.5rem', text: '0.75rem' },
  md: { padX: '1rem', padY: '0.875rem', headPadY: '0.75rem', text: '0.875rem' },
  lg: { padX: '1.25rem', padY: '1rem', headPadY: '0.875rem', text: '1rem' },
};

/** Shared with DataTable: cell alignment. */
export const TABLE_ALIGN = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
} as const;

/** Shared with DataTable: hide a column below a breakpoint. */
export const TABLE_HIDE_BELOW = {
  sm: 'hidden sm:table-cell',
  md: 'hidden md:table-cell',
  lg: 'hidden lg:table-cell',
} as const;

@Component({
  selector: 'uif-table',
  standalone: true,
  template: `
    <div
      class="w-full overflow-x-auto rounded-[var(--tbl-radius)] border border-[var(--border)]"
      [style.--tbl-radius]="radiusValue()"
      [style.--tbl-pad-x]="densityVars().padX"
      [style.--tbl-pad-y]="densityVars().padY"
      [style.--tbl-head-pad-y]="densityVars().headPadY"
      [style.--tbl-text]="densityVars().text"
      [style.--tbl-head-pos]="stickyHeader() ? 'sticky' : 'static'"
    >
      <table [class]="tableClasses()">
        <ng-content />
      </table>
    </div>
  `,
})
export class TableComponent {
  /** Row height and text size. */
  readonly density = input<TableDensity>('md');
  /** Corner rounding of the frame: a token name or a number of pixels. */
  readonly radius = input<string | number>('lg');
  /** Keeps the header row pinned while the body scrolls. */
  readonly stickyHeader = input(false);

  readonly densityVars = computed(() => TABLE_DENSITY[this.density()]);

  readonly radiusValue = computed(() =>
    typeof this.radius() === 'number'
      ? `${this.radius()}px`
      : (RADIUS[this.radius() as string] ?? this.radius()),
  );

  readonly tableClasses = computed(() =>
    ['w-full border-collapse text-left text-[length:var(--tbl-text)]'].join(' '),
  );
}

@Component({
  selector: 'uif-thead',
  standalone: true,
  template: `
    <thead class="bg-[var(--surface-muted)]/60 [position:var(--tbl-head-pos,static)] top-0 z-10">
      <ng-content />
    </thead>
  `,
})
export class TableHeaderComponent {}

@Component({
  selector: 'uif-tbody',
  standalone: true,
  template: `
    <tbody class="divide-y divide-[var(--border)]">
      <ng-content />
    </tbody>
  `,
})
export class TableBodyComponent {}

@Component({
  selector: 'uif-tr',
  standalone: true,
  template: `
    <tr class="transition-colors hover:bg-[var(--surface-muted)]/50">
      <ng-content />
    </tr>
  `,
})
export class TableRowComponent {}

@Component({
  selector: 'uif-th',
  standalone: true,
  template: `
    <th class="whitespace-nowrap px-[var(--tbl-pad-x,1rem)] py-[var(--tbl-head-pad-y,0.75rem)] text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
      <ng-content />
    </th>
  `,
})
export class TableHeadComponent {}

@Component({
  selector: 'uif-td',
  standalone: true,
  template: `
    <td class="px-[var(--tbl-pad-x,1rem)] py-[var(--tbl-pad-y,0.875rem)] text-[var(--muted-foreground)]">
      <ng-content />
    </td>
  `,
})
export class TableCellComponent {}

@Component({
  selector: 'uif-caption',
  standalone: true,
  template: `
    <caption class="px-[var(--tbl-pad-x,1rem)] py-3 text-left text-xs text-[var(--muted)]">
      <ng-content />
    </caption>
  `,
})
export class TableCaptionComponent {}
