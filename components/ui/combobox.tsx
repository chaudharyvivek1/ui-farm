'use client';

import * as React from 'react';

import { cx, radiusOf, vars, type Radius } from '@/lib/ui/props';

/** One row in the list. `group` puts it under a heading. */
export type ComboboxOption = {
  value: string;
  label: string;
  description?: string;
  group?: string;
  disabled?: boolean;
};

export type ComboboxSize = 'sm' | 'md' | 'lg';

export type ComboboxProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'onChange'
> & {
  /** The list. Filtered locally unless `onSearch` is given. */
  options?: ComboboxOption[];
  /** Controlled value: a string, or a string[] when `multiple`. */
  value?: string | string[];
  /** Uncontrolled starting value. */
  defaultValue?: string | string[];
  /** Fires on select and clear. */
  onValueChange?: (value: string | string[]) => void;
  /** Called after 200 ms of typing; omit for local filtering. */
  onSearch?: (query: string) => void;
  /** Chips in the field and multi-select. */
  multiple?: boolean;
  /** Shows a spinner row instead of the list. */
  loading?: boolean;
  /** Input placeholder. */
  placeholder?: string;
  /** Shown when the filter matches nothing. */
  emptyText?: string;
  /** Visible label above the field. */
  label?: string;
  /** Field height: 2rem, 2.5rem or 3rem. */
  size?: ComboboxSize;
  /** Error styling and aria-invalid. */
  invalid?: boolean;
  /** Disables the field. */
  disabled?: boolean;
  /** Shows a clear button when there is a value. */
  clearable?: boolean;
  /** Corner rounding: a token name or pixels. */
  radius?: Radius | number;
  /** Forwarded to the text input so the value submits with a form. */
  name?: string;
};

const fieldHeight: Record<ComboboxSize, string> = {
  sm: '2rem',
  md: '2.5rem',
  lg: '3rem',
};

const textSize: Record<ComboboxSize, string> = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
};

