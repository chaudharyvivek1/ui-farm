import { CommonModule } from '@angular/common';
import { Component, OnDestroy, computed, input, signal } from '@angular/core';

export type DescriptionItem = {
  term: string;
  /** The value. `null`, `undefined` or `''` prints an em dash. */
  value: string | null | undefined;
  /** What the copy button puts on the clipboard. */
  copyValue?: string;
};

@Component({
  selector: 'uif-description-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <dl [class]="classes()" [style.--dl-label]="labelWidth()">
      @if (items().length === 0) {
        <div class="col-span-full py-4 text-sm text-[var(--muted)]">{{ emptyText() }}</div>
      }

      @for (item of items(); track $index; let index = $index) {
        <div [class]="rowClasses()">
          <dt
            class="shrink-0 text-xs font-medium uppercase tracking-wide text-[var(--muted)]"
            [style.width]="layout() === 'inline' ? 'var(--dl-label)' : null"
          >
            {{ item.term }}
          </dt>
          <dd class="flex min-w-0 flex-1 items-center gap-2 text-sm text-[var(--foreground)]">
            <span class="min-w-0 break-words">
              @if (hasValue(item)) {
                {{ item.value }}
              } @else {
                <span aria-hidden="true">&mdash;</span>
                <span class="sr-only">Not set</span>
              }
            </span>

            @if (copyable() && item.copyValue) {
              <button
                type="button"
                (click)="copy(keyFor(item, index), item.copyValue)"
                [attr.aria-label]="copied() === keyFor(item, index) ? item.term + ' copied' : 'Copy ' + item.term"
                class="shrink-0 rounded-[var(--radius-xs)] p-1 text-[var(--muted)] transition-colors duration-150 hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
              >
                @if (copied() === keyFor(item, index)) {
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="size-3.5"
                  >
                    <path d="m5 13 4 4L19 7" />
                  </svg>
                } @else {
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="size-3.5"
                  >
                    <rect x="9" y="9" width="11" height="11" rx="2" />
                    <path d="M5 15V6a2 2 0 0 1 2-2h9" />
                  </svg>
                }
              </button>
            }

            <span role="status" class="sr-only">
              {{ copied() === keyFor(item, index) ? item.term + ' copied to clipboard' : '' }}
            </span>
          </dd>
        </div>
      }
    </dl>
  `,
})
export class DescriptionListComponent implements OnDestroy {
  /** Key and value pairs. */
  readonly items = input<DescriptionItem[]>([]);
  /** Pairs per row on desktop. */
  readonly columns = input<1 | 2>(1);
  /** Hairline between rows. */
  readonly dividers = input(false);
  /** Term beside or above the value. */
  readonly layout = input<'inline' | 'stacked'>('inline');
  /** Fixed term width in inline layout. */
  readonly labelWidth = input('10rem');
  /** Adds a copy button per row. */
  readonly copyable = input(false);
  /** Shown when there are no pairs. */
  readonly emptyText = input('No details yet.');
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  /** Key of the row whose value was just copied, for the tick icon. */
  readonly copied = signal<string | null>(null);

  private timer: ReturnType<typeof setTimeout> | null = null;

  readonly classes = computed(() =>
    [
      'w-full',
      this.columns() === 2 && 'grid gap-x-8 sm:grid-cols-2',
      this.dividers() && this.columns() === 1 && 'divide-y divide-[var(--border)]',
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' '),
  );

  readonly rowClasses = computed(() =>
    [
      'flex gap-3 py-2',
      this.layout() === 'inline' ? 'items-baseline' : 'flex-col gap-0.5',
      this.dividers() && this.columns() === 2 && 'border-b border-[var(--border)] last:border-0',
    ]
      .filter(Boolean)
      .join(' '),
  );

  keyFor(item: DescriptionItem, index: number): string {
    return `${item.term}-${index}`;
  }

  hasValue(item: DescriptionItem): boolean {
    return item.value !== null && item.value !== undefined && item.value !== '';
  }

  async copy(key: string, text: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(text);
      this.copied.set(key);
      if (this.timer !== null) clearTimeout(this.timer);
      this.timer = setTimeout(() => this.copied.set(null), 1500);
    } catch {
      this.copied.set(null);
    }
  }

  ngOnDestroy(): void {
    if (this.timer !== null) clearTimeout(this.timer);
  }
}
