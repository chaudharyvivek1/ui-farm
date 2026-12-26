import { CommonModule } from '@angular/common';
import { Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export type RangeSliderSize = 'sm' | 'md' | 'lg';
export type RangeSliderTone = 'primary' | 'accent';

/** A low/high pair. The low handle never passes the high one. */
export type RangeValue = [number, number];

export type RangeSliderMark = {
  value: number;
  label?: string;
};

type Radius = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
type Side = 'low' | 'high';

const TRACK_HEIGHT: Record<RangeSliderSize, string> = {
  sm: '0.25rem',
  md: '0.375rem',
  lg: '0.625rem',
};

const THUMB_SIZE: Record<RangeSliderSize, string> = {
  sm: '0.875rem',
  md: '1rem',
  lg: '1.25rem',
};

const FILL_TONE: Record<RangeSliderTone, string> = {
  primary: 'var(--primary)',
  accent: 'var(--accent)',
};

const RADIUS: Record<Radius, string> = {
  none: '0px',
  xs: 'var(--radius-xs)',
  sm: 'var(--radius-sm)',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  xl: 'var(--radius-xl)',
  full: '9999px',
};

/** Resolve a radius token, a pixel count or any CSS length. */
const radiusOf = (value: Radius | number = 'full') =>
  typeof value === 'number' ? `${value}px` : (RADIUS[value] ?? value);

/* The two inputs are stacked: the input itself takes no pointer events so the
   thumb of the input underneath stays reachable. */
const RANGE_INPUT =
  'pointer-events-none absolute inset-x-0 top-1/2 h-[var(--rsl-thumb)] w-full -translate-y-1/2 appearance-none bg-transparent focus-visible:outline-none [&::-webkit-slider-runnable-track]:bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-[var(--rsl-thumb)] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-[var(--rsl-radius)] [&::-webkit-slider-thumb]:border-0 [&::-webkit-slider-thumb]:bg-[var(--surface)] [&::-webkit-slider-thumb]:shadow-[var(--shadow-sm)] [&::-webkit-slider-thumb]:ring-2 [&::-webkit-slider-thumb]:ring-[var(--rsl-fill)] [&::-moz-range-track]:bg-transparent [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-[var(--rsl-thumb)] [&::-moz-range-thumb]:rounded-[var(--rsl-radius)] [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-[var(--surface)] [&::-moz-range-thumb]:shadow-[var(--shadow-sm)] [&::-moz-range-thumb]:ring-2 [&::-moz-range-thumb]:ring-[var(--rsl-fill)] focus-visible:[&::-webkit-slider-thumb]:ring-4 focus-visible:[&::-moz-range-thumb]:ring-4 disabled:cursor-not-allowed disabled:opacity-60';

/** Two-handle range input: a low and a high bound on one rail. */
@Component({
  selector: 'uif-range-slider',
  standalone: true,
  imports: [CommonModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => RangeSliderComponent),
      multi: true,
    },
  ],
  template: `
    <div
      [class]="classes()"
      [style.--rsl-track]="trackValue()"
      [style.--rsl-thumb]="thumbValue()"
      [style.--rsl-fill]="fillValue()"
      [style.--rsl-radius]="radiusValue()"
    >
      @if (showValues()) {
        <div class="mb-1 flex justify-between gap-2 text-xs text-[var(--muted)]">
          <span>{{ textOf(low()) }}</span>
          <span>{{ textOf(high()) }}</span>
        </div>
      }

      <div class="relative">
        <div
          class="relative h-[var(--rsl-track)] w-full overflow-hidden rounded-[var(--rsl-radius)] bg-[var(--surface-muted)]"
        >
          <span
            aria-hidden="true"
            class="absolute inset-y-0 rounded-[var(--rsl-radius)] bg-[var(--rsl-fill)] motion-safe:transition-[inset-inline-start,inset-inline-end] motion-safe:duration-150"
            [style.inset-inline-start]="pct(low()) + '%'"
            [style.inset-inline-end]="endPct() + '%'"
          ></span>
        </div>

        @for (which of sides; track which) {
          <input
            type="range"
            [attr.name]="name() ? name() + '-' + which : null"
            [min]="min()"
            [max]="max()"
            [step]="step()"
            [value]="which === 'low' ? low() : high()"
            [disabled]="isDisabled()"
            [attr.aria-label]="which === 'low' ? label() + ' minimum' : label() + ' maximum'"
            [attr.aria-valuetext]="textOf(which === 'low' ? low() : high())"
            [class]="rangeInput"
            (input)="onInput(which, $event)"
          />
        }
      </div>

      @if (marks().length > 0) {
        <div class="relative mt-1 h-4" aria-hidden="true">
          @for (mark of marks(); track mark.value) {
            <span
              class="absolute top-0 -translate-x-1/2 whitespace-nowrap text-[10px] text-[var(--muted)] rtl:translate-x-1/2"
              [style.inset-inline-start]="pct(mark.value) + '%'"
            >{{ mark.label ?? mark.value }}</span>
          }
        </div>
      }
    </div>
  `,
})
export class RangeSliderComponent implements ControlValueAccessor {
  readonly min = input(0);
  readonly max = input(100);
  readonly step = input(1);
  /** Smallest allowed distance between the handles. */
  readonly minGap = input(0);
  readonly size = input<RangeSliderSize>('md');
  readonly tone = input<RangeSliderTone>('primary');
  /** Prints both values above the rail. */
  readonly showValues = input(true);
  /** Formats the printed values and the aria-valuetext. */
  readonly format = input<((value: number) => string) | undefined>(undefined);
  readonly marks = input<RangeSliderMark[]>([]);
  /** Accessible name; the handles are named "<label> minimum" / "maximum". */
  readonly label = input('Range');
  /** Forwarded to the range inputs so the pair submits with a form. */
  readonly name = input<string | undefined>(undefined);
  /** Corner rounding of the rail and the thumbs: a token name or pixels. */
  readonly radius = input<Radius | number>('full');
  readonly disabled = input(false);
  /** Two-way bindable: [(value)]="priceBand". */
  readonly value = model<RangeValue>([0, 100]);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly sides: readonly Side[] = ['low', 'high'];
  readonly rangeInput = RANGE_INPUT;

