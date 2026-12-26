import { Component, input } from '@angular/core';

export interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

const GAP: Record<string, string> = { sm: 'gap-6', md: 'gap-10', lg: 'gap-16' };
const COLS: Record<number, string> = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-3',
  4: 'sm:grid-cols-4',
  5: 'sm:grid-cols-5',
};

@Component({
  selector: 'uif-footer',
  standalone: true,
  template: `
    <footer [class]="classes()" [style.--ft-bg]="'var(--' + tone() + ')'">
      <div class="mx-auto flex max-w-6xl flex-col gap-12">
        <div [class]="'grid grid-cols-1 ' + colsClass() + ' ' + gapClass()">
          <div class="max-w-xs space-y-3"><ng-content select="[footerBrand]" /></div>

          @for (column of columns(); track column.heading) {
            <div class="min-w-0 space-y-3">
              <h3 class="text-xs font-semibold uppercase tracking-wider text-[var(--foreground)]">
                {{ column.heading }}
              </h3>
              <ul class="space-y-2">
                @for (link of column.links; track link.href) {
                  <li>
                    <a [href]="link.href" [class]="linkClass">{{ link.label }}</a>
                  </li>
                }
              </ul>
            </div>
          }
        </div>

        <ng-content />

        @if (legal().length || bottom()) {
          <div [class]="'flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:justify-between ' + (divider() ? 'border-t border-[var(--border)]' : '')">
            <p class="text-sm">{{ bottom() }}</p>
            @if (legal().length) {
              <ul class="flex flex-wrap gap-4">
                @for (link of legal(); track link.href) {
                  <li><a [href]="link.href" [class]="linkClass">{{ link.label }}</a></li>
                }
              </ul>
            }
          </div>
        }
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly columns = input<FooterColumn[]>([]);
  readonly bottom = input('');
  readonly legal = input<{ label: string; href: string }[]>([]);
  readonly columnCount = input<2 | 3 | 4 | 5>(4);
  readonly gap = input<'sm' | 'md' | 'lg'>('lg');
  readonly divider = input(true);
  readonly tone = input<'surface' | 'background' | 'surface-muted'>('surface');
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly linkClass =
    'rounded-sm text-sm transition-colors hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]';

  colsClass(): string {
    return COLS[this.columnCount()];
  }

  gapClass(): string {
    return GAP[this.gap()];
  }

  classes(): string {
    return [
      'w-full border-t border-[var(--border)] px-6 py-12',
      'bg-[var(--ft-bg)] text-[var(--muted)]',
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' ');
  }
}
