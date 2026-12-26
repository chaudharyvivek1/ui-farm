import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  HostListener,
  computed,
  forwardRef,
  input,
  model,
  signal,
  viewChild,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export type TagInputSize = 'sm' | 'md' | 'lg';

type Radius = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

const FIELD_HEIGHT: Record<TagInputSize, string> = {
  sm: '2rem',
  md: '2.5rem',
  lg: '3rem',
};

const TEXT_SIZE: Record<TagInputSize, string> = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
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

/** Free-text tags: type, press Enter or comma, remove with Backspace or the chip. */
@Component({
  selector: 'uif-tag-input',
  standalone: true,
  imports: [CommonModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TagInputComponent),
      multi: true,
    },
  ],
  template: `
    <div
      #root
      class="relative w-full"
      [class]="extraClass()"
      [style.--tag-radius]="radiusValue()"
      [style.--tag-h]="heightValue()"
    >
      @if (label()) {
        <span [attr.id]="labelId" class="mb-1.5 block text-sm font-medium text-[var(--foreground)]">
          {{ label() }}
        </span>
      }

      <div [class]="fieldClasses()" (click)="focusInput()">
        @for (tag of tags(); track $index; let index = $index) {
          <span
            class="inline-flex max-w-full items-center gap-1 rounded-[var(--radius-xs)] bg-[var(--surface-muted)] px-2 py-0.5 text-xs text-[var(--foreground)]"
          >
            <span class="truncate">{{ tag }}</span>
            <button
              type="button"
              [attr.aria-label]="'Remove ' + tag"
              [disabled]="isDisabled()"
              (click)="removeFromChip($event, index)"
              class="flex size-4 shrink-0 items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="size-3"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </span>
        }

        <input
          #input
          type="text"
          [attr.name]="name() ?? null"
          autocomplete="off"
          [disabled]="isDisabled()"
          [value]="query()"
          [attr.aria-labelledby]="label() ? labelId : null"
          [attr.aria-label]="label() ? null : 'Add a tag'"
          [attr.aria-invalid]="invalid() || null"
          [attr.aria-controls]="matches().length > 0 ? listId : null"
          [attr.placeholder]="atMax() ? '' : placeholder()"
          [class]="inputClasses()"
          (input)="onQuery($event)"
          (keydown)="onKeyDown($event)"
          (blur)="onBlur()"
          (focus)="focused.set(true)"
        />
      </div>

      @if (matches().length > 0 && focused() && !isDisabled()) {
        <div
          [attr.id]="listId"
          role="listbox"
          aria-label="Suggestions"
          class="absolute inset-x-0 top-full z-20 mt-1 overflow-hidden rounded-[var(--tag-radius)] border border-[var(--border)] bg-[var(--surface-raised)] py-1 shadow-[var(--shadow-md)]"
        >
          @for (item of matches(); track item) {
            <button
              type="button"
              role="option"
              aria-selected="false"
              (click)="pickSuggestion(item)"
              class="flex w-full items-center px-3 py-2 text-start text-sm text-[var(--foreground)] transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--ring)]"
            >
              {{ item }}
            </button>
          }
        </div>
      }

      @if (notice()) {
        <p role="status" class="mt-1 text-xs text-[var(--muted)]">{{ notice() }}</p>
      } @else if (hint()) {
        <p class="mt-1 text-xs text-[var(--muted)]">{{ hint() }}</p>
      }
    </div>
  `,
})
export class TagInputComponent implements ControlValueAccessor {
  /** Input placeholder. */
  readonly placeholder = input('Add a tag...');
  /** Cap on the number of tags. */
  readonly max = input<number | undefined>(undefined);
  /** Cap on a single tag's length. */
  readonly maxLength = input<number | undefined>(undefined);
  /** Shown while typing, filtered by the query. */
  readonly suggestions = input<string[] | undefined>(undefined);
  /** Permit the same tag twice. */
  readonly allowDuplicates = input(false);
  /** Keys or characters that add a tag. 'Enter' always works. */
  readonly delimiters = input<string[]>(['Enter', ',']);
  /** Field label. */
  readonly label = input('');
  /** Helper line under the field. */
  readonly hint = input('');
  /** Field height: 2rem, 2.5rem or 3rem. */
  readonly size = input<TagInputSize>('md');
  /** Error styling and aria-invalid. */
  readonly invalid = input(false);
  readonly disabled = input(false);
  /** Forwarded to the text input so the tags submit with a form. */
  readonly name = input<string | undefined>(undefined);
  /** Corner rounding of the field and the tags: a token name or pixels. */
  readonly radius = input<Radius | number>('md');
  /** Two-way bindable: [(value)]="skills". */
  readonly value = model<string[]>([]);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly query = signal('');
  readonly focused = signal(false);
  readonly notice = signal('');

