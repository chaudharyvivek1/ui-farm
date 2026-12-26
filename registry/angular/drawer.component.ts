import { Component, HostListener, computed, input, model } from '@angular/core';

type Side = 'left' | 'right' | 'top' | 'bottom';
type Size = 'sm' | 'md' | 'lg' | 'full';

@Component({
  selector: 'uif-drawer',
  standalone: true,
  template: `
    @if (open()) {
      <div class="fixed inset-0 z-50">
        <div
          class="absolute inset-0 bg-[var(--overlay)] backdrop-blur-sm"
          aria-hidden="true"
          (click)="closeOnBackdrop() && close()"
        ></div>

        <div
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="title() || 'Panel'"
          [class]="panelClasses()"
          [attr.style]="panelStyle()"
        >
          @if (title() || showClose()) {
            <header
              class="flex shrink-0 items-start justify-between gap-3 border-b border-[var(--border)] p-4"
            >
              <div class="min-w-0 space-y-0.5">
                @if (title()) {
                  <h2 class="break-words text-base font-semibold text-[var(--foreground)]">
                    {{ title() }}
                  </h2>
                }
                @if (description()) {
                  <p class="break-words text-xs leading-relaxed text-[var(--muted)]">
                    {{ description() }}
                  </p>
                }
              </div>
              @if (showClose()) {
                <button
                  type="button"
                  (click)="close()"
                  aria-label="Close panel"
                  class="shrink-0 rounded-md p-1 text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                >
                  <span aria-hidden="true">&#215;</span>
                </button>
              }
            </header>
          }

          <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4">
            <ng-content />
          </div>

          <footer class="shrink-0 border-t border-[var(--border)] p-4 empty:hidden">
            <ng-content select="[drawer-footer]" />
          </footer>
        </div>
      </div>
    }
  `,
})
export class DrawerComponent {
  /** Two-way bindable: [(open)]="filtersOpen". */
  readonly open = model(false);
  readonly side = input<Side>('right');
  readonly size = input<Size>('md');
  readonly title = input('');
  readonly description = input('');
  readonly closeOnBackdrop = input(true);
  readonly showClose = input(true);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  private readonly sizeMap: Record<Size, string> = {
    sm: '20rem',
    md: '26.25rem',
    lg: '35rem',
    full: '100%',
  };

  private readonly sideClasses: Record<Side, string> = {
    left: 'inset-y-0 start-0 h-full border-e',
    right: 'inset-y-0 end-0 h-full border-s',
    top: 'inset-x-0 top-0 w-full max-h-[85vh] border-b',
    bottom: 'inset-x-0 bottom-0 w-full max-h-[85vh] border-t',
  };

  readonly panelClasses = computed(() => {
    const side = this.side();
    return [
      'absolute flex flex-col border-[var(--border)] bg-[var(--surface)] shadow-lg',
      this.sideClasses[side],
      side === 'left' || side === 'right'
        ? 'w-[var(--drw-size)] max-w-full'
        : '',
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' ');
  });

  /** Width is written as an inline custom property so the class string is fixed. */
  readonly panelStyle = computed(() => `--drw-size:${this.sizeMap[this.size()]}`);

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.close();
  }

  close(): void {
    this.open.set(false);
  }
}
