/**
 * otp-input — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
import { cx, radiusOf, vars } from "@/lib/ui/props";
const boxSize = {
  sm: "2.25rem",
  md: "2.75rem",
  lg: "3.25rem"
};
const textSize = {
  sm: "text-base",
  md: "text-lg",
  lg: "text-xl"
};
const pattern = {
  numeric: /[^0-9]/g,
  alphanumeric: /[^a-zA-Z0-9]/g
};
function OtpInput({
  length = 6,
  value,
  defaultValue = "",
  onValueChange,
  onComplete,
  type = "numeric",
  size = "md",
  mask = false,
  invalid = false,
  disabled = false,
  autoFocus = true,
  separatorAfter,
  label = "One-time code",
  name,
  radius = "md",
  className = "",
  style,
  ...props
}) {
  const [inner, setInner] = React.useState(defaultValue);
  const refs = React.useRef([]);
  const current = (value ?? inner).slice(0, length);
  const chars = Array.from({ length }, (_, index) => current[index] ?? "");
  React.useEffect(() => {
    if (autoFocus) refs.current[0]?.focus();
  }, []);
  const commit = (next) => {
    const cleaned = next.slice(0, length);
    if (value === void 0) setInner(cleaned);
    onValueChange?.(cleaned);
    if (cleaned.length === length) onComplete?.(cleaned);
  };
  const focusAt = (index) => {
    const target = refs.current[Math.min(Math.max(index, 0), length - 1)];
    target?.focus();
    target?.select();
  };
  const write = (startIndex, raw) => {
    const incoming = raw.replace(pattern[type], "");
    if (!incoming) return;
    const next = chars.slice();
    let cursor = startIndex;
    for (const char of incoming) {
      if (cursor >= length) break;
      next[cursor] = char;
      cursor += 1;
    }
    commit(next.join(""));
    focusAt(cursor);
  };
  const clearAt = (index) => {
    const next = chars.slice();
    next[index] = "";
    commit(next.join(""));
  };
  return <div
    role="group"
    aria-label={label}
    className={cx("flex items-center gap-2", disabled && "opacity-60", className)}
    style={vars({
      "--otp-box": boxSize[size],
      "--otp-radius": radiusOf(radius),
      ...style
    })}
    {...props}
  >
      {name ? <input type="hidden" name={name} value={current} /> : null}

      {chars.map((char, index) => <React.Fragment key={index}>
          <input
    ref={(node) => {
      refs.current[index] = node;
    }}
    type={mask ? "password" : "text"}
    inputMode={type === "numeric" ? "numeric" : "text"}
    autoComplete={index === 0 ? "one-time-code" : "off"}
    value={char}
    maxLength={1}
    disabled={disabled}
    aria-label={`Character ${index + 1} of ${length}`}
    aria-invalid={invalid || void 0}
    onChange={(event) => {
      const raw = event.target.value;
      if (raw === "") {
        clearAt(index);
        return;
      }
      write(index, raw);
    }}
    onKeyDown={(event) => {
      if (event.key === "Backspace") {
        event.preventDefault();
        if (chars[index]) clearAt(index);
        else if (index > 0) {
          clearAt(index - 1);
          focusAt(index - 1);
        }
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        focusAt(index - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        focusAt(index + 1);
      } else if (event.key === "Home") {
        event.preventDefault();
        focusAt(0);
      } else if (event.key === "End") {
        event.preventDefault();
        focusAt(length - 1);
      } else if (event.key === "Delete") {
        event.preventDefault();
        clearAt(index);
      }
    }}
    onPaste={(event) => {
      event.preventDefault();
      write(index, event.clipboardData.getData("text"));
    }}
    onFocus={(event) => event.currentTarget.select()}
    className={cx(
      "size-[var(--otp-box)] shrink-0 rounded-[var(--otp-radius)] border bg-[var(--surface)] text-center font-semibold text-[var(--foreground)] transition-colors",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]",
      "disabled:cursor-not-allowed",
      invalid ? "border-[var(--danger)]" : "border-[var(--border-strong)]",
      textSize[size]
    )}
  />
          {separatorAfter && index === separatorAfter - 1 && index < length - 1 ? <span aria-hidden="true" className="text-[var(--muted)]">
              -
            </span> : null}
        </React.Fragment>)}
    </div>;
}
var stdin_default = OtpInput;
export {
  OtpInput,
  stdin_default as default
};