  readonly labelId = `uif-tag-label-${Math.random().toString(36).slice(2, 9)}`;
  readonly listId = `uif-tag-list-${Math.random().toString(36).slice(2, 9)}`;

  private readonly inputEl = viewChild.required<ElementRef<HTMLInputElement>>('input');
  private readonly rootEl = viewChild.required<ElementRef<HTMLElement>>('root');

  /** Set by the forms API; the `disabled` input wins when either is true. */
  private readonly formDisabled = signal(false);
  readonly isDisabled = computed(() => this.disabled() || this.formDisabled());

  readonly tags = computed(() => this.value());
  readonly atMax = computed(() => {
    const max = this.max();
    return max !== undefined && this.tags().length >= max;
  });

  readonly matches = computed(() => {
    const suggestions = this.suggestions();
    const needle = this.query().trim().toLowerCase();
    if (!suggestions || !needle) return [];
    return suggestions
      .filter((item) => item.toLowerCase().includes(needle) && !this.tags().includes(item))
      .slice(0, 6);
  });

  readonly radiusValue = computed(() => radiusOf(this.radius()));
  readonly heightValue = computed(() => FIELD_HEIGHT[this.size()]);

  readonly fieldClasses = computed(() =>
    [
      'flex min-h-[var(--tag-h)] flex-wrap items-center gap-1.5 rounded-[var(--tag-radius)] border bg-[var(--surface)] px-3 py-1.5 transition-colors',
      'focus-within:ring-2 focus-within:ring-[var(--ring)]/30',
      this.invalid() ? 'border-[var(--danger)]' : 'border-[var(--border-strong)]',
      this.isDisabled() ? 'cursor-not-allowed opacity-60' : 'cursor-text',
    ]
      .filter(Boolean)
      .join(' '),
  );

  readonly inputClasses = computed(() =>
    [
      'min-w-[6rem] flex-1 bg-transparent py-0.5 text-[var(--foreground)] outline-none placeholder:text-[var(--muted)]/70 focus-visible:outline-none',
      TEXT_SIZE[this.size()],
    ].join(' '),
  );

  private onChange: (tags: string[]) => void = () => {};
  onTouched: () => void = () => {};

  /** Close the suggestion list when the pointer lands outside the field. */
  @HostListener('document:pointerdown', ['$event'])
  onDocumentPointerDown(event: PointerEvent): void {
    if (!this.focused()) return;
    const root = this.rootEl().nativeElement;
    if (root && !root.contains(event.target as Node)) this.focused.set(false);
  }

  focusInput(): void {
    if (!this.isDisabled()) this.inputEl().nativeElement.focus();
  }

  onQuery(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
    this.notice.set('');
  }

  onBlur(): void {
    if (this.query().trim()) this.add(this.query());
    this.onTouched();
  }

  onKeyDown(event: KeyboardEvent): void {
    if (this.delimiters().includes(event.key) || event.key === 'Enter') {
      event.preventDefault();
      this.add(this.query());
      return;
    }
    if (event.key === 'Backspace' && this.query() === '' && this.tags().length > 0) {
      event.preventDefault();
      this.remove(this.tags().length - 1);
      return;
    }
    if (event.key === 'Escape') this.focused.set(false);
  }

  add(raw: string): void {
    let text = raw.trim();
    if (!text) return;
    const maxLength = this.maxLength();
    if (maxLength) text = text.slice(0, maxLength);
    if (!this.allowDuplicates() && this.tags().includes(text)) {
      this.notice.set(`"${text}" is already added.`);
      this.query.set('');
      return;
    }
    if (this.atMax()) {
      this.notice.set(`Only ${this.max()} tag${this.max() === 1 ? '' : 's'} allowed.`);
      return;
    }
    this.commit([...this.tags(), text]);
    this.notice.set('');
    this.query.set('');
  }

  remove(index: number): void {
    this.commit(this.tags().filter((_, position) => position !== index));
    this.notice.set('');
  }

  removeFromChip(event: Event, index: number): void {
    event.stopPropagation();
    this.remove(index);
  }

  pickSuggestion(item: string): void {
    this.add(item);
    this.focusInput();
  }

  private commit(next: string[]): void {
    this.value.set(next);
    this.onChange(next);
  }

  writeValue(value: string[] | null): void {
    this.value.set(Array.isArray(value) ? [...value] : []);
  }

  registerOnChange(fn: (tags: string[]) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.formDisabled.set(isDisabled);
  }
}
