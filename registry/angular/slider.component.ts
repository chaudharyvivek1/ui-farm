import { CommonModule } from '@angular/common';
import { Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export type SliderSize = 'sm' | 'md' | 'lg';
export type SliderTone = 'primary' | 'accent' | 'success';
export type SliderTooltip = 'none' | 'always' | 'drag';

/** One tick under the rail. `label` falls back to the raw value. */
export type SliderMark = {
  value: number;
  label?: string;
};

type Radius = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

const TRACK_HEIGHT: Record<SliderSize, string> = {
  sm: '0.25rem',
  md: '0.375rem',
  lg: '0.625rem',
};

const THUMB_SIZE: Record<SliderSize, string> = {
  sm: '0.875rem',
  md: '1rem',
  lg: '1.25rem',
};

const FILL_TONE: Record<SliderTone, string> = {
  primary: 'var(--primary)',
  accent: 'var(--accent)',
  success: 'var(--success)',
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

/* The native input is the control; only its track and thumb are painted. */
const RANGE_INPUT =
  'absolute inset-x-0 top-1/2 h-[var(--sld-thumb)] w-full -translate-y-1/2 cursor-pointer appearance-none bg-transparent focus-visible:outline-none [&::-webkit-slider-runnable-track]:bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-[var(--sld-thumb)] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-[var(--sld-radius)] [&::-webkit-slider-thumb]:border-0 [&::-webkit-slider-thumb]:bg-[var(--surface)] [&::-webkit-slider-thumb]:shadow-[var(--shadow-sm)] [&::-webkit-slider-thumb]:ring-2 [&::-webkit-slider-thumb]:ring-[var(--sld-fill)] [&::-moz-range-track]:bg-transparent [&::-moz-range-thumb]:size-[var(--sld-thumb)] [&::-moz-range-thumb]:rounded-[var(--sld-radius)] [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-[var(--surface)] [&::-moz-range-thumb]:shadow-[var(--shadow-sm)] [&::-moz-range-thumb]:ring-2 [&::-moz-range-thumb]:ring-[var(--sld-fill)] focus-visible:[&::-webkit-slider-thumb]:ring-4 focus-visible:[&::-moz-range-thumb]:ring-4 disabled:cursor-not-allowed disabled:opacity-60';

/** Single-value range input: filled track, optional marks, value bubble. */
@Component({
  selector: 'uif-slider',
  standalone: true,
  imports: [CommonModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SliderComponent),
      multi: true,
    },
  ],
  template: `
    <div
      [class]="classes()"
      [style.--sld-track]="trackValue()"
      [style.--sld-thumb]="thumbValue()"
      [style.--sld-fill]="fillValue()"
      [style.--sld-radius]="radiusValue()"
    >
      @if (showTip()) {
        <span
          aria-hidden="true"
          class="pointer-events-none absolute -top-2 z-10 -translate-x-1/2 rounded-[var(--radius-xs)] bg-[var(--foreground)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--background)] rtl:translate-x-1/2"
          [style.inset-inline-start]="pct() + '%'"
        >{{ text() }}</span>
      }

      <div class="relative">
        <div
          class="h-[var(--sld-track)] w-full overflow-hidden rounded-[var(--sld-radius)] bg-[var(--surface-muted)]"
        >
          <span
            aria-hidden="true"
            class="block h-full rounded-[var(--sld-radius)] bg-[var(--sld-fill)] motion-safe:transition-[inline-size] motion-safe:duration-150"
            [style.inline-size]="pct() + '%'"
          ></span>
        </div>
        <input
          type="range"
          [attr.name]="name() ?? null"
          [min]="min()"
          [max]="max()"
          [step]="step()"
          [value]="current()"
          [disabled]="isDisabled()"
          [attr.aria-label]="label()"
          [attr.aria-valuetext]="text()"
          [class]="rangeInput"
          (input)="onInput($event)"
          (pointerdown)="dragging.set(true)"
          (pointerup)="dragging.set(false)"
          (pointercancel)="dragging.set(false)"
          (blur)="onBlur()"
        />
      </div>

      @if (marks().length > 0) {
        <div class="relative mt-1 h-4" aria-hidden="true">
          @for (mark of marks(); track mark.value) {
            <span
              class="absolute top-0 -translate-x-1/2 whitespace-nowrap text-[10px] text-[var(--muted)] rtl:translate-x-1/2"
              [style.inset-inline-start]="pctOf(mark.value) + '%'"
            >{{ mark.label ?? mark.value }}</span>
          }
        </div>
      }
    </div>
  `,
})
export class SliderComponent implements ControlValueAccessor {
  readonly min = input(0);
  readonly max = input(100);
  readonly step = input(1);
  readonly size = input<SliderSize>('md');
  readonly tone = input<SliderTone>('primary');
  readonly marks = input<SliderMark[]>([]);
  readonly tooltip = input<SliderTooltip>('none');
  /** Formats the tooltip and the aria-valuetext. */
  readonly format = input<((value: number) => string) | undefined>(undefined);
  /** Accessible name when there is no visible label. */
  readonly label = input('Value');
  /** Forwarded to the native range input so the value submits with a form. */
  readonly name = input<string | undefined>(undefined);
  /** Corner rounding of the rail and the thumb: a token name or pixels. */
  readonly radius = input<Radius | number>('full');
  readonly disabled = input(false);
  /** Two-way bindable: [(value)]="budget". */
  readonly value = model(0);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly dragging = signal(false);
  /** Set by the forms API; the `disabled` input wins when either is true. */
  private readonly formDisabled = signal(false);
  readonly isDisabled = computed(() => this.disabled() || this.formDisabled());

  readonly rangeInput = RANGE_INPUT;

  private readonly span = computed(() => this.max() - this.min() || 1);

  readonly current = computed(() => this.value());
  readonly pct = computed(() => this.pctOf(this.current()));
  readonly text = computed(() => this.textOf(this.current()));
  readonly showTip = computed(
    () => this.tooltip() === 'always' || (this.tooltip() === 'drag' && this.dragging()),
  );

  readonly trackValue = computed(() => TRACK_HEIGHT[this.size()]);
  readonly thumbValue = computed(() => THUMB_SIZE[this.size()]);
  readonly fillValue = computed(() => FILL_TONE[this.tone()]);
  readonly radiusValue = computed(() => radiusOf(this.radius()));

  readonly classes = computed(() =>
    ['relative w-full py-2', this.isDisabled() ? 'opacity-70' : '', this.extraClass()]
      .filter(Boolean)
      .join(' '),
  );

  private onChange: (value: number) => void = () => {};
  onTouched: () => void = () => {};

  /** Position of a value on the rail, as a clamped percentage. */
  pctOf(value: number): number {
    return Math.min(100, Math.max(0, ((value - this.min()) / this.span()) * 100));
  }

  textOf(value: number): string {
    const format = this.format();
    return format ? format(value) : String(value);
  }

  onInput(event: Event): void {
    const next = Number((event.target as HTMLInputElement).value);
    this.value.set(next);
    this.onChange(next);
  }

  onBlur(): void {
    this.dragging.set(false);
    this.onTouched();
  }

  writeValue(value: number | null): void {
    this.value.set(Number(value ?? this.min()));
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
