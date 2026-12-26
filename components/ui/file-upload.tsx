'use client';

import * as React from 'react';

import { cx, radiusOf, vars, type Radius } from '@/lib/ui/props';

/** One row in the file list. `progress` is 0-100; `error` replaces the bar. */
export type UploadFile = {
  id: string;
  name: string;
  size: number;
  type?: string;
  progress?: number;
  error?: string;
};

export type FileUploadProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'onChange'
> & {
  /** Files with progress, controlled by you. When omitted the zone tracks its own. */
  files?: UploadFile[];
  /** Called with the chosen files that passed `accept`, `maxSize` and `maxFiles`. */
  onFilesChange?: (files: File[]) => void;
  /** Called when a row's remove button is used. */
  onRemove?: (id: string) => void;
  /** Native accept, e.g. 'image/*,.pdf'. */
  accept?: string;
  /** Allow more than one file. */
  multiple?: boolean;
  /** Bytes. Larger files are rejected with a message. */
  maxSize?: number;
  /** Cap on the number of files. */
  maxFiles?: number;
  /** Main prompt. */
  label?: string;
  /** Line under the prompt. */
  hint?: string;
  /** Layout: a full dropzone or a single compact row. */
  variant?: 'dropzone' | 'compact';
  /** Disables the zone. */
  disabled?: boolean;
  /** Error line under the zone. */
  error?: string;
  /** Corner rounding of the zone: a token name or pixels. */
  radius?: Radius | number;
};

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
export function FileUpload({
  files,
  onFilesChange,
  onRemove,
  accept,
  multiple = true,
  maxSize,
  maxFiles,
  label = 'Drop files here or click to browse',
  hint,
  variant = 'dropzone',
  disabled = false,
  error,
  radius = 'md',
  className = '',
  style,
  ...props
}: FileUploadProps) {
  const [over, setOver] = React.useState(false);
  const [innerFiles, setInnerFiles] = React.useState<UploadFile[]>([]);
  const [rejection, setRejection] = React.useState('');
  const inputRef = React.useRef<HTMLInputElement>(null);

  const list = files ?? innerFiles;
  const shownError = error ?? rejection;
  const hasRoom = maxFiles === undefined || list.length < maxFiles;

  /* The native picker honours `accept`; a drop does not, so check it here too. */
  const matchesAccept = (file: File) => {
    if (!accept) return true;
    const rules = accept.split(',').map((rule) => rule.trim().toLowerCase()).filter(Boolean);
    if (rules.length === 0) return true;
    const name = file.name.toLowerCase();
    const type = file.type.toLowerCase();
    return rules.some((rule) => {
      if (rule.startsWith('.')) return name.endsWith(rule);
      if (rule.endsWith('/*')) return type.startsWith(rule.slice(0, -1));
      return type === rule;
    });
  };

  const take = (picked: FileList | null) => {
    if (!picked || disabled) return;
    const incoming = Array.from(picked);
    const tooBig: string[] = [];
    const wrongType: string[] = [];
    const accepted: File[] = [];

    for (const file of incoming) {
      if (!matchesAccept(file)) {
        wrongType.push(file.name);
        continue;
      }
      if (maxSize !== undefined && file.size > maxSize) {
        tooBig.push(`${file.name} is ${sizeText(file.size)} (limit ${sizeText(maxSize)})`);
        continue;
      }
      accepted.push(file);
    }

    const room =
      maxFiles === undefined
        ? accepted
        : accepted.slice(0, Math.max(0, maxFiles - list.length));

    setRejection(
      tooBig.length > 0
        ? `Not added: ${tooBig.join(', ')}.`
        : wrongType.length > 0
          ? `Not added: ${wrongType.join(', ')} — this field accepts ${accept}.`
          : maxFiles !== undefined && accepted.length > room.length
            ? `Only ${maxFiles} file${maxFiles === 1 ? '' : 's'} allowed.`
            : '',
    );

    if (room.length === 0) return;
    if (files === undefined) {
      setInnerFiles((previous) => [
        ...previous,
        ...room.map((file, index) => toUploadFile(file, previous.length + index)),
      ]);
    }
    onFilesChange?.(room);
  };

  const remove = (id: string) => {
    if (files === undefined) {
      setInnerFiles((previous) => previous.filter((file) => file.id !== id));
    }
    onRemove?.(id);
  };

  const openPicker = () => {
    if (!disabled) inputRef.current?.click();
  };

  return (
    <div
      className={cx('space-y-3', className)}
      style={vars({
        '--fu-radius': radiusOf(radius),
        ...(style as Record<string, string>),
      })}
      {...props}
    >
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled || undefined}
        aria-label={label}
        onClick={openPicker}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openPicker();
          }
        }}
        onDragOver={(event) => {
          /* Always prevent the browser from opening the file — even when the
             field is disabled, or the drop would navigate away. */
          event.preventDefault();
          if (disabled) return;
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(event) => {
          event.preventDefault();
          setOver(false);
          take(event.dataTransfer.files);
        }}
        className={cx(
          'rounded-[var(--fu-radius)] border border-dashed transition-colors',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
          variant === 'dropzone'
            ? 'flex flex-col items-center justify-center gap-1.5 px-4 py-8 text-center'
            : 'flex items-center justify-between gap-3 px-3 py-2.5 text-start',
          over
            ? 'border-[var(--primary)] bg-[var(--primary)]/8'
            : 'border-[var(--border-strong)] bg-[var(--surface)]',
          shownError && 'border-[var(--danger)]',
          disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer hover:bg-[var(--surface-muted)]',
        )}
      >
        <span
          className={cx(
            'flex items-center gap-2',
            variant === 'dropzone' && 'flex-col gap-1.5',
          )}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={cx(
              'shrink-0 text-[var(--muted)]',
              variant === 'dropzone' ? 'size-7' : 'size-4',
            )}
            aria-hidden="true"
          >
            <path d="M12 16V4m0 0L8 8m4-4 4 4" />
            <path d="M20 16v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2" />
          </svg>
          <span className="min-w-0">
            <span
              className={cx(
                'block text-[var(--foreground)]',
                variant === 'dropzone' ? 'text-sm font-medium' : 'truncate text-sm',
              )}
            >
              {label}
            </span>
            {hint ? (
              <span className="mt-1 block text-xs leading-relaxed text-[var(--muted)]">
                {hint}
              </span>
            ) : null}
          </span>
        </span>
        {variant === 'dropzone' && hasRoom ? (
          <span className="text-xs text-[var(--muted)]">
            {accept ? `Accepts ${accept}` : 'Any file type'}
            {maxSize ? ` - up to ${sizeText(maxSize)}` : ''}
          </span>
        ) : null}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        tabIndex={-1}
        aria-hidden="true"
        className="sr-only"
        onChange={(event) => {
          take(event.target.files);
          event.target.value = '';
        }}
      />

      {shownError ? (
        <p role="alert" className="text-xs font-medium text-[var(--danger)]">
          {shownError}
        </p>
      ) : null}

      {list.length > 0 ? (
        <ul className="space-y-2">
          {list.map((file) => (
            <li
              key={file.id}
              className="flex items-start gap-3 rounded-[var(--fu-radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2"
            >
              <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-[var(--radius-xs)] bg-[var(--surface-muted)] text-[11px] font-semibold uppercase text-[var(--muted)]">
                {file.name.split('.').pop()?.slice(0, 4) ?? 'file'}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-sm text-[var(--foreground)]">
                    {file.name}
                  </span>
                  <span className="shrink-0 text-xs text-[var(--muted)]">
                    {sizeText(file.size)}
                  </span>
                </span>
                {file.error ? (
                  <span className="mt-1 block text-xs text-[var(--danger)]">
                    {file.error}
                  </span>
                ) : file.progress !== undefined && file.progress < 100 ? (
                  <span className="mt-1.5 flex items-center gap-2">
                    <span className="h-1 flex-1 overflow-hidden rounded-full bg-[var(--surface-muted)]">
                      <span
                        className="block h-full rounded-full bg-[var(--primary)] motion-safe:transition-[inline-size] motion-safe:duration-200"
                        style={{ inlineSize: `${file.progress}%` }}
                      />
                    </span>
                    <span className="w-9 text-end text-[11px] tabular-nums text-[var(--muted)]">
                      {file.progress}%
                    </span>
                  </span>
                ) : null}
              </span>
              <button
                type="button"
                aria-label={`Remove ${file.name}`}
                disabled={disabled}
                onClick={() => remove(file.id)}
                className="flex size-6 shrink-0 items-center justify-center rounded-[var(--radius-xs)] text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-4"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export default FileUpload;