  /** Set by the forms API; the `disabled` input wins when either is true. */
  private readonly formDisabled = signal(false);
  readonly isDisabled = computed(() => this.disabled() || this.formDisabled());

  private readonly span = computed(() => this.max() - this.min() || 1);

  readonly low = computed(() => this.value()[0]);
  readonly high = computed(() => this.value()[1]);
  /** The right edge of the filled span, as a percentage from the end. */
  readonly endPct = computed(() => 100 - this.pct(this.high()));

  readonly trackValue = computed(() => TRACK_HEIGHT[this.size()]);
  readonly thumbValue = computed(() => THUMB_SIZE[this.size()]);
  readonly fillValue = computed(() => FILL_TONE[this.tone()]);
  readonly radiusValue = computed(() => radiusOf(this.radius()));

  readonly classes = computed(() =>
    ['w-full', this.isDisabled() ? 'opacity-70' : '', this.extraClass()]
      .filter(Boolean)
      .join(' '),
  );

  private onChange: (value: RangeValue) => void = () => {};
  onTouched: () => void = () => {};

  /** Position of a value on the rail, as a clamped percentage. */
  pct(value: number): number {
    return Math.min(100, Math.max(0, ((value - this.min()) / this.span()) * 100));
  }

  textOf(value: number): string {
    const format = this.format();
    return format ? format(value) : String(value);
  }

  onInput(which: Side, event: Event): void {
    const next = Number((event.target as HTMLInputElement).value);
    if (which === 'low') {
      this.commit([Math.min(next, this.high() - this.minGap()), this.high()]);
    } else {
      this.commit([this.low(), Math.max(next, this.low() + this.minGap())]);
    }
  }

  private commit(next: RangeValue): void {
    this.value.set(next);
    this.onChange(next);
  }

  writeValue(value: RangeValue | null): void {
    if (Array.isArray(value) && value.length === 2) {
      this.value.set([Number(value[0]), Number(value[1])]);
      return;
    }
    this.value.set([this.min(), this.max()]);
  }

  registerOnChange(fn: (value: RangeValue) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.formDisabled.set(isDisabled);
  }
}
