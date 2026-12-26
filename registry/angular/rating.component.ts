import { CommonModule } from '@angular/common';
import { Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export type RatingSize = 'sm' | 'md' | 'lg';
export type RatingTone = 'warning' | 'primary';
export type RatingStep = 0.5 | 1;

const STAR_SIZE: Record<RatingSize, string> = {
  sm: '1rem',
  md: '1.25rem',
  lg: '1.5rem',
};

const STAR_TONE: Record<RatingTone, string> = {
  warning: 'var(--warning)',
  primary: 'var(--primary)',
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Star rating with half steps, a review count and a read-only mode. */
@Component({
  selector: 'uif-rating',
  standalone: true,
  imports: [CommonModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => RatingComponent),
      multi: true,
    },
  ],
  template: `
    <div
      [class]="classes()"
      [style.--rt-star]="starValue()"
      [style.--rt-fill]="fillValue()"
    >
      <div
        [attr.role]="readOnly() ? 'img' : 'radiogroup'"
        [attr.aria-label]="readOnly() ? label() + ': ' + summary() : label()"
        [attr.aria-disabled]="isDisabled() || null"
        class="flex items-center gap-0.5"
      >
        @for (star of stars(); track star) {
          @if (locked()) {
            <span class="relative inline-flex">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                class="size-[var(--rt-star)] max-w-none shrink-0 text-[var(--border-strong)]"
                aria-hidden="true"
              >
                <path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9L12 2.5z" />
              </svg>
              @if (fillFor(star) > 0) {
                <span
                  class="absolute inset-y-0 start-0 overflow-hidden"
                  [style.inline-size]="fillFor(star) * 100 + '%'"
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="size-[var(--rt-star)] max-w-none shrink-0 text-[var(--rt-fill)]"
                    aria-hidden="true"
                  >
                    <path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9L12 2.5z" />
                  </svg>
                </span>
              }
            </span>
          } @else {
            <button
              type="button"
              role="radio"
              [attr.aria-checked]="isChecked(star)"
              [attr.aria-label]="starLabel(star)"
              [attr.tabindex]="star === tabbable() ? 0 : -1"
              (mousemove)="onStarMove($event, star)"
              (mouseleave)="hover.set(null)"
              (click)="onStarClick(star)"
              (keydown)="onKeyDown($event, star)"
              class="relative inline-flex rounded-[var(--radius-xs)] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] motion-safe:active:scale-95"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                class="size-[var(--rt-star)] max-w-none shrink-0 text-[var(--border-strong)]"
                aria-hidden="true"
              >
                <path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9L12 2.5z" />
              </svg>
              @if (fillFor(star) > 0) {
                <span
                  class="pointer-events-none absolute inset-y-0 start-0 overflow-hidden"
                  [style.inline-size]="fillFor(star) * 100 + '%'"
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="size-[var(--rt-star)] max-w-none shrink-0 text-[var(--rt-fill)]"
                    aria-hidden="true"
                  >
                    <path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9L12 2.5z" />
                  </svg>
                </span>
              }
            </button>
          }
        }
      </div>

      @if (showValue()) {
        <span class="text-xs text-[var(--muted)]">{{ summary() }}</span>
      }
    </div>
  `,
})
export class RatingComponent implements ControlValueAccessor {
  /** Number of stars. */
  readonly max = input(5);
  /** Half steps or whole stars. */
  readonly step = input<RatingStep>(1);
  /** Star size: 16, 20 or 24 px. */
  readonly size = input<RatingSize>('md');
  /** Star colour. */
  readonly tone = input<RatingTone>('warning');
  /** Display only: no hover, no keyboard. */
  readonly readOnly = input(false);
  /** Prints "4 of 5" after the stars. */
  readonly showValue = input(true);
  /** Review count shown after the value, e.g. 1240 -> "1,240 reviews". */
  readonly count = input<number | undefined>(undefined);
  /** Accessible group name. */
  readonly label = input('Rating');
  /** Disables the input. */
  readonly disabled = input(false);
  /** Two-way bindable: [(value)]="stars". */
  readonly value = model(0);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly hover = signal<number | null>(null);

  /** Set by the forms API; the `disabled` input wins when either is true. */
  private readonly formDisabled = signal(false);
  readonly isDisabled = computed(() => this.disabled() || this.formDisabled());
  readonly locked = computed(() => this.isDisabled() || this.readOnly());

  readonly current = computed(() => clamp(this.value(), 0, this.max()));
  readonly shown = computed(() => this.hover() ?? this.current());
  readonly stars = computed(() => Array.from({ length: this.max() }, (_, index) => index + 1));
  /** One tab stop for the whole group: the star that holds the value. */
  readonly tabbable = computed(() => Math.max(1, Math.ceil(this.current())));

  readonly summary = computed(() => {
    const value = Number.isInteger(this.current())
      ? String(this.current())
      : this.current().toFixed(1);
    const count = this.count();
    return count !== undefined
      ? `${value} of ${this.max()} - ${count.toLocaleString('en-IN')} reviews`
      : `${value} of ${this.max()}`;
  });

  readonly starValue = computed(() => STAR_SIZE[this.size()]);
  readonly fillValue = computed(() => STAR_TONE[this.tone()]);

  readonly classes = computed(() =>
    ['flex flex-wrap items-center gap-2', this.extraClass()].filter(Boolean).join(' '),
  );

  private onChange: (value: number) => void = () => {};
  onTouched: () => void = () => {};

  /** How much of one star is filled, 0 to 1. */
  fillFor(star: number): number {
    return clamp(this.shown() - (star - 1), 0, 1);
  }

  isChecked(star: number): boolean {
    return Math.ceil(this.current()) === star && this.current() > 0;
  }

  starLabel(star: number): string {
    return this.step() === 0.5
      ? `${star - 0.5} or ${star} of ${this.max()}`
      : `${star} of ${this.max()}`;
  }

  onStarMove(event: MouseEvent, star: number): void {
    if (this.step() !== 0.5) {
      this.hover.set(star);
      return;
    }
    const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const leftHalf = event.clientX - box.left < box.width / 2;
    this.hover.set(leftHalf ? star - 0.5 : star);
  }

  onStarClick(star: number): void {
    this.commit(this.current() === star && this.step() === 1 ? 0 : star);
  }

  onKeyDown(event: KeyboardEvent, star: number): void {
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault();
      this.nudge(this.step());
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault();
      this.nudge(-this.step());
    } else if (event.key === 'Home') {
      event.preventDefault();
      this.commit(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      this.commit(this.max());
    }
  }

  private nudge(delta: number): void {
    this.commit(clamp(this.current() + delta, 0, this.max()));
  }

  private commit(next: number): void {
    if (this.locked()) return;
    const rounded = this.step() === 0.5 ? Math.round(next * 2) / 2 : Math.round(next);
    const clamped = clamp(rounded, 0, this.max());
    this.value.set(clamped);
    this.onChange(clamped);
  }

  writeValue(value: number | null): void {
    this.value.set(Number(value ?? 0));
  }

  registerOnChange(fn: (value: number) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.formDisabled.set(isDisabled);
  }
}
