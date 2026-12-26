/**
 * date-picker — JavaScript version.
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
const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
const addDays = (date, days) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
const sameDay = (a, b) => Boolean(a && b) && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const dayKey = (date) => `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
const monthOf = (date) => new Date(date.getFullYear(), date.getMonth(), 1);
function buildMonth(view, weekStartsOn) {
  const first = new Date(view.getFullYear(), view.getMonth(), 1);
  const offset = (first.getDay() - weekStartsOn + 7) % 7;
  const start = addDays(first, -offset);
  return Array.from({ length: 42 }, (_, index) => addDays(start, index));
}
function DatePicker({
  value,
  defaultValue = null,
  onValueChange,
  mode = "single",
  min,
  max,
  locale = "en-IN",
  weekStartsOn = 1,
  placeholder = "Pick a date",
  label,
  size = "md",
  clearable = true,
  disabled = false,
  invalid = false,
  radius = "md",
  className = "",
  style,
  ...props
}) {
  const [inner, setInner] = React.useState(defaultValue);
  const [open, setOpen] = React.useState(false);
  const [pending, setPending] = React.useState(null);
  const [active, setActive] = React.useState(() => startOfDay(/* @__PURE__ */ new Date()));
  const [view, setView] = React.useState(() => monthOf(startOfDay(/* @__PURE__ */ new Date())));
  const rootRef = React.useRef(null);
  const triggerRef = React.useRef(null);
  const dayRefs = React.useRef(/* @__PURE__ */ new Map());
  const labelId = React.useId();
  const current = value === void 0 ? inner : value;
  const range = Array.isArray(current) ? current : null;
  const single = current instanceof Date ? current : null;
  const formatDay = React.useMemo(() => {
    const formatter = new Intl.DateTimeFormat(locale, {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    });
    return (date) => formatter.format(date);
  }, [locale]);
  const formatMonth = React.useMemo(() => {
    const formatter = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" });
    return (date) => formatter.format(date);
  }, [locale]);
  const weekdays = React.useMemo(() => {
    const formatter = new Intl.DateTimeFormat(locale, { weekday: "short" });
    const sunday = new Date(2024, 0, 7);
    return Array.from(
      { length: 7 },
      (_, index) => formatter.format(addDays(sunday, (index + weekStartsOn) % 7))
    );
  }, [locale, weekStartsOn]);
  const display = mode === "range" ? range ? `${formatDay(range[0])} - ${formatDay(range[1])}` : "" : single ? formatDay(single) : "";
  const days = React.useMemo(() => buildMonth(view, weekStartsOn), [view, weekStartsOn]);
  const isDisabledDay = (day) => {
    if (min && startOfDay(day).getTime() < startOfDay(min).getTime()) return true;
    if (max && startOfDay(day).getTime() > startOfDay(max).getTime()) return true;
    return false;
  };
  const isSelected = (day) => {
    if (mode === "range") {
      if (range) return sameDay(day, range[0]) || sameDay(day, range[1]);
      return sameDay(day, pending);
    }
    return sameDay(day, single);
  };
  const isInRange = (day) => {
    if (!range) return false;
    return startOfDay(day).getTime() > startOfDay(range[0]).getTime() && startOfDay(day).getTime() < startOfDay(range[1]).getTime();
  };
  const commit = (next) => {
    if (value === void 0) setInner(next);
    onValueChange?.(next);
  };
  const selectDay = (day) => {
    if (isDisabledDay(day)) return;
    setActive(day);
    if (mode === "range") {
      if (!pending) {
        setPending(day);
        return;
      }
      const next = pending.getTime() <= day.getTime() ? [pending, day] : [day, pending];
      commit(next);
      setPending(null);
      setOpen(false);
      triggerRef.current?.focus();
      return;
    }
    commit(day);
    setOpen(false);
    triggerRef.current?.focus();
  };
  const openPanel = () => {
    if (disabled) return;
    const seed = single ?? range?.[0] ?? pending ?? startOfDay(/* @__PURE__ */ new Date());
    setView(monthOf(seed));
    setActive(seed);
    setOpen(true);
  };
  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
        setPending(null);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);
  React.useEffect(() => {
    if (!open) return;
    dayRefs.current.get(dayKey(active))?.focus();
  }, [open, active]);
  const handleGridKeyDown = (event) => {
    let next = null;
    const offset = (active.getDay() - weekStartsOn + 7) % 7;
    if (event.key === "ArrowLeft") next = addDays(active, -1);
    else if (event.key === "ArrowRight") next = addDays(active, 1);
    else if (event.key === "ArrowUp") next = addDays(active, -7);
    else if (event.key === "ArrowDown") next = addDays(active, 7);
    else if (event.key === "Home") next = addDays(active, -offset);
    else if (event.key === "End") next = addDays(active, 6 - offset);
    else if (event.key === "PageUp") next = new Date(active.getFullYear(), active.getMonth() - 1, active.getDate());
    else if (event.key === "PageDown") next = new Date(active.getFullYear(), active.getMonth() + 1, active.getDate());
    else if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      setPending(null);
      return;
    } else return;
    event.preventDefault();
    const dir = next.getTime() >= active.getTime() ? 1 : -1;
    let target = startOfDay(next);
    for (let guard = 0; guard < 400 && isDisabledDay(target); guard += 1) {
      target = startOfDay(addDays(target, dir));
    }
    setActive(target);
    setView(monthOf(target));
  };
  return <div
    ref={rootRef}
    className={cx("relative w-full", className)}
    style={vars({
      "--dp-radius": radiusOf(radius),
      "--dp-h": fieldHeight[size],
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

      <div className="relative">
        <button
    ref={triggerRef}
    type="button"
    aria-haspopup="dialog"
    aria-expanded={open}
    aria-labelledby={label ? labelId : void 0}
    aria-label={label ? void 0 : "Pick a date"}
    aria-invalid={invalid || void 0}
    disabled={disabled}
    onClick={() => open ? setOpen(false) : openPanel()}
    onKeyDown={(event) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowDown" && !open) {
        event.preventDefault();
        openPanel();
      }
    }}
    className={cx(
      "flex h-[var(--dp-h)] w-full items-center gap-2 rounded-[var(--dp-radius)] border bg-[var(--surface)] px-3 text-start text-sm transition-colors",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]",
      invalid ? "border-[var(--danger)]" : "border-[var(--border-strong)]",
      disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer hover:bg-[var(--surface-muted)]",
      clearable && display ? "pe-9" : ""
    )}
  >
          <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-4 shrink-0 text-[var(--muted)]"
    aria-hidden="true"
  >
            <rect x="3" y="4" width="18" height="17" rx="2" />
            <path d="M8 2v4M16 2v4M3 10h18" />
          </svg>
          <span
    className={cx(
      "min-w-0 flex-1 truncate",
      display ? "text-[var(--foreground)]" : "text-[var(--muted)]/70"
    )}
  >
            {display || placeholder}
          </span>
        </button>

        {clearable && display && !disabled ? <button
    type="button"
    aria-label="Clear date"
    onClick={() => {
      commit(null);
      setPending(null);
    }}
    className="absolute end-2 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-[var(--radius-xs)] text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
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
          </button> : null}
      </div>

      {open ? <div
    role="dialog"
    aria-label="Choose a date"
    className="absolute z-20 mt-1 w-80 max-w-full rounded-[var(--dp-radius)] border border-[var(--border)] bg-[var(--surface-raised)] p-3 shadow-[var(--shadow-lg)]"
  >
          <div className="mb-2 flex items-center justify-between gap-2">
            <button
    type="button"
    aria-label="Previous month"
    onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}
    className="flex size-8 items-center justify-center rounded-[var(--radius-xs)] text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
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
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <p aria-live="polite" className="text-sm font-medium text-[var(--foreground)]">
              {formatMonth(view)}
            </p>
            <button
    type="button"
    aria-label="Next month"
    onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}
    className="flex size-8 items-center justify-center rounded-[var(--radius-xs)] text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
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
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>

          <div className="mb-1 grid grid-cols-7" aria-hidden="true">
            {weekdays.map((weekday) => <span
    key={weekday}
    className="py-1 text-center text-[11px] font-medium uppercase tracking-wide text-[var(--muted)]"
  >
                {weekday}
              </span>)}
          </div>

          <div className="grid grid-cols-7 gap-0.5" onKeyDown={handleGridKeyDown}>
            {days.map((day) => {
    const outside = day.getMonth() !== view.getMonth();
    const disabledDay = isDisabledDay(day);
    const selected = isSelected(day);
    const inRange = isInRange(day);
    return <button
      key={dayKey(day)}
      ref={(node) => {
        dayRefs.current.set(dayKey(day), node);
      }}
      type="button"
      tabIndex={sameDay(day, active) ? 0 : -1}
      disabled={disabledDay}
      aria-label={formatDay(day)}
      aria-pressed={selected}
      aria-current={sameDay(day, startOfDay(/* @__PURE__ */ new Date())) ? "date" : void 0}
      onClick={() => selectDay(day)}
      className={cx(
        "flex size-9 items-center justify-center rounded-[var(--radius-xs)] text-sm tabular-nums transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-inset",
        selected ? "bg-[var(--primary)] font-semibold text-[var(--primary-foreground)]" : inRange ? "bg-[var(--primary)]/12 text-[var(--foreground)]" : outside ? "text-[var(--muted)]/60 hover:bg-[var(--surface-muted)]" : "text-[var(--foreground)] hover:bg-[var(--surface-muted)]",
        disabledDay && "cursor-not-allowed opacity-40 hover:bg-transparent"
      )}
    >
                  {day.getDate()}
                </button>;
  })}
          </div>

          {mode === "range" && pending ? <p className="mt-2 text-xs text-[var(--muted)]">
              Start {formatDay(pending)} - pick the end date.
            </p> : null}
        </div> : null}
    </div>;
}
var stdin_default = DatePicker;
export {
  DatePicker,
  stdin_default as default
};
