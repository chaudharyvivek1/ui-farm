import { Component, computed, input, model } from '@angular/core';

export interface AccordionItem {
  title: string;
  subtitle?: string;
  content: string;
  disabled?: boolean;
}

type AccordionVariant = 'bordered' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

const RADIUS: Record<string, string> = {
  none: '0px',
  xs: 'var(--radius-xs)',
  sm: 'var(--radius-sm)',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  xl: 'var(--radius-xl)',
  full: '9999px',
};

/* Trigger and panel padding move together, so a size change keeps the
   accordion's rhythm. */
const SIZES: Record<Size, { padX: string; padY: string; text: string }> = {
  sm: { padX: '1rem', padY: '0.75rem', text: '0.875rem' },
  md: { padX: '1.5rem', padY: '1.25rem', text: '1rem' },
  lg: { padX: '2rem', padY: '1.5rem', text: '1.125rem' },
};

const SHELL: Record<AccordionVariant, string> = {
  bordered:
    'divide-y divide-[var(--border)] overflow-hidden rounded-[var(--acc-radius)] border border-[var(--border)] bg-[var(--surface)]',
  ghost: 'divide-y divide-[var(--border)]',
};

@Component({
  selector: 'uif-accordion',
  standalone: true,
  template: `
    <div
      [class]="shellClasses()"
      [style.--acc-radius]="radiusValue()"
      [style.--acc-pad-x]="sizeVars().padX"
      [style.--acc-pad-y]="sizeVars().padY"
      [style.--acc-text]="sizeVars().text"
    >
      @for (item of items(); track $index; let index = $index) {
        <div>
          <button
            type="button"
            [disabled]="!!item.disabled"
            [attr.aria-expanded]="isOpen(index)"
            [attr.aria-controls]="'panel-' + index"
            (click)="toggle(index)"
            [class]="triggerClasses()"
          >
            <span class="space-y-1">
              <span class="block text-[length:var(--acc-text)] font-semibold text-[var(--foreground)]">
                {{ item.title }}
              </span>
              @if (item.subtitle) {
                <span class="block text-sm text-[var(--muted)]">{{ item.subtitle }}</span>
              }
            </span>

            <span
              aria-hidden="true"
              [class]="chevronClasses(isOpen(index))"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="size-5"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>
          </button>

          <div
            [id]="'panel-' + index"
            role="region"
            [hidden]="!isOpen(index)"
            [class]="panelClasses()"
          >
            {{ item.content }}
          </div>
        </div>
      }
    </div>
  `,
})
export class AccordionComponent {
  readonly items = input<AccordionItem[]>([]);
  /** "single" closes the open panel when another opens. */
  readonly type = input<'single' | 'multiple'>('single');
  /** Indices that are open. Two-way bindable: [(openIndices)]="open". */
  readonly openIndices = model<number[]>([]);
  /** "bordered" draws the card shell; "ghost" is a bare stack of rules. */
  readonly variant = input<AccordionVariant>('bordered');
  /** Trigger and panel padding and text size. */
  readonly size = input<Size>('md');
  /** Corner rounding for the bordered variant. */
  readonly radius = input<string | number>('lg');

  readonly sizeVars = computed(() => SIZES[this.size()]);

  readonly radiusValue = computed(() => this.resolveRadius(this.radius()));

  readonly shellClasses = computed(() => SHELL[this.variant()]);

  readonly triggerClasses = computed(() =>
    [
      'flex w-full items-center justify-between gap-4 px-[var(--acc-pad-x)] py-[var(--acc-pad-y)] text-left transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--ring)] disabled:cursor-not-allowed disabled:opacity-50',
      this.variant() === 'ghost' ? 'rounded-[var(--acc-radius)]' : '',
    ].join(' '),
  );

  chevronClasses(open: boolean): string {
    return [
      'flex shrink-0 items-center text-[var(--muted)] transition-transform duration-200 motion-reduce:transition-none',
      open ? 'rotate-180' : '',
    ].join(' ');
  }

  readonly panelClasses = computed(() =>
    [
      'px-[var(--acc-pad-x)] py-[var(--acc-pad-y)] text-sm leading-relaxed text-[var(--muted)]',
      this.variant() === 'ghost'
        ? 'bg-transparent'
        : 'border-t border-[var(--border)]/60 bg-[var(--surface-muted)]/30',
    ].join(' '),
  );

  isOpen(index: number): boolean {
    return this.openIndices().includes(index);
  }

  toggle(index: number): void {
    const open = this.openIndices();
    if (open.includes(index)) {
      this.openIndices.set(open.filter((entry) => entry !== index));
      return;
    }
    this.openIndices.set(this.type() === 'single' ? [index] : [...open, index]);
  }

  private resolveRadius(value: string | number): string {
    return typeof value === 'number' ? `${value}px` : (RADIUS[value] ?? value);
  }
}
