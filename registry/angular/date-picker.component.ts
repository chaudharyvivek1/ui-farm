import { Component, computed, input, model, signal } from '@angular/core';

type Mode = 'single' | 'range';
type Size = 'sm' | 'md' | 'lg';
export type DatePickerValue = Date | [Date, Date] | null;

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
const addDays = (date: Date, days: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
const sameDay = (a: Date | null, b: Date | null) =>
  !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

@Component({
  selector: 'uif-date-picker',
  standalone: true,
  template: `
    <div class="relative w-full" [class]="extraClass()">
      @if (label()) {
        <span class="mb-1.5 block text-sm font-medium text-[var(--foreground)]">{{ label() }}</span>
      }

      <button
        type="button"
        aria-haspopup="dialog"
        [attr.aria-expanded]="open()"
        [attr.aria-label]="label() || 'Pick a date'"
        [attr.aria-invalid]="invalid() || null"
        [disabled]="disabled()"
        (click)="toggle()"
        [class]="fieldClasses()"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="size-4 shrink-0 text-[var(--muted)]" aria-hidden="true">
          <rect x="3" y="4" width="18" height="17" rx="2" />
          <path d="M8 2v4M16 2v4M3 10h18" />
        </svg>
        <span [class]="display() ? 'min-w-0 flex-1 truncate text-[var(--foreground)]' : 'min-w-0 flex-1 truncate text-[var(--muted)]/70'">
          {{ display() || placeholder() }}
        </span>
      </button>

      @if (open()) {
        <div role="dialog" aria-label="Choose a date" class="absolute z-20 mt-1 w-80 max-w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-raised)] p-3 shadow-[var(--shadow-lg)]">
          <div class="mb-2 flex items-center justify-between gap-2">
            <button type="button" aria-label="Previous month" (click)="shiftMonth(-1)" class="flex size-8 items-center justify-center rounded-[var(--radius-xs)] text-[var(--muted)] hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]">&lsaquo;</button>
            <p aria-live="polite" class="text-sm font-medium text-[var(--foreground)]">{{ monthLabel() }}</p>
            <button type="button" aria-label="Next month" (click)="shiftMonth(1)" class="flex size-8 items-center justify-center rounded-[var(--radius-xs)] text-[var(--muted)] hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]">&rsaquo;</button>
          </div>

          <div class="mb-1 grid grid-cols-7" aria-hidden="true">
            @for (weekday of weekdays(); track weekday) {
              <span class="py-1 text-center text-[11px] font-medium uppercase text-[var(--muted)]">{{ weekday }}</span>
            }
          </div>

          <div class="grid grid-cols-7 gap-0.5">
            @for (day of days(); track day.getTime()) {
              <button
                type="button"
                [disabled]="isDisabledDay(day)"
                [attr.aria-label]="formatDay(day)"
                [attr.aria-pressed]="isSelected(day)"
                (click)="selectDay(day)"
                [class]="dayClasses(day)"
              >{{ day.getDate() }}</button>
            }
          </div>
        </div>
      }
    </div>
  `,
})
export class DatePickerComponent {
  readonly mode = input<Mode>('single');
  readonly min = input<Date | undefined>(undefined);
  readonly max = input<Date | undefined>(undefined);
  readonly locale = input('en-IN');
  readonly weekStartsOn = input<0 | 1>(1);
  readonly placeholder = input('Pick a date');
  readonly label = input('');
  readonly size = input<Size>('md');
  readonly clearable = input(true);
  readonly disabled = input(false);
  readonly invalid = input(false);
  /** Two-way bindable: [(value)]="dueOn". */
  readonly value = model<DatePickerValue>(null);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly open = signal(false);
  readonly pending = signal<Date | null>(null);
  readonly view = signal(new Date(new Date().getFullYear(), new Date().getMonth(), 1));

  private readonly heights: Record<Size, string> = { sm: 'h-8 text-xs', md: 'h-10 text-sm', lg: 'h-12 text-base' };

  private readonly formatter = computed(
    () => new Intl.DateTimeFormat(this.locale(), { day: '2-digit', month: '2-digit', year: 'numeric' }),
  );

  readonly weekdays = computed(() => {
    const formatter = new Intl.DateTimeFormat(this.locale(), { weekday: 'short' });
    const sunday = new Date(2024, 0, 7);
    return Array.from({ length: 7 }, (_, index) =>
      formatter.format(addDays(sunday, (index + this.weekStartsOn()) % 7)),
    );
  });

  readonly monthLabel = computed(() =>
    new Intl.DateTimeFormat(this.locale(), { month: 'long', year: 'numeric' }).format(this.view()),
  );

  readonly days = computed(() => {
    const view = this.view();
    const first = new Date(view.getFullYear(), view.getMonth(), 1);
    const offset = (first.getDay() - this.weekStartsOn() + 7) % 7;
    const start = addDays(first, -offset);
    return Array.from({ length: 42 }, (_, index) => addDays(start, index));
  });

  readonly display = computed(() => {
    const current = this.value();
    if (Array.isArray(current)) {
      return `${this.formatDay(current[0])} - ${this.formatDay(current[1])}`;
    }
    return current ? this.formatDay(current) : '';
  });

  readonly fieldClasses = computed(() =>
    [
      'flex w-full items-center gap-2 rounded-[var(--radius-md)] border bg-[var(--surface)] px-3 text-start transition-colors',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
      this.heights[this.size()],
      this.invalid() ? 'border-[var(--danger)]' : 'border-[var(--border-strong)]',
      this.disabled() ? 'cursor-not-allowed opacity-60' : 'cursor-pointer hover:bg-[var(--surface-muted)]',
    ]
      .filter(Boolean)
      .join(' '),
  );

  formatDay(date: Date): string {
    return this.formatter().format(date);
  }

  isDisabledDay(day: Date): boolean {
    const min = this.min();
    const max = this.max();
    if (min && startOfDay(day).getTime() < startOfDay(min).getTime()) return true;
    if (max && startOfDay(day).getTime() > startOfDay(max).getTime()) return true;
    return false;
  }

  isSelected(day: Date): boolean {
    const current = this.value();
    if (Array.isArray(current)) return sameDay(day, current[0]) || sameDay(day, current[1]);
    return sameDay(day, current) || sameDay(day, this.pending());
  }

  dayClasses(day: Date): string {
    return [
      'flex size-9 items-center justify-center rounded-[var(--radius-xs)] text-sm tabular-nums transition-colors',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-inset',
      this.isSelected(day)
        ? 'bg-[var(--primary)] font-semibold text-[var(--primary-foreground)]'
        : day.getMonth() !== this.view().getMonth()
          ? 'text-[var(--muted)]/60 hover:bg-[var(--surface-muted)]'
          : 'text-[var(--foreground)] hover:bg-[var(--surface-muted)]',
      this.isDisabledDay(day) ? 'cursor-not-allowed opacity-40' : '',
    ]
      .filter(Boolean)
      .join(' ');
  }

  toggle(): void {
    if (this.disabled()) return;
    const current = this.value();
    const seed = Array.isArray(current) ? current[0] : current ?? this.pending() ?? new Date();
    this.view.set(new Date(seed.getFullYear(), seed.getMonth(), 1));
    this.open.set(!this.open());
  }

  shiftMonth(delta: number): void {
    const view = this.view();
    this.view.set(new Date(view.getFullYear(), view.getMonth() + delta, 1));
  }

  selectDay(day: Date): void {
    if (this.isDisabledDay(day)) return;
    if (this.mode() === 'range') {
      const pending = this.pending();
      if (!pending) {
        this.pending.set(day);
        return;
      }
      this.value.set(pending.getTime() <= day.getTime() ? [pending, day] : [day, pending]);
      this.pending.set(null);
      this.open.set(false);
      return;
    }
    this.value.set(day);
    this.open.set(false);
  }
}
