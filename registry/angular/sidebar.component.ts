import { Component, computed, input, output, signal } from '@angular/core';

export interface SidebarItem {
  id: string;
  label: string;
  href?: string;
  badge?: string | number;
  badgeTone?: 'primary' | 'accent' | 'danger';
  active?: boolean;
  disabled?: boolean;
  children?: SidebarItem[];
}

const HEIGHT: Record<string, string> = { sm: '2rem', md: '2.5rem', lg: '3rem' };
const PAD: Record<string, string> = { none: '0', sm: '0.75rem', md: '1rem', lg: '1.5rem', xl: '2rem' };
const RADIUS: Record<string, string> = {
  none: '0px', xs: 'var(--radius-xs)', sm: 'var(--radius-sm)', md: 'var(--radius-md)',
  lg: 'var(--radius-lg)', xl: 'var(--radius-xl)', full: '9999px',
};
const SHADOW: Record<string, string> = {
  none: 'none', sm: 'var(--shadow-sm)', md: 'var(--shadow-md)', lg: 'var(--shadow-lg)',
};

@Component({
  selector: 'uif-sidebar',
  standalone: true,
  template: `
    <aside
      [class]="classes()"
      [attr.data-collapsed]="isCollapsed() || null"
      [attr.aria-label]="ariaLabel()"
      [style.--sb-width]="widthValue()"
      [style.--sb-radius]="radiusValue()"
      [style.--sb-pad]="padValue()"
      [style.--sb-item-h]="itemHeight()"
      [style.--sb-bg]="'var(--' + tone() + ')'"
      [style.--sb-shadow]="shadowValue()"
      [style.width]="'var(--sb-width)'"
    >
      <div class="mb-2 shrink-0 empty:hidden"><ng-content select="[sidebarHeader]" /></div>

      <nav class="flex min-h-0 flex-1 flex-col gap-0.5">
        @if (!items().length) {
          <p class="px-2.5 py-2 text-xs text-[var(--muted)]">No navigation items</p>
        }
        <ul class="flex flex-col gap-0.5">
          @for (item of items(); track item.id) {
            <li>
              <a
                [href]="item.href || '#'"
                [attr.aria-current]="isActive(item) ? 'page' : null"
                [attr.aria-disabled]="item.disabled || null"
                [class]="itemClasses(item)"
              >
                <span class="truncate" [class.sr-only]="isCollapsed()">{{ item.label }}</span>
                @if (item.badge !== undefined && !isCollapsed()) {
                  <span class="ms-auto rounded-full bg-[var(--primary)]/15 px-1.5 py-0.5 text-[11px] leading-none">
                    {{ item.badge }}
                  </span>
                }
              </a>
              @if (item.children?.length && !isCollapsed()) {
                <ul class="ms-5 mt-0.5 flex flex-col gap-0.5 border-s border-[var(--border)] ps-2">
                  @for (child of item.children ?? []; track child.id) {
                    <li><a [href]="child.href || '#'" [class]="itemClasses(child)">{{ child.label }}</a></li>
                  }
                </ul>
              }
            </li>
          }
        </ul>
      </nav>

      @if (collapsible()) {
        <button
          type="button"
          (click)="toggle()"
          [attr.aria-expanded]="!isCollapsed()"
          [attr.aria-label]="isCollapsed() ? 'Expand sidebar' : 'Collapse sidebar'"
          class="mt-auto grid h-8 w-full place-items-center rounded-[var(--radius-sm)] text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
        >
          <svg viewBox="0 0 24 24" class="size-4" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
            <path [attr.d]="isCollapsed() ? 'M9 6l6 6-6 6' : 'M15 6l-6 6 6 6'" />
          </svg>
        </button>
      }

      <div class="mt-2 shrink-0 empty:hidden"><ng-content select="[sidebarFooter]" /></div>
    </aside>
  `,
})
export class SidebarComponent {
  readonly items = input<SidebarItem[]>([]);
  readonly width = input<number | string>(280);
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly radius = input<string>('lg');
  readonly tone = input<'surface' | 'surface-muted' | 'background'>('surface');
  readonly elevation = input<'none' | 'sm' | 'md' | 'lg'>('sm');
  readonly padding = input<string>('sm');
  readonly collapsible = input(false);
  readonly collapsed = input(false);
  readonly activeHref = input<string | undefined>(undefined);
  readonly sticky = input(true);
  readonly ariaLabel = input('Sidebar');
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');
  readonly collapsedChange = output<boolean>();
  private readonly inner = signal(false);
  readonly isCollapsed = computed(() => this.collapsed() || (this.collapsible() && this.inner()));
  toggle(): void {
    const next = !this.isCollapsed();
    this.inner.set(next);
    this.collapsedChange.emit(next);
  }
  isActive(item: SidebarItem): boolean {
    return item.active === true || (this.activeHref() !== undefined && item.href === this.activeHref());
  }
  itemClasses(item: SidebarItem): string {
    return [
      'flex w-full items-center gap-2.5 rounded-[var(--radius-sm)] px-2.5 h-[var(--sb-item-h)]',
      'text-[var(--muted-foreground)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
      this.isActive(item) ? 'bg-[var(--primary)]/12 font-medium text-[var(--foreground)]' : '',
      item.disabled ? 'pointer-events-none opacity-40' : '',
    ]
      .filter(Boolean)
      .join(' ');
  }
  widthValue(): string {
    const value = this.width();
    return this.isCollapsed() ? '64px' : typeof value === 'number' ? `${value}px` : value;
  }
  radiusValue(): string {
    return RADIUS[this.radius()] ?? this.radius();
  }
  padValue(): string {
    return PAD[this.padding()] ?? this.padding();
  }
  itemHeight(): string {
    return HEIGHT[this.size()];
  }
  shadowValue(): string {
    return SHADOW[this.elevation()] ?? 'none';
  }
  classes(): string {
    return [
      'flex shrink-0 flex-col gap-1 overflow-y-auto border border-[var(--border)]',
      'rounded-[var(--sb-radius)] bg-[var(--sb-bg)] p-[var(--sb-pad)] shadow-[var(--sb-shadow)]',
      'transition-[width] duration-200 motion-reduce:transition-none',
      this.sticky() ? 'sticky top-0 max-h-dvh' : '',
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' ');
  }
}
