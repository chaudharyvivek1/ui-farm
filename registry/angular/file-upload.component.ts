import { CommonModule } from '@angular/common';
import { Component, ElementRef, computed, input, output, signal, viewChild } from '@angular/core';

/** One row in the file list. `progress` is 0-100; `error` replaces the bar. */
export type UploadFile = {
  id: string;
  name: string;
  size: number;
  type?: string;
  progress?: number;
  error?: string;
};

type Radius = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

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

const sizeText = (bytes: number) =>
  bytes >= 1024 * 1024
    ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;

const toUploadFile = (file: File, index: number): UploadFile => ({
  id: `${file.name}-${file.size}-${file.lastModified}-${index}`,
  name: file.name,
  size: file.size,
  type: file.type,
});

/** Drop zone and file list with size, progress and remove per row. */
@Component({
  selector: 'uif-file-upload',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="classes()" [style.--fu-radius]="radiusValue()">
      <div
        role="button"
        [attr.tabindex]="isDisabled() ? -1 : 0"
        [attr.aria-disabled]="isDisabled() || null"
        [attr.aria-label]="label()"
        [class]="zoneClasses()"
        (click)="openPicker()"
        (keydown)="onZoneKeyDown($event)"
        (dragover)="onDragOver($event)"
        (dragleave)="over.set(false)"
        (drop)="onDrop($event)"
      >
        <span
          class="flex items-center gap-2"
          [class.flex-col]="variant() === 'dropzone'"
          [class.gap-1.5]="variant() === 'dropzone'"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            [class]="iconClasses()"
            aria-hidden="true"
          >
            <path d="M12 16V4m0 0L8 8m4-4 4 4" />
            <path d="M20 16v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2" />
          </svg>
          <span class="min-w-0">
            <span [class]="labelClasses()">{{ label() }}</span>
            @if (hint()) {
              <span class="mt-1 block text-xs leading-relaxed text-[var(--muted)]">
                {{ hint() }}
              </span>
            }
          </span>
        </span>

        @if (variant() === 'dropzone' && hasRoom()) {
          <span class="text-xs text-[var(--muted)]">
            {{ (accept() ? 'Accepts ' + accept() : 'Any file type') + limitText() }}
          </span>
        }
      </div>

      <input
        #picker
        type="file"
        [attr.accept]="accept() ?? null"
        [multiple]="multiple()"
        [disabled]="isDisabled()"
        tabindex="-1"
        aria-hidden="true"
        class="sr-only"
        (change)="onPicked($event)"
      />

      @if (shownError()) {
        <p role="alert" class="text-xs font-medium text-[var(--danger)]">{{ shownError() }}</p>
      }

      @if (list().length > 0) {
        <ul class="space-y-2">
          @for (file of list(); track file.id) {
            <li
              class="flex items-start gap-3 rounded-[var(--fu-radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2"
            >
              <span
                class="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-[var(--radius-xs)] bg-[var(--surface-muted)] text-[11px] font-semibold uppercase text-[var(--muted)]"
              >
                {{ extension(file.name) }}
              </span>
              <span class="min-w-0 flex-1">
                <span class="flex items-baseline justify-between gap-2">
                  <span class="truncate text-sm text-[var(--foreground)]">{{ file.name }}</span>
                  <span class="shrink-0 text-xs text-[var(--muted)]">{{ sizeText(file.size) }}</span>
                </span>
                @if (file.error) {
                  <span class="mt-1 block text-xs text-[var(--danger)]">{{ file.error }}</span>
                } @else if (file.progress !== undefined && file.progress < 100) {
                  <span class="mt-1.5 flex items-center gap-2">
                    <span class="h-1 flex-1 overflow-hidden rounded-full bg-[var(--surface-muted)]">
                      <span
                        class="block h-full rounded-full bg-[var(--primary)] motion-safe:transition-[inline-size] motion-safe:duration-200"
                        [style.inline-size]="file.progress + '%'"
                      ></span>
                    </span>
                    <span class="w-9 text-end text-[11px] tabular-nums text-[var(--muted)]">
                      {{ file.progress }}%
                    </span>
                  </span>
                }
              </span>
              <button
                type="button"
                [attr.aria-label]="'Remove ' + file.name"
                [disabled]="isDisabled()"
                (click)="remove(file.id)"
                class="flex size-6 shrink-0 items-center justify-center rounded-[var(--radius-xs)] text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="size-4"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </li>
          }
        </ul>
      }
    </div>
  `,
})
export class FileUploadComponent {
  /** Files with progress, controlled by you. When omitted the zone tracks its own. */
  readonly files = input<UploadFile[] | undefined>(undefined);
  /** Native accept, e.g. 'image/*,.pdf'. */
  readonly accept = input<string | undefined>(undefined);
  /** Allow more than one file. */
  readonly multiple = input(true);
  /** Bytes. Larger files are rejected with a message. */
  readonly maxSize = input<number | undefined>(undefined);
  /** Cap on the number of files. */
  readonly maxFiles = input<number | undefined>(undefined);
  /** Main prompt. */
  readonly label = input('Drop files here or click to browse');
  /** Line under the prompt. */
  readonly hint = input('');
  /** Layout: a full dropzone or a single compact row. */
  readonly variant = input<'dropzone' | 'compact'>('dropzone');
  /** Disables the zone. */
  readonly disabled = input(false);
  /** Error line under the zone. */
  readonly error = input('');
  /** Corner rounding of the zone: a token name or pixels. */
  readonly radius = input<Radius | number>('md');
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  /** Called with the chosen files that passed `accept`, `maxSize` and `maxFiles`. */
  readonly filesChange = output<File[]>();
  /** Called when a row's remove button is used. */
  readonly fileRemoved = output<string>();

  readonly over = signal(false);
  readonly rejection = signal('');
  private readonly innerFiles = signal<UploadFile[]>([]);

  private readonly picker = viewChild<ElementRef<HTMLInputElement>>('picker');

  /** The controlled list when the caller passes one, otherwise our own. */
  readonly list = computed(() => this.files() ?? this.innerFiles());
  readonly shownError = computed(() => this.error() || this.rejection());
  readonly hasRoom = computed(
    () => this.maxFiles() === undefined || this.list().length < this.maxFiles()!,
  );
  readonly radiusValue = computed(() => radiusOf(this.radius()));

  readonly classes = computed(() =>
    ['space-y-3', this.extraClass()].filter(Boolean).join(' '),
  );

  readonly zoneClasses = computed(() =>
    [
      'rounded-[var(--fu-radius)] border border-dashed transition-colors',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
      this.variant() === 'dropzone'
        ? 'flex flex-col items-center justify-center gap-1.5 px-4 py-8 text-center'
        : 'flex items-center justify-between gap-3 px-3 py-2.5 text-start',
      this.over()
        ? 'border-[var(--primary)] bg-[var(--primary)]/8'
        : 'border-[var(--border-strong)] bg-[var(--surface)]',
      this.shownError() ? 'border-[var(--danger)]' : '',
      this.isDisabled()
        ? 'cursor-not-allowed opacity-60'
        : 'cursor-pointer hover:bg-[var(--surface-muted)]',
    ]
      .filter(Boolean)
      .join(' '),
  );

  /** The " - up to 5.0 MB" tail of the dropzone hint. */
  readonly limitText = computed(() => {
    const limit = this.maxSize();
    return limit ? ' - up to ' + sizeText(limit) : '';
  });

  readonly iconClasses = computed(() =>
    [
      'shrink-0 text-[var(--muted)]',
      this.variant() === 'dropzone' ? 'size-7' : 'size-4',
    ].join(' '),
  );

  readonly labelClasses = computed(() =>
    [
      'block text-[var(--foreground)]',
      this.variant() === 'dropzone' ? 'text-sm font-medium' : 'truncate text-sm',
    ].join(' '),
  );

  /** The `disabled` input, or the forms API — whichever asks for it. */
  private readonly formDisabled = signal(false);
  readonly isDisabled = computed(() => this.disabled() || this.formDisabled());

  sizeText = sizeText;

  extension(name: string): string {
    return name.split('.').pop()?.slice(0, 4) || 'file';
  }

  openPicker(): void {
    if (this.isDisabled()) return;
    this.picker()?.nativeElement.click();
  }

  onZoneKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.openPicker();
    }
  }

  onDragOver(event: DragEvent): void {
    if (this.isDisabled()) return;
    event.preventDefault();
    this.over.set(true);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.over.set(false);
    this.take(event.dataTransfer?.files ?? null);
  }

  onPicked(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.take(input.files);
    input.value = '';
  }

  /** Filter the picked files by size and count, then add the survivors. */
  take(picked: FileList | null): void {
    if (!picked || this.isDisabled()) return;
    const incoming = Array.from(picked);
    const tooBig: string[] = [];
    const accepted: File[] = [];

    for (const file of incoming) {
      const limit = this.maxSize();
      if (limit !== undefined && file.size > limit) {
        tooBig.push(`${file.name} is ${sizeText(file.size)} (limit ${sizeText(limit)})`);
        continue;
      }
      accepted.push(file);
    }

    const maxFiles = this.maxFiles();
    const room =
      maxFiles === undefined ? accepted : accepted.slice(0, Math.max(0, maxFiles - this.list().length));

    this.rejection.set(
      tooBig.length > 0
        ? `Not added: ${tooBig.join(', ')}.`
        : maxFiles !== undefined && accepted.length > room.length
          ? `Only ${maxFiles} file${maxFiles === 1 ? '' : 's'} allowed.`
          : '',
    );

    if (room.length === 0) return;
    if (this.files() === undefined) {
      const previous = this.innerFiles();
      this.innerFiles.set([
        ...previous,
        ...room.map((file, index) => toUploadFile(file, previous.length + index)),
      ]);
    }
    this.filesChange.emit(room);
  }

  remove(id: string): void {
    if (this.files() === undefined) {
      this.innerFiles.set(this.innerFiles().filter((file) => file.id !== id));
    }
    this.fileRemoved.emit(id);
  }

  setDisabledState(isDisabled: boolean): void {
    this.formDisabled.set(isDisabled);
  }
}
