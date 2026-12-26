/**
 * tag-input — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
import { cx, radiusOf, vars } from "@/lib/ui/props";
const fieldHeight = {
  sm: "2rem",
  md: "2.5rem",
  lg: "3rem"
};
const textSize = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base"
};
function TagInput({
  value,
  defaultValue = [],
  onValueChange,
  placeholder = "Add a tag...",
  max,
  maxLength,
  suggestions,
  allowDuplicates = false,
  delimiters = [",", "Enter"],
  label,
  hint,
  size = "md",
  invalid = false,
  disabled = false,
  name,
  radius = "md",
  className = "",
  style,
  ...props
}) {
  const [inner, setInner] = React.useState(defaultValue);
  const [query, setQuery] = React.useState("");
  const [focused, setFocused] = React.useState(false);
  const [notice, setNotice] = React.useState("");
  const rootRef = React.useRef(null);
  const inputRef = React.useRef(null);
  const labelId = React.useId();
  const listId = React.useId();
  const tags = value ?? inner;
  const atMax = max !== void 0 && tags.length >= max;
  const commit = (next) => {
    if (value === void 0) setInner(next);
    onValueChange?.(next);
  };
  const add = (raw) => {
    let text = raw.trim();
    if (!text) return;
    if (maxLength) text = text.slice(0, maxLength);
    if (!allowDuplicates && tags.includes(text)) {
      setNotice(`"${text}" is already added.`);
      setQuery("");
      return;
    }
    if (atMax) {
      setNotice(`Only ${max} tag${max === 1 ? "" : "s"} allowed.`);
      return;
    }
    commit([...tags, text]);
    setNotice("");
    setQuery("");
  };
  const remove = (index) => {
    commit(tags.filter((_, position) => position !== index));
    setNotice("");
  };
  const matches = React.useMemo(() => {
    if (!suggestions || !query.trim()) return [];
    const needle = query.trim().toLowerCase();
    return suggestions.filter((item) => item.toLowerCase().includes(needle) && !tags.includes(item)).slice(0, 6);
  }, [suggestions, query, tags]);
  React.useEffect(() => {
    if (!focused) return;
    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setFocused(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [focused]);
  return <div
    ref={rootRef}
    className={cx("relative w-full", className)}
    style={vars({
      "--tag-radius": radiusOf(radius),
      "--tag-h": fieldHeight[size],
      ...style
    })}
    {...props}
  >
      {label ? <span
    id={labelId}
    className="mb-1.5 block text-sm font-medium text-[var(--foreground)]"
  >
          {label}
        </span> : null}

      <div
    className={cx(
      "flex min-h-[var(--tag-h)] flex-wrap items-center gap-1.5 rounded-[var(--tag-radius)] border bg-[var(--surface)] px-3 py-1.5 transition-colors",
      "focus-within:ring-2 focus-within:ring-[var(--ring)]/30",
      invalid ? "border-[var(--danger)]" : "border-[var(--border-strong)]",
      disabled ? "cursor-not-allowed opacity-60" : "cursor-text"
    )}
    onClick={() => {
      if (!disabled) inputRef.current?.focus();
    }}
  >
        {tags.map((tag, index) => <span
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
          </span>)}

        <input
    ref={inputRef}
    type="text"
    autoComplete="off"
    disabled={disabled}
    value={query}
    aria-labelledby={label ? labelId : void 0}
    aria-label={label ? void 0 : "Add a tag"}
    aria-invalid={invalid || void 0}
    aria-controls={matches.length > 0 ? listId : void 0}
    placeholder={atMax ? "" : placeholder}
    onChange={(event) => {
      setQuery(event.target.value);
      setNotice("");
    }}
    onKeyDown={(event) => {
      if (delimiters.includes(event.key) || event.key === "Enter") {
        if (event.key === "Enter" || delimiters.includes(event.key)) {
          event.preventDefault();
          add(query);
        }
        return;
      }
      if (event.key === "Backspace" && query === "" && tags.length > 0) {
        event.preventDefault();
        remove(tags.length - 1);
      }
      if (event.key === "Escape") setFocused(false);
    }}
    onBlur={(event) => {
      const next = event.relatedTarget;
      if (next && rootRef.current?.contains(next)) return;
      if (query.trim()) add(query);
    }}
    onFocus={() => setFocused(true)}
    className={cx(
      "min-w-[6rem] flex-1 bg-transparent py-0.5 text-[var(--foreground)] outline-none placeholder:text-[var(--muted)]/70 focus-visible:outline-none",
      textSize[size]
    )}
  />
      </div>

      {matches.length > 0 && focused && !disabled ? <div
    id={listId}
    role="listbox"
    aria-label="Suggestions"
    className="absolute inset-x-0 top-full z-20 mt-1 overflow-hidden rounded-[var(--tag-radius)] border border-[var(--border)] bg-[var(--surface-raised)] py-1 shadow-[var(--shadow-md)]"
  >
          {matches.map((item) => <button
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
            </button>)}
        </div> : null}

      {name ? tags.map((tag) => <input key={`${tag}-${tag.length}`} type="hidden" name={`${name}[]`} value={tag} />) : null}

      {notice ? <p role="status" className="mt-1 text-xs text-[var(--muted)]">
          {notice}
        </p> : hint ? <p className="mt-1 text-xs text-[var(--muted)]">{hint}</p> : null}
    </div>;
}
var stdin_default = TagInput;
export {
  TagInput,
  stdin_default as default
};