/** Searchable select: filter, keyboard navigation, groups and multi-select. */
export function Combobox({
  options = [],
  value,
  defaultValue,
  onValueChange,
  onSearch,
  multiple = false,
  loading = false,
  placeholder = 'Search...',
  emptyText = 'No matches.',
  label,
  size = 'md',
  invalid = false,
  disabled = false,
  clearable = true,
  radius = 'md',
  name,
  className = '',
  style,
  ...props
}: ComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const [inner, setInner] = React.useState<string | string[]>(
    defaultValue ?? (multiple ? [] : ''),
  );
  const [active, setActive] = React.useState(0);

  const rootRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const searchTimer = React.useRef<number | undefined>(undefined);
  const listId = React.useId();
  const inputId = React.useId();

  const selected = value ?? inner;
  const selectedList = Array.isArray(selected) ? selected : [];
  const hasValue = Array.isArray(selected) ? selected.length > 0 : selected !== '';

  const isOn = (candidate: string) =>
    Array.isArray(selected) ? selected.includes(candidate) : selected === candidate;

  /* Server search owns the list; local search filters on the label. */
  const filtered = React.useMemo(() => {
    if (onSearch) return options;
    const needle = query.trim().toLowerCase();
    if (!needle) return options;
    return options.filter((option) => option.label.toLowerCase().includes(needle));
  }, [options, query, onSearch]);

  const groups = React.useMemo(() => {
    const map = new Map<string, ComboboxOption[]>();
    for (const option of filtered) {
      const key = option.group ?? '';
      const bucket = map.get(key);
      if (bucket) bucket.push(option);
      else map.set(key, [option]);
    }
    return [...map.entries()];
  }, [filtered]);

  const activeOption = filtered[active];

  const commit = (next: string | string[]) => {
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };

  const pick = (option: ComboboxOption | undefined) => {
    if (!option || option.disabled) return;
    if (multiple) {
      const list = Array.isArray(selected) ? selected : [];
      commit(
        list.includes(option.value)
          ? list.filter((entry) => entry !== option.value)
          : [...list, option.value],
      );
      setQuery('');
      setActive(0);
      return;
    }
    commit(option.value);
    setQuery('');
    setOpen(false);
  };

  const clear = () => {
    commit(multiple ? [] : '');
    setQuery('');
    setActive(0);
    inputRef.current?.focus();
  };

  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  React.useEffect(() => () => window.clearTimeout(searchTimer.current), []);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const next = event.target.value;
    setQuery(next);
    setOpen(true);
    setActive(0);
    if (onSearch) {
      window.clearTimeout(searchTimer.current);
      searchTimer.current = window.setTimeout(() => onSearch(next), 200);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    const last = Math.max(filtered.length - 1, 0);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      /* From the closed state the first press only opens the list, so the
         first option stays active instead of being skipped. */
      if (!open) {
        setOpen(true);
        setActive(0);
        return;
      }
      setActive((index) => Math.min(index + 1, last));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      setActive((index) => Math.max(index - 1, 0));
    } else if (event.key === 'Home' && open) {
      event.preventDefault();
      setActive(0);
    } else if (event.key === 'End' && open) {
      event.preventDefault();
      setActive(last);
    } else if (event.key === 'Enter' && open) {
      event.preventDefault();
      pick(activeOption);
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      setOpen(false);
      setQuery('');
    } else if (
      event.key === 'Backspace' &&
      query === '' &&
      multiple &&
      selectedList.length > 0
    ) {
      const lastValue = selectedList[selectedList.length - 1];
      pick(options.find((option) => option.value === lastValue));
    }
  };

  const chips = multiple
    ? options.filter((option) => selectedList.includes(option.value))
    : [];

  return (
    <div
      ref={rootRef}
      className={cx('relative w-full', className)}
      style={vars({
        '--cb-radius': radiusOf(radius),
        '--cb-h': fieldHeight[size],
        ...(style as Record<string, string>),
      })}
      {...props}
    >
      {label ? (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-sm font-medium text-[var(--foreground)]"
        >
          {label}
        </label>
      ) : null}

      <div
        className={cx(
          'flex min-h-[var(--cb-h)] flex-wrap items-center gap-1.5 rounded-[var(--cb-radius)] border bg-[var(--surface)] px-3 py-1.5',
          'focus-within:ring-2 focus-within:ring-[var(--ring)]/30',
          invalid ? 'border-[var(--danger)]' : 'border-[var(--border-strong)]',
          disabled ? 'cursor-not-allowed opacity-60' : 'cursor-text',
        )}
        onClick={() => {
          if (disabled) return;
          setOpen(true);
          inputRef.current?.focus();
        }}
      >
        {chips.map((chip) => (
          <span
            key={chip.value}
            className="inline-flex max-w-full items-center gap-1 rounded-[var(--radius-xs)] bg-[var(--primary)]/12 px-2 py-0.5 text-xs text-[var(--foreground)]"
          >
            <span className="truncate">{chip.label}</span>
            <button
              type="button"
              aria-label={`Remove ${chip.label}`}
              disabled={disabled}
              onClick={(event) => {
                event.stopPropagation();
                pick(chip);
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

        {name
          ? selectedList.map((selected) => (
              <input
                key={selected}
                type="hidden"
                name={multiple ? `${name}[]` : name}
                value={selected}
              />
            ))
          : null}

        <input
          ref={inputRef}
          id={inputId}
          type="text"
          role="combobox"
          autoComplete="off"
          aria-expanded={open}
          aria-controls={open && !loading && filtered.length > 0 ? listId : undefined}
          aria-autocomplete="list"
          aria-activedescendant={
            open && activeOption ? `${listId}-opt-${active}` : undefined
          }
          aria-invalid={invalid || undefined}
          disabled={disabled}
          value={query}
          placeholder={chips.length > 0 ? '' : placeholder}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            if (!disabled) setOpen(true);
          }}
          className={cx(
            'min-w-[6rem] flex-1 bg-transparent py-0.5 text-[var(--foreground)] outline-none placeholder:text-[var(--muted)]/70',
            'focus-visible:outline-none',
            textSize[size],
          )}
        />

        {clearable && hasValue ? (
          <button
            type="button"
            aria-label="Clear selection"
            disabled={disabled}
            onClick={(event) => {
              event.stopPropagation();
              clear();
            }}
            className="flex size-6 shrink-0 items-center justify-center rounded-[var(--radius-xs)] text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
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
        ) : null}

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cx(
            'size-4 shrink-0 text-[var(--muted)] transition-transform duration-150 motion-reduce:transition-none',
            open && 'rotate-180',
          )}
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>

      {open && !disabled ? (
        <div className="absolute inset-x-0 top-full z-20 mt-1 overflow-hidden rounded-[var(--cb-radius)] border border-[var(--border)] bg-[var(--surface-raised)] shadow-[var(--shadow-md)]">
          {loading ? (
            <div className="flex items-center gap-2 px-3 py-2.5 text-sm text-[var(--muted)]">
              <span
                aria-hidden="true"
                className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
              />
              Searching...
            </div>
          ) : filtered.length === 0 ? (
            <p className="px-3 py-2.5 text-sm text-[var(--muted)]" role="status">
              {emptyText}
            </p>
          ) : (
            <div
              id={listId}
              role="listbox"
              aria-multiselectable={multiple || undefined}
              aria-label={label ?? 'Options'}
              className="max-h-60 overflow-y-auto py-1"
            >
              {groups.map(([group, items]) => (
                <React.Fragment key={group || '__all'}>
                  {group ? (
                    <p
                      role="presentation"
                      className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]"
                    >
                      {group}
                    </p>
                  ) : null}
                  {items.map((option) => {
                    const index = filtered.indexOf(option);
                    const on = isOn(option.value);
                    return (
                      <button
                        key={option.value}
                        id={`${listId}-opt-${index}`}
                        type="button"
                        role="option"
                        tabIndex={-1}
                        aria-selected={on}
                        disabled={option.disabled}
                        onMouseEnter={() => setActive(index)}
                        onClick={() => pick(option)}
                        className={cx(
                          'flex w-full items-center gap-2 px-3 py-2 text-start text-sm transition-colors',
                          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--ring)]',
                          index === active && 'bg-[var(--surface-muted)]',
                          option.disabled
                            ? 'cursor-not-allowed opacity-50'
                            : 'cursor-pointer hover:bg-[var(--surface-muted)]',
                        )}
                      >
                        <span className="flex min-w-0 flex-1 flex-col">
                          <span className="truncate text-[var(--foreground)]">
                            {option.label}
                          </span>
                          {option.description ? (
                            <span className="truncate text-xs text-[var(--muted)]">
                              {option.description}
                            </span>
                          ) : null}
                        </span>
                        {on ? (
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="size-4 shrink-0 text-[var(--primary)]"
                            aria-hidden="true"
                          >
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        ) : null}
                      </button>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}

export default Combobox;
