import { Component, input, signal } from '@angular/core';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

const SEPARATOR: Record<string, string> = { chevron: '\u203a', slash: '/', dot: '\u00b7' };

/**
 * Hierarchy trail. The last item is the current page; when the trail is
 * longer than maxItems the middle collapses to an ellipsis button.
 */
@Component({
  selector: 'uif-breadcrumbs',
  standalone: true,
  template: `
    <nav aria-label="Breadcrumb" [class]="extraClass()">
      <ol [class]="'flex flex-wrap items-center gap-1.5 text-[var(--muted)] ' + sizeClass()">
        @for (item of visible(); track $index; let i = $index) {
          <li class="flex min-w-0 items-center gap-1.5">
            @if (i > 0) {
              <span aria-hidden="true" class="flex shrink-0 items-center text-[var(--border-strong)]">
                {{ separatorGlyph() }}
              </span>
            }
            @if (isLast(i)) {
              <span aria-current="page" class="max-w-[16rem] truncate font-medium text-[var(--foreground)]">
                {{ item.label }}
              </span>
            } @else if (item.href) {
              <a [href]="item.href" class="max-w-[16rem] truncate rounded-sm hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]">
                {{ item.label }}
              </a>
            } @else {
              <span class="max-w-[16rem] truncate font-medium text-[var(--foreground)]">{{ item.label }}</span>
            }
            @if (isCollapsed() && i === 0) {
              <button
                type="button"
                (click)="expanded.set(true)"
                [attr.aria-label]="'Show ' + hiddenCount() + ' hidden breadcrumbs'"
                class="rounded-sm px-1 leading-none text-[var(--muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
              >
                <span aria-hidden="true">…</span>
              </button>
            }
          </li>
        }
      </ol>
    </nav>
  `,
})
export class BreadcrumbsComponent {
  readonly items = input<BreadcrumbItem[]>([]);
  readonly maxItems = input(4);
  readonly separator = input<'chevron' | 'slash' | 'dot'>('chevron');
  readonly size = input<'sm' | 'md'>('sm');
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly expanded = signal(false);

  isCollapsed(): boolean {
    return !this.expanded() && this.items().length > this.maxItems();
  }

  visible(): BreadcrumbItem[] {
    const items = this.items();
    if (!this.isCollapsed()) return items;
    const tail = Math.max(1, this.maxItems() - 2);
    return [items[0], ...items.slice(Math.max(1, items.length - tail))];
  }

  hiddenCount(): number {
    return this.items().length - this.visible().length;
  }

  isLast(index: number): boolean {
    return index === this.visible().length - 1;
  }

  sizeClass(): string {
    return this.size() === 'sm' ? 'text-xs' : 'text-sm';
  }

  separatorGlyph(): string {
    return SEPARATOR[this.separator()] ?? SEPARATOR['chevron'];
  }
}
