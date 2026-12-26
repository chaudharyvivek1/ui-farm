import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  afterNextRender,
  computed,
  forwardRef,
  input,
  model,
  output,
  signal,
  viewChildren,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export type OtpInputType = 'numeric' | 'alphanumeric';
export type OtpInputSize = 'sm' | 'md' | 'lg';

type Radius = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

const BOX_SIZE: Record<OtpInputSize, string> = {
  sm: '2.25rem',
  md: '2.75rem',
  lg: '3.25rem',
};

const TEXT_SIZE: Record<OtpInputSize, string> = {
  sm: 'text-base',
  md: 'text-lg',
  lg: 'text-xl',
};

const PATTERN: Record<OtpInputType, RegExp> = {
  numeric: /[^0-9]/g,
  alphanumeric: /[^a-zA-Z0-9]/g,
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
const radiusOf = (value: Radius | number = 'md') =>
  typeof value === 'number' ? `${value}px` : (RADIUS[value] ?? value);

const BOX_INPUT =
  'size-[var(--otp-box)] shrink-0 rounded-[var(--otp-radius)] border bg-[var(--surface)] text-center font-semibold text-[var(--foreground)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:cursor-not-allowed';

/** One-time-code input: one box per character, paste and arrow keys included. */
@Component({
  selector: 'uif-otp-input',
  standalone: true,
  imports: [CommonModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => OtpInputComponent),
      multi: true,
    },
  ],
  template: `
    <div
      role="group"
      [attr.aria-label]="label()"
      [class]="classes()"
      [style.--otp-box]="boxValue()"
      [style.--otp-radius]="radiusValue()"
    >
      @for (char of chars(); track $index; let index = $index) {
        <input
          #box
          [type]="mask() ? 'password' : 'text'"
          [attr.inputmode]="type() === 'numeric' ? 'numeric' : 'text'"
          [attr.autocomplete]="index === 0 ? 'one-time-code' : 'off'"
          [attr.name]="name() ? name() + '-' + (index + 1) : null"
          [value]="char"
          maxlength="1"
          [disabled]="isDisabled()"
          [attr.aria-label]="'Character ' + (index + 1) + ' of ' + length()"
          [attr.aria-invalid]="invalid() || null"
          [class]="boxClasses()"
          (input)="onInput(index, $event)"
          (keydown)="onKeyDown($event, index)"
          (paste)="onPaste($event, index)"
          (focus)="onFocus($event)"
        />
        @if (showSeparator(index)) {
          <span aria-hidden="true" class="text-[var(--muted)]">-</span>
        }
      }
    </div>
  `,
})
export class OtpInputComponent implements ControlValueAccessor {
  /** Number of digits. */
  readonly length = input(6);
  /** Accepted characters. */
  readonly type = input<OtpInputType>('numeric');
  /** Box size: 36, 44 or 52 px. */
  readonly size = input<OtpInputSize>('md');
  /** Renders dots instead of digits. */
  readonly mask = input(false);
  /** Error styling and aria-invalid. */
  readonly invalid = input(false);
  readonly disabled = input(false);
  /** Focuses the first box on mount. */
  readonly autoFocus = input(true);
  /** Puts a dash after this many boxes, e.g. 3 for 123-456. */
  readonly separatorAfter = input<number | undefined>(undefined);
  /** Accessible name for the group of boxes. */
  readonly label = input('One-time code');
  /** Forwarded to the boxes so the code submits with a form. */
  readonly name = input<string | undefined>(undefined);
  /** Corner rounding of the boxes: a token name or pixels. */
  readonly radius = input<Radius | number>('md');
  /** Two-way bindable: [(value)]="code". */
  readonly value = model('');
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  /** Fires once the last box is filled. */
  readonly complete = output<string>();

  /** Set by the forms API; the `disabled` input wins when either is true. */
  private readonly formDisabled = signal(false);
  readonly isDisabled = computed(() => this.disabled() || this.formDisabled());

  private readonly boxes = viewChildren<ElementRef<HTMLInputElement>>('box');

  readonly current = computed(() => this.value().slice(0, this.length()));
  readonly chars = computed(() =>
    Array.from({ length: this.length() }, (_, index) => this.current()[index] ?? ''),
  );

  readonly boxValue = computed(() => BOX_SIZE[this.size()]);
  readonly radiusValue = computed(() => radiusOf(this.radius()));

  readonly classes = computed(() =>
    ['flex items-center gap-2', this.isDisabled() ? 'opacity-60' : '', this.extraClass()]
      .filter(Boolean)
      .join(' '),
  );

  readonly boxClasses = computed(() =>
    [
      BOX_INPUT,
      this.invalid() ? 'border-[var(--danger)]' : 'border-[var(--border-strong)]',
      TEXT_SIZE[this.size()],
    ].join(' '),
  );

  private onChange: (value: string) => void = () => {};
  onTouched: () => void = () => {};

  constructor() {
    afterNextRender(() => {
      if (this.autoFocus()) this.focusAt(0);
    });
  }

  showSeparator(index: number): boolean {
    const after = this.separatorAfter();
    return !!after && index === after - 1 && index < this.length() - 1;
  }

  focusAt(index: number): void {
    const boxes = this.boxes();
    const target = boxes[Math.min(Math.max(index, 0), this.length() - 1)];
    target?.nativeElement.focus();
    target?.nativeElement.select();
  }

  /** Write one or more accepted characters starting at `startIndex`. */
  write(startIndex: number, raw: string): void {
    const incoming = raw.replace(PATTERN[this.type()], '');
    if (!incoming) return;
    const next = this.chars().slice();
    let cursor = startIndex;
    for (const char of incoming) {
      if (cursor >= this.length()) break;
      next[cursor] = char;
      cursor += 1;
    }
    this.commit(next.join(''));
    this.focusAt(cursor);
  }

  clearAt(index: number): void {
    const next = this.chars().slice();
    next[index] = '';
    this.commit(next.join(''));
  }

  private commit(next: string): void {
    const cleaned = next.slice(0, this.length());
    this.value.set(cleaned);
    this.onChange(cleaned);
    if (cleaned.length === this.length()) this.complete.emit(cleaned);
  }

  onInput(index: number, event: Event): void {
    const input = event.target as HTMLInputElement;
    const raw = input.value;
    if (raw === '') this.clearAt(index);
    else this.write(index, raw);
    // Keep the box in step with the model when a character was rejected.
    input.value = this.chars()[index] ?? '';
  }

  onFocus(event: FocusEvent): void {
    (event.target as HTMLInputElement).select();
  }

  onPaste(event: ClipboardEvent, index: number): void {
    event.preventDefault();
    this.write(index, event.clipboardData?.getData('text') ?? '');
  }

  onKeyDown(event: KeyboardEvent, index: number): void {
    if (event.key === 'Backspace') {
      event.preventDefault();
      if (this.chars()[index]) {
        this.clearAt(index);
      } else if (index > 0) {
        this.clearAt(index - 1);
        this.focusAt(index - 1);
      }
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.focusAt(index - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.focusAt(index + 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      this.focusAt(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      this.focusAt(this.length() - 1);
    } else if (event.key === 'Delete') {
      event.preventDefault();
      this.clearAt(index);
    }
  }

  writeValue(value: string | null): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.formDisabled.set(isDisabled);
  }
}
