import { CommonModule } from '@angular/common';
import { Component, computed, input } from '@angular/core';

export type TimelineTone = 'default' | 'primary' | 'success' | 'warning' | 'danger';
export type TimelineSize = 'sm' | 'md';
export type TimelineLine = 'solid' | 'dashed' | 'none';
export type TimelineAlign = 'left' | 'right';

export type TimelineItem = {
  id: string;
  title: string;
  /** Human-readable time, e.g. "12 Dec 2026, 4:20 pm". */
  time?: string;
  /** Machine-readable time for the `dateTime` attribute, e.g. 2026-12-12T16:20. */
  dateTime?: string;
  description?: string;
  tone?: TimelineTone;
  /** A glyph for the marker, rendered aria-hidden. */
  icon?: string;
};

const MARKER_TONE: Record<TimelineTone, string> = {
  default: 'border-[var(--border)] bg-[var(--surface-muted)] text-[var(--muted)]',
  primary: 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]',
  success: 'border-[var(--success)] bg-[var(--success)] text-[var(--primary-foreground)]',
  warning: 'border-[var(--warning)] bg-[var(--warning)] text-[var(--primary-foreground)]',
  danger: 'border-[var(--danger)] bg-[var(--danger)] text-[var(--primary-foreground)]',
};

@Component({
  selector: 'uif-timeline',
  standalone: true,
  imports: [CommonModule],
  template: `
    <ol class="relative" [class]="extraClass()">
      @if (items().length === 0) {
        <li class="text-sm text-[var(--muted)]">No activity to show yet.</li>
      }

      @for (item of items(); track item.id; let index = $index; let last = $last) {
        <li [class]="itemClasses(index)">
          <div class="flex flex-col items-center">
            <span aria-hidden="true" [class]="markerClasses(item)">
              {{ item.icon ?? '' }}
            </span>
            @if (!last && line() !== 'none') {
              <span aria-hidden="true" [class]="lineClasses()"></span>
            }
          </div>

          <div [class]="bodyClasses()">
            <div
              class="flex flex-wrap items-baseline gap-x-2 gap-y-0.5"
              [class.flex-row-reverse]="align() === 'right'"
            >
              <p [class]="titleClasses()">{{ item.title }}</p>
              @if (item.time) {
                <time [attr.datetime]="item.dateTime ?? null" class="shrink-0 text-xs text-[var(--muted)]">
                  {{ item.time }}
                </time>
              }
            </div>
            @if (item.description) {
              <p [class]="descriptionClasses()">{{ item.description }}</p>
            }
          </div>
        </li>
      }
    </ol>
  `,
})
export class TimelineComponent {
  /** Events, newest first. */
  readonly items = input<TimelineItem[]>([]);
  /** Spacing and text size. */
  readonly size = input<TimelineSize>('md');
  /** Connector style. */
  readonly line = input<TimelineLine>('solid');
  /** Which side the markers sit on. */
  readonly align = input<TimelineAlign>('left');
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  itemClasses(index: number): string {
    return [
      'relative flex gap-3',
      this.size() === 'sm' ? 'pb-4' : 'pb-6',
      this.align() === 'right' ? 'flex-row-reverse text-end' : '',
    ]
      .filter(Boolean)
      .join(' ');
  }

  markerClasses(item: TimelineItem): string {
    return [
      'mt-1 grid shrink-0 place-items-center rounded-full border-2 [&_svg]:size-4',
      item.icon ? 'size-7' : 'size-2.5',
      MARKER_TONE[item.tone ?? 'default'],
    ].join(' ');
  }

  lineClasses(): string {
    return [
      'mt-1 w-px flex-1',
      this.line() === 'dashed'
        ? 'border-s border-dashed border-[var(--border)]'
        : 'bg-[var(--border)]',
    ].join(' ');
  }

  readonly bodyClasses = computed(() =>
    ['min-w-0 flex-1', this.size() === 'sm' ? 'space-y-0.5' : 'space-y-1'].join(' '),
  );

  readonly titleClasses = computed(() =>
    [
      'break-words font-medium text-[var(--foreground)]',
      this.size() === 'sm' ? 'text-xs' : 'text-sm',
    ].join(' '),
  );

  readonly descriptionClasses = computed(() =>
    [
      'break-words leading-relaxed text-[var(--muted)]',
      this.size() === 'sm' ? 'text-xs' : 'text-sm',
    ].join(' '),
  );
}
