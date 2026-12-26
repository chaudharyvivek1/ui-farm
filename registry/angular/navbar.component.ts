import { Component, input, output, signal } from '@angular/core';

export interface NavLink {
  label: string;
  href: string;
  active?: boolean;
  children?: { label: string; href: string }[];
}

const RADIUS: Record<string, string> = {
  none: '0px', xs: 'var(--radius-xs)', sm: 'var(--radius-sm)', md: 'var(--radius-md)',
  lg: 'var(--radius-lg)', xl: 'var(--radius-xl)', full: '9999px',
};
const SHADOW: Record<string, string> = {
  none: 'none', sm: 'var(--shadow-sm)', md: 'var(--shadow-md)',
};
const ALIGN: Record<string, string> = { start: 'me-auto', center: 'mx-auto', end: 'ms-auto' };

@Component({
  selector: 'uif-navbar',
  standalone: true,
  template: `
    <header
      [class]="classes()"
      [style.--nav-h]="height() + 'px'"
      [style.--nav-radius]="radiusValue()"
      [style.--nav-bg]="background()"
      [style.--nav-shadow]="shadowValue()"
    >
      <div class="flex shrink-0 items-center gap-2"><ng-content select="[navbarBrand]" /></div>

      <nav aria-label="Main" [class]="'flex items-center gap-1 ' + alignClass()">
        @for (link of links(); track link.href) {
          <a
            [href]="link.href"
            [attr.aria-current]="isActive(link) ? 'page' : null"
            (click)="navigate.emit(link)"
            [class]="linkClass(link)"
          >
            {{ link.label }}
          </a>
        }
      </nav>

      <div class="flex shrink-0 items-center gap-2 ms-auto">
        <ng-content select="[navbarActions]" />
        <button
          type="button"
          (click)="menuOpen.set(!menuOpen())"
          [attr.aria-expanded]="menuOpen()"
          [attr.aria-label]="menuOpen() ? 'Close menu' : 'Open menu'"
          class="grid size-10 place-items-center rounded-[var(--radius-sm)] text-[var(--foreground)] hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
        >
          <svg viewBox="0 0 24 24" class="size-5" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <path [attr.d]="menuOpen() ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'" />
          </svg>
        </button>
      </div>

      @if (menuOpen()) {
        <div class="absolute inset-x-0 top-full z-40 border-b border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow-md)]">
          <nav aria-label="Mobile" class="flex flex-col gap-1">
            @for (link of links(); track link.href) {
              <a
                [href]="link.href"
                (click)="navigate.emit(link); menuOpen.set(false)"
                class="rounded-[var(--radius-sm)] px-3 py-3 text-base text-[var(--foreground)] hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
              >
                {{ link.label }}
              </a>
              @for (child of link.children ?? []; track child.href) {
                <a
                  [href]="child.href"
                  (click)="menuOpen.set(false)"
                  class="ms-3 rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--muted-foreground)] hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                >
                  {{ child.label }}
                </a>
              }
            }
          </nav>
        </div>
      }
    </header>
  `,
})
export class NavbarComponent {
  readonly links = input<NavLink[]>([]);
  readonly height = input(64);
  readonly radius = input('none');
  readonly tone = input<'surface' | 'background' | 'transparent'>('surface');
  readonly blur = input(false);
  readonly bordered = input(true);
  readonly sticky = input(true);
  readonly elevation = input<'none' | 'sm' | 'md'>('none');
  readonly align = input<'start' | 'center' | 'end'>('start');
  readonly activeHref = input<string | undefined>(undefined);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');
  readonly navigate = output<NavLink>();
  readonly menuOpen = signal(false);
  isActive(link: NavLink): boolean {
    return link.active === true || (this.activeHref() !== undefined && link.href === this.activeHref());
  }
  alignClass(): string {
    return ALIGN[this.align()];
  }
  linkClass(link: NavLink): string {
    return [
      'rounded-[var(--radius-sm)] px-3 py-2 text-sm transition-colors',
      'text-[var(--muted-foreground)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
      this.isActive(link) ? 'font-medium text-[var(--foreground)]' : '',
    ]
      .filter(Boolean)
      .join(' ');
  }
  radiusValue(): string {
    return RADIUS[this.radius()] ?? this.radius();
  }
  shadowValue(): string {
    return SHADOW[this.elevation()] ?? 'none';
  }
  background(): string {
    if (this.tone() === 'transparent') return 'transparent';
    return this.blur()
      ? `color-mix(in srgb, var(--${this.tone()}) 80%, transparent)`
      : `var(--${this.tone()})`;
  }
  classes(): string {
    return [
      'z-40 flex w-full items-center gap-3 px-4 sm:px-6 h-[var(--nav-h)]',
      'rounded-[var(--nav-radius)] bg-[var(--nav-bg)] shadow-[var(--nav-shadow)]',
      this.bordered() ? 'border-b border-[var(--border)]' : '',
      this.blur() ? 'backdrop-blur-md' : '',
      this.sticky() ? 'sticky top-0' : 'relative',
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' ');
  }
}
