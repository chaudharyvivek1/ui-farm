'use client';

import * as React from 'react';

import { cx, radiusOf, vars, type Radius } from '@/lib/ui/props';

export type TagInputSize = 'sm' | 'md' | 'lg';

export type TagInputProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'onChange' | 'defaultValue'
> & {
  /** Controlled list. */
  value?: string[];
  /** Uncontrolled starting list. */
  defaultValue?: string[];
  /** Fires on add and remove. */
  onValueChange?: (tags: string[]) => void;
  /** Input placeholder. */
  placeholder?: string;
  /** Cap on the number of tags. */
  max?: number;
  /** Cap on a single tag's length. */
  maxLength?: number;
  /** Shown while typing, filtered by the query. */
  suggestions?: string[];
  /** Permit the same tag twice. */
  allowDuplicates?: boolean;
  /** Keys or characters that add a tag. 'Enter' always works. */
  delimiters?: string[];
  /** Field label. */
  label?: string;
  /** Helper line under the field. */
  hint?: string;
  /** Field height: 2rem, 2.5rem or 3rem. */
  size?: TagInputSize;
  /** Error styling and aria-invalid. */
  invalid?: boolean;
  /** Disables the field. */
  disabled?: boolean;
  /** Each tag is submitted as a hidden input named `<name>[]`. */
  name?: string;
  /** Corner rounding of the field and the tags: a token name or pixels. */
  radius?: Radius | number;
};

const fieldHeight: Record<TagInputSize, string> = {
  sm: '2rem',
  md: '2.5rem',
  lg: '3rem',
};

const textSize: Record<TagInputSize, string> = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
};

