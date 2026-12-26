import { Component, ElementRef, computed, input, model, viewChild } from '@angular/core';

export interface TabItem {
  label: string;
  value: string;
}

type TabsVariant = 'underline' | 'pill' | 'enclosed';
type Size = 'sm' | 'md' | 'lg';

let nextId = 0;

const RADIUS: Record<string, string> = {
  none: '0px',
  xs: 'var(--radius-xs)',
  sm: 'var(--radius-sm)',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  xl: 'var(--radius-xl)',
  full: '9999px',
};

const LIST_SHELL: Record<TabsVariant, string> = {
  pill: 'rounded-full border border-[var(--border)] bg-[var(--surface)] p-1',
  underline: 'border-b border-[var(--border)]',
  enclosed:
    'rounded-[var(--tabs-radius)] border border-[var(--border)] bg-[var(--surface-muted)]/40 p-1',
};

/* Underline tabs carry their own padding so the rule sits under the text. */
const TRIGGER_PADDING: Record<TabsVariant, Record<Size, string>> = {
  pill: {
    sm: 'px-3 py-1 text-xs',
    md: 'px-4 py-1.5 text-sm',
    lg: 'px-5 py-2 text-base',
  },
  underline: {
    sm: 'px-1 py-1.5 text-xs',
    md: 'px-1 py-2 text-sm',
    lg: 'px-2 py-2.5 text-base',
  },
  enclosed: {
    sm: 'px-3 py-1 text-xs',
    md: 'px-4 py-1.5 text-sm',
    lg: 'px-5 py-2 text-base',
  },
};

@Component({
  selector: 'uif-tabs',
  standalone: true,
  template: `
    <div [style.--tabs-radius]="radiusValue()">
      <div
        #list
        role="tablist"
        aria-orientation="horizontal"
        (keydown)="onKeyDown($event)"
        [class]="listClasses()"
      >
        @for (tab of tabs(); track tab.value) {
          <button
            type="button"
            role="tab"
            [id]="'tab-' + baseId + '-' + tab.value"
            [attr.aria-selected]="active() === tab.value"
            [attr.aria-controls]="'panel-' + baseId + '-' + tab.value"
            [attr.tabindex]="active() === tab.value ? 0 : -1"
            (click)="active.set(tab.value)"
            [class]="triggerClasses(tab.value)"
          >
            {{ tab.label }}
          </button>
        }
      </div>

      <div
        role="tabpanel"
        [id]="'panel-' + baseId + '-' + active()"
        [attr.aria-labelledby]="'tab-' + baseId + '-' + active()"
        tabindex="0"
        class="mt-4 focus-visible:outline-none"
      >
        <ng-content />
      </div>
    </div>
  `,
})
export class TabsComponent {
  readonly tabs = input<TabItem[]>([]);
  /** Two-way bindable: [(active)]="selectedTab". */
  readonly active = model('');
  /** Tab shape. */
  readonly variant = input<TabsVariant>('pill');
  /** Tab height and text size. */
  readonly size = input<Size>('md');
  /** Scrolls the tab list sideways instead of wrapping. */
  readonly scrollable = input(false);
  /** Corner rounding of the list and the enclosed tabs. */
  readonly radius = input<string | number>('full');

  readonly baseId = `uif-tabs-${++nextId}`;

  private readonly list = viewChild<ElementRef<HTMLDivElement>>('list');

  readonly radiusValue = computed(() =>
    typeof this.radius() === 'number'
      ? `${this.radius()}px`
      : (RADIUS[this.radius() as string] ?? this.radius()),
  );

  readonly listClasses = computed(() =>
    [
      'inline-flex items-center gap-1',
      LIST_SHELL[this.variant()],
      this.scrollable()
        ? 'max-w-full flex-nowrap overflow-x-auto overflow-y-hidden whitespace-nowrap'
        : 'flex-wrap',
    ].join(' '),
  );

  triggerClasses(value: string): string {
    const isActive = this.active() === value;

    const shape: Record<TabsVariant, string> = {
      pill: [
        'rounded-full transition-all',
        isActive
          ? 'bg-[var(--primary)] text-[var(--primary-foreground)] shadow-sm'
          : 'text-[var(--muted)] hover:text-[var(--foreground)]',
      ].join(' '),
      underline: [
        '-mb-px border-b-2 transition-colors',
        isActive
          ? 'border-[var(--primary)] text-[var(--foreground)]'
          : 'border-transparent text-[var(--muted)] hover:text-[var(--foreground)]',
      ].join(' '),
      enclosed: [
        'rounded-[var(--tabs-radius)] border transition-colors',
        isActive
          ? 'border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] shadow-sm'
          : 'border-transparent text-[var(--muted)] hover:text-[var(--foreground)]',
      ].join(' '),
    };

    return [
      'shrink-0 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
      TRIGGER_PADDING[this.variant()][this.size()],
      shape[this.variant()],
    ].join(' ');
  }

  /** Arrow Left / Right / Home / End move and activate a tab. */
  onKeyDown(event: KeyboardEvent): void {
    const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
    if (!keys.includes(event.key)) return;

    const root = this.list()?.nativeElement;
    const tabs = Array.from(
      root?.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])') ?? [],
    );
    if (tabs.length === 0) return;

    const index = tabs.indexOf(document.activeElement as HTMLButtonElement);
    const from = index < 0 ? 0 : index;
    let next = from;

    if (event.key === 'ArrowRight') next = (from + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (from - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;

    event.preventDefault();
    tabs[next].focus();
    tabs[next].click();
  }
}
