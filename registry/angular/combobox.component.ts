import { Component, computed, input, model, signal } from '@angular/core';

export type ComboboxOption = {
  value: string;
  label: string;
  description?: string;
  group?: string;
  disabled?: boolean;
};

type Size = 'sm' | 'md' | 'lg';

@Component({
  selector: 'uif-combobox',
  standalone: true,
  template: `
    <div class="relative w-full" [class]="extraClass()">
      @if (label()) {
        <label class="mb-1.5 block text-sm font-medium text-[var(--foreground)]" [for]="inputId">{{ label() }}</label>
      }

      <div class="relative">
        <input
          [id]="inputId"
          type="text"
          role="combobox"
          aria-autocomplete="list"
          autoComplete="off"
          [value]="query()"
          [placeholder]="placeholder()"
          [disabled]="disabled()"
          [attr.aria-expanded]="open()"
          [attr.aria-controls]="inputId + '-list'"
          [attr.aria-invalid]="invalid() || null"
          (input)="onInput($event)"
          (focus)="open.set(true)"
          (keydown)="onKeyDown($event)"
          [class]="fieldClasses()"
        />
        @if (clearable() && value()) {
          <button
            type="button"
            aria-label="Clear selection"
            (click)="clear()"
            class="absolute end-2 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-[var(--radius-xs)] text-[var(--muted)] hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="size-4" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        }
      </div>

      @if (open() && !disabled()) {
        <div class="absolute inset-x-0 top-full z-20 mt-1 overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-raised)] shadow-[var(--shadow-md)]">
          @if (filtered().length === 0) {
            <p class="px-3 py-2.5 text-sm text-[var(--muted)]" role="status">{{ emptyText() }}</p>
          } @else {
            <div [id]="inputId + '-list'" role="listbox" class="max-h-60 overflow-y-auto py-1">
              @for (option of filtered(); track option.value; let index = $index) {
                <button
                  type="button"
                  role="option"
                  [attr.aria-selected]="value() === option.value"
                  [disabled]="!!option.disabled"
                  (mouseenter)="active.set(index)"
                  (click)="pick(option)"
                  [class]="optionClasses(index, option)"
                >
                  <span class="flex min-w-0 flex-1 flex-col">
                    <span class="truncate text-[var(--foreground)]">{{ option.label }}</span>
                    @if (option.description) {
                      <span class="truncate text-xs text-[var(--muted)]">{{ option.description }}</span>
                    }
                  </span>
                  @if (value() === option.value) {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="size-4 shrink-0 text-[var(--primary)]" aria-hidden="true">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  }
                </button>
              }
            </div>
          }
        </div>
      }
    </div>
  `,
})
export class ComboboxComponent {
  readonly options = input<ComboboxOption[]>([]);
  readonly placeholder = input('Search...');
  readonly emptyText = input('No matches.');
  readonly label = input('');
  readonly size = input<Size>('md');
  readonly invalid = input(false);
  readonly disabled = input(false);
  readonly clearable = input(true);
  /** Two-way bindable: [(value)]="clientId". */
  readonly value = model('');
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly open = signal(false);
  readonly query = signal('');
  readonly active = signal(0);
  readonly inputId = `uif-combobox-${Math.random().toString(36).slice(2, 9)}`;

  private readonly heights: Record<Size, string> = { sm: 'h-8 text-xs', md: 'h-10 text-sm', lg: 'h-12 text-base' };

  readonly filtered = computed(() => {
    const needle = this.query().trim().toLowerCase();
    if (!needle) return this.options();
    return this.options().filter((option) => option.label.toLowerCase().includes(needle));
  });

  readonly fieldClasses = computed(() =>
    [
      'w-full rounded-[var(--radius-md)] border bg-[var(--surface)] px-3 pe-9 text-[var(--foreground)] outline-none placeholder:text-[var(--muted)]/70',
      'focus-visible:ring-2 focus-visible:ring-[var(--ring)]/30',
      this.heights[this.size()],
      this.invalid() ? 'border-[var(--danger)]' : 'border-[var(--border-strong)]',
      this.disabled() ? 'cursor-not-allowed opacity-60' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );

  optionClasses(index: number, option: ComboboxOption): string {
    return [
      'flex w-full items-center gap-2 px-3 py-2 text-start text-sm transition-colors',
      index === this.active() ? 'bg-[var(--surface-muted)]' : '',
      option.disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:bg-[var(--surface-muted)]',
    ]
      .filter(Boolean)
      .join(' ');
  }

  onInput(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
    this.active.set(0);
    this.open.set(true);
  }

  onKeyDown(event: KeyboardEvent): void {
    const last = Math.max(this.filtered().length - 1, 0);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.open.set(true);
      this.active.set(Math.min(this.active() + 1, last));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.active.set(Math.max(this.active() - 1, 0));
    } else if (event.key === 'Enter' && this.open()) {
      event.preventDefault();
      this.pick(this.filtered()[this.active()]);
    } else if (event.key === 'Escape') {
      this.open.set(false);
      this.query.set('');
    }
  }

  pick(option: ComboboxOption | undefined): void {
    if (!option || option.disabled) return;
    this.value.set(option.value);
    this.query.set('');
    this.open.set(false);
  }

  clear(): void {
    this.value.set('');
    this.query.set('');
    this.active.set(0);
  }
}
