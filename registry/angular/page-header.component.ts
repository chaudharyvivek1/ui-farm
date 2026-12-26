import { Component, input } from '@angular/core';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

/** Title block: breadcrumb trail, h1, description, actions and a slot row. */
@Component({
  selector: 'uif-page-header',
  standalone: true,
  template: `
    <div [class]="classes()">
      @if (breadcrumbs().length) {
        <nav aria-label="Breadcrumb" [class]="align() === 'center' ? 'flex justify-center' : ''">
          <ol [class]="'flex flex-wrap items-center gap-1.5 text-xs text-[var(--muted)]'">
            @for (crumb of breadcrumbs(); track $index; let i = $index) {
              <li class="flex min-w-0 items-center gap-1.5">
                @if (i > 0) {
                  <span aria-hidden="true" class="text-[var(--border-strong)]">›</span>
                }
                @if (i === breadcrumbs().length - 1 || !crumb.href) {
                  <span [attr.aria-current]="i === breadcrumbs().length - 1 ? 'page' : null" class="max-w-[16rem] truncate font-medium text-[var(--foreground)]">
                    {{ crumb.label }}
                  </span>
                } @else {
                  <a [href]="crumb.href" class="max-w-[16rem] truncate rounded-sm hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]">
                    {{ crumb.label }}
                  </a>
                }
              </li>
            }
          </ol>
        </nav>
      }

      <div [class]="'flex w-full flex-wrap items-start gap-4 ' + (align() === 'center' ? 'justify-center' : 'justify-between')">
        <div class="min-w-0 space-y-1.5">
          <h1 class="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">{{ title() }}</h1>
          @if (description()) {
            <p class="max-w-2xl text-sm leading-relaxed text-[var(--muted)]">{{ description() }}</p>
          }
        </div>
        <div class="flex shrink-0 flex-wrap items-center gap-2"><ng-content select="[pageHeaderActions]" /></div>
      </div>

      <ng-content />
    </div>
  `,
})
export class PageHeaderComponent {
  readonly title = input.required<string>();
  readonly description = input<string | undefined>(undefined);
  readonly breadcrumbs = input<BreadcrumbItem[]>([]);
  readonly align = input<'start' | 'center'>('start');
  readonly divider = input(false);
  readonly sticky = input(false);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  classes(): string {
    return [
      'flex flex-col gap-4 pb-6',
      this.divider() ? 'border-b border-[var(--border)]' : '',
      this.sticky() ? 'sticky top-[var(--nav-h,64px)] z-30 bg-[var(--background)] backdrop-blur' : '',
      this.align() === 'center' ? 'items-center text-center' : '',
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' ');
  }
}
