import { Component, ElementRef, HostListener, computed, input, signal, viewChild } from '@angular/core';

export interface DropdownItem {
  label: string;
  href?: string;
  icon?: string;
  danger?: boolean;
  disabled?: boolean;
  /** Renders a divider above this item. */
  separatorBefore?: boolean;
  /** Shortcut hint on the right, e.g. "⌘K". */
  shortcut?: string;
  /** Renders the item as a checkbox: a tick and aria-checked follow this. */
  checked?: boolean;
  /** Nested items, shown as a submenu while the depth limit allows it. */
  items?: DropdownItem[];
}

export interface DropdownSection {
  heading?: string;
  items: DropdownItem[];
}

type Size = 'sm' | 'md' | 'lg';

/* Item height and text size. */
const SIZES: Record<Size, string> = {
  sm: 'gap-2 px-2.5 py-1.5 text-xs',
  md: 'gap-2.5 px-3 py-2 text-sm',
  lg: 'gap-3 px-3.5 py-2.5 text-base',
};

@Component({
  selector: 'uif-dropdown-menu',
  standalone: true,
  template: `
    <div class="relative inline-flex">
      <button
        type="button"
        aria-haspopup="menu"
        [attr.aria-expanded]="open()"
        class="inline-flex size-8 items-center justify-center rounded-lg text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
        (click)="toggle()"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" class="size-4" aria-hidden="true">
          <circle cx="12" cy="5" r="1.7" />
          <circle cx="12" cy="12" r="1.7" />
          <circle cx="12" cy="19" r="1.7" />
        </svg>
      </button>

      @if (open()) {
        <div
          #menu
          role="menu"
          [class]="menuClasses()"
        >
          @for (group of groups(); track $index; let groupIndex = $index) {
            <div>
              @if (group.heading) {
                <p class="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                  {{ group.heading }}
                </p>
              }

              @for (item of group.items; track $index; let itemIndex = $index) {
                @if (item.separatorBefore) {
                  <div class="my-1 h-px bg-[var(--border)]" role="separator"></div>
                }

                @if (canNest(item)) {
                  <div class="relative">
                    <button
                      type="button"
                      role="menuitem"
                      aria-haspopup="menu"
                      [attr.aria-expanded]="submenuOpen() === keyOf(groupIndex, itemIndex)"
                      [disabled]="!!item.disabled"
                      [attr.aria-disabled]="item.disabled || null"
                      [class]="itemClasses(item)"
                      (click)="toggleSubmenu(keyOf(groupIndex, itemIndex))"
                    >
                      <span class="flex-1 truncate">{{ item.label }}</span>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="size-3.5 shrink-0 text-[var(--muted)]"
                        aria-hidden="true"
                      >
                        <path d="m9 6 6 6-6 6" />
                      </svg>
                    </button>

                    @if (submenuOpen() === keyOf(groupIndex, itemIndex)) {
                      <div
                        role="menu"
                        class="absolute left-full top-0 z-40 ml-1 min-w-44 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-lg"
                      >
                        @for (child of item.items ?? []; track $index) {
                          @if (child.separatorBefore) {
                            <div class="my-1 h-px bg-[var(--border)]" role="separator"></div>
                          }
                          @if (child.href && !child.disabled) {
                            <a
                              [attr.role]="child.checked === undefined ? 'menuitem' : 'menuitemcheckbox'"
                              [href]="child.href"
                              [attr.aria-checked]="child.checked ?? null"
                              [class]="itemClasses(child)"
                              (click)="close()"
                            >{{ child.label }}</a>
                          } @else {
                            <button
                              type="button"
                              [attr.role]="child.checked === undefined ? 'menuitem' : 'menuitemcheckbox'"
                              [attr.aria-checked]="child.checked ?? null"
                              [disabled]="!!child.disabled"
                              [attr.aria-disabled]="child.disabled || null"
                              [class]="itemClasses(child)"
                              (click)="choose(child)"
                            >{{ child.label }}</button>
                          }
                        }
                      </div>
                    }
                  </div>
                } @else if (item.href && !item.disabled) {
                  <a
                    [attr.role]="item.checked === undefined ? 'menuitem' : 'menuitemcheckbox'"
                    [href]="item.href"
                    [attr.aria-checked]="item.checked ?? null"
                    [class]="itemClasses(item)"
                    (click)="close()"
                  >
                    @if (item.checked !== undefined) {
                      <span class="flex size-4 shrink-0 items-center justify-center text-[var(--primary)]">
                        @if (item.checked) {
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"
                            stroke-linecap="round" stroke-linejoin="round" class="size-3.5" aria-hidden="true">
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        }
                      </span>
                    }
                    <span class="flex-1 truncate">{{ item.label }}</span>
                    @if (item.shortcut) {
                      <span class="font-mono text-[11px] text-[var(--muted)]">{{ item.shortcut }}</span>
                    }
                  </a>
                } @else {
                  <button
                    type="button"
                    [attr.role]="item.checked === undefined ? 'menuitem' : 'menuitemcheckbox'"
                    [attr.aria-checked]="item.checked ?? null"
                    [disabled]="!!item.disabled"
                    [attr.aria-disabled]="item.disabled || null"
                    [class]="itemClasses(item)"
                    (click)="choose(item)"
                  >
                    @if (item.checked !== undefined) {
                      <span class="flex size-4 shrink-0 items-center justify-center text-[var(--primary)]">
                        @if (item.checked) {
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"
                            stroke-linecap="round" stroke-linejoin="round" class="size-3.5" aria-hidden="true">
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        }
                      </span>
                    }
                    <span class="flex-1 truncate">{{ item.label }}</span>
                    @if (item.shortcut) {
                      <span class="font-mono text-[11px] text-[var(--muted)]">{{ item.shortcut }}</span>
                    }
                  </button>
                }
              }
            </div>
          }
        </div>
      }
    </div>
  `,
})
export class DropdownMenuComponent {
  readonly items = input<DropdownItem[]>([]);
  /** Grouped items with an optional heading; replaces `items` when set. */
  readonly sections = input<DropdownSection[] | undefined>(undefined);
  readonly align = input<'start' | 'end'>('end');
  /** Menu width, e.g. "w-56". */
  readonly width = input('w-52');
  /** Item height and text size. */
  readonly size = input<Size>('md');
  /** How many levels of menu may render. 1 flattens submenus, 2 allows one. */
  readonly maxDepth = input(2);