/** Free-text tags: type, press Enter or comma, remove with Backspace or the chip. */
export function TagInput({
  value,
  defaultValue = [],
  onValueChange,
  placeholder = 'Add a tag...',
  max,
  maxLength,
  suggestions,
  allowDuplicates = false,
  delimiters = [',', 'Enter'],
  label,
  hint,
  size = 'md',
  invalid = false,
  disabled = false,
  name,
  radius = 'md',
  className = '',
  style,
  ...props
}: TagInputProps) {
  const [inner, setInner] = React.useState<string[]>(defaultValue);
  const [query, setQuery] = React.useState('');
  const [focused, setFocused] = React.useState(false);
  const [notice, setNotice] = React.useState('');

  const rootRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const labelId = React.useId();
  const listId = React.useId();

  const tags = value ?? inner;
  const atMax = max !== undefined && tags.length >= max;

  const commit = (next: string[]) => {
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };

  const add = (raw: string) => {
    let text = raw.trim();
    if (!text) return;
    if (maxLength) text = text.slice(0, maxLength);
    if (!allowDuplicates && tags.includes(text)) {
      setNotice(`"${text}" is already added.`);
      setQuery('');
      return;
    }
    if (atMax) {
      setNotice(`Only ${max} tag${max === 1 ? '' : 's'} allowed.`);
      return;
    }
    commit([...tags, text]);
    setNotice('');
    setQuery('');
  };

  const remove = (index: number) => {
    commit(tags.filter((_, position) => position !== index));
    setNotice('');
  };

  const matches = React.useMemo(() => {
    if (!suggestions || !query.trim()) return [];
    const needle = query.trim().toLowerCase();
    return suggestions
      .filter((item) => item.toLowerCase().includes(needle) && !tags.includes(item))
      .slice(0, 6);
  }, [suggestions, query, tags]);

  React.useEffect(() => {
    if (!focused) return;
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [focused]);

  return (
    <div
      ref={rootRef}
      className={cx('relative w-full', className)}
      style={vars({
        '--tag-radius': radiusOf(radius),
        '--tag-h': fieldHeight[size],
        ...(style as Record<string, string>),
      })}
      {...props}
    >
      {label ? (
        <span
          id={labelId}
          className="mb-1.5 block text-sm font-medium text-[var(--foreground)]"
        >
          {label}
        </span>
      ) : null}

      <div
        className={cx(
          'flex min-h-[var(--tag-h)] flex-wrap items-center gap-1.5 rounded-[var(--tag-radius)] border bg-[var(--surface)] px-3 py-1.5 transition-colors',
          'focus-within:ring-2 focus-within:ring-[var(--ring)]/30',
          invalid ? 'border-[var(--danger)]' : 'border-[var(--border-strong)]',
          disabled ? 'cursor-not-allowed opacity-60' : 'cursor-text',
        )}
        onClick={() => {
          if (!disabled) inputRef.current?.focus();
        }}
      >
        {tags.map((tag, index) => (
          <span
            key={`${tag}-${index}`}
            className="inline-flex max-w-full items-center gap-1 rounded-[var(--radius-xs)] bg-[var(--surface-muted)] px-2 py-0.5 text-xs text-[var(--foreground)]"
          >
            <span className="truncate">{tag}</span>
            <button
              type="button"
              aria-label={`Remove ${tag}`}
              disabled={disabled}
              onClick={(event) => {
                event.stopPropagation();
                remove(index);
              }}
              className="flex size-4 shrink-0 items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-3"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </span>
        ))}

        <input
          ref={inputRef}
          type="text"
          autoComplete="off"
          disabled={disabled}
          value={query}
          aria-labelledby={label ? labelId : undefined}
          aria-label={label ? undefined : 'Add a tag'}
          aria-invalid={invalid || undefined}
          aria-controls={matches.length > 0 ? listId : undefined}
          placeholder={atMax ? '' : placeholder}
          onChange={(event) => {
            setQuery(event.target.value);
            setNotice('');
          }}
          onKeyDown={(event) => {
            if (delimiters.includes(event.key) || event.key === 'Enter') {
              if (event.key === 'Enter' || delimiters.includes(event.key)) {
                event.preventDefault();
                add(query);
              }
              return;
            }
            if (event.key === 'Backspace' && query === '' && tags.length > 0) {
              event.preventDefault();
              remove(tags.length - 1);
            }
            if (event.key === 'Escape') setFocused(false);
          }}
          onBlur={(event) => {
            /* Clicking a suggestion moves focus to that button — do not commit
               the half-typed text first, or the suggestion can never be picked. */
            const next = event.relatedTarget as Node | null;
            if (next && rootRef.current?.contains(next)) return;
            if (query.trim()) add(query);
          }}
          onFocus={() => setFocused(true)}
          className={cx(
            'min-w-[6rem] flex-1 bg-transparent py-0.5 text-[var(--foreground)] outline-none placeholder:text-[var(--muted)]/70 focus-visible:outline-none',
            textSize[size],
          )}
        />
      </div>

      {matches.length > 0 && focused && !disabled ? (
        <div
          id={listId}
          role="listbox"
          aria-label="Suggestions"
          className="absolute inset-x-0 top-full z-20 mt-1 overflow-hidden rounded-[var(--tag-radius)] border border-[var(--border)] bg-[var(--surface-raised)] py-1 shadow-[var(--shadow-md)]"
        >
          {matches.map((item) => (
            <button
              key={item}
              type="button"
              role="option"
              aria-selected={false}
              onClick={() => {
                add(item);
                inputRef.current?.focus();
              }}
              className="flex w-full items-center px-3 py-2 text-start text-sm text-[var(--foreground)] transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--ring)]"
            >
              {item}
            </button>
          ))}
        </div>
      ) : null}

      {name
        ? tags.map((tag) => (
            <input key={`${tag}-${tag.length}`} type="hidden" name={`${name}[]`} value={tag} />
          ))
        : null}

      {notice ? (
        <p role="status" className="mt-1 text-xs text-[var(--muted)]">
          {notice}
        </p>
      ) : hint ? (
        <p className="mt-1 text-xs text-[var(--muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export default TagInput;