  readonly open = signal(false);
  /** Which submenu is open, keyed "groupIndex:itemIndex". */
  readonly submenuOpen = signal<string | null>(null);

  readonly menu = viewChild<ElementRef<HTMLDivElement>>('menu');

  readonly groups = computed<DropdownSection[]>(
    () => this.sections() ?? [{ items: this.items() }],
  );

  readonly menuClasses = computed(() =>
    [
      'absolute top-full z-40 mt-2 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-lg',
      this.width(),
      this.align() === 'end' ? 'right-0' : 'left-0',
    ].join(' '),
  );

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('uif-dropdown-menu')) this.close();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.close();
    const root = (document.querySelector('uif-dropdown-menu') as HTMLElement | null) ?? null;
    root?.querySelector<HTMLElement>('[aria-haspopup="menu"]')?.focus();
  }

  toggle(): void {
    this.open.set(!this.open());
    if (this.open()) {
      setTimeout(() => this.menu()?.nativeElement.querySelector<HTMLElement>('[role^="menuitem"]')?.focus());
    }
  }

  close(): void {
    this.open.set(false);
    this.submenuOpen.set(null);
  }

  choose(item: DropdownItem): void {
    if (item.disabled) return;
    this.close();
  }

  keyOf(groupIndex: number, itemIndex: number): string {
    return `${groupIndex}:${itemIndex}`;
  }

  canNest(item: DropdownItem): boolean {
    return (item.items?.length ?? 0) > 0 && this.maxDepth() > 1;
  }

  toggleSubmenu(key: string): void {
    this.submenuOpen.set(this.submenuOpen() === key ? null : key);
  }

  itemClasses(item: DropdownItem): string {
    return [
      'flex w-full items-center rounded-lg text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--ring)]',
      SIZES[this.size()],
      item.disabled
        ? 'cursor-not-allowed text-[var(--muted)]/50'
        : item.danger
          ? 'text-[var(--danger)] hover:bg-[var(--danger)]/10'
          : 'text-[var(--foreground)] hover:bg-[var(--surface-muted)]',
    ].join(' ');
  }
}
