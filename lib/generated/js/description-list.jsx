/**
 * description-list — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
import { cx, vars } from "@/lib/ui/props";
function CopyIcon() {
  return <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-3.5"
  >
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
    </svg>;
}
function CheckIcon() {
  return <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-3.5"
  >
      <path d="m5 13 4 4L19 7" />
    </svg>;
}
function DescriptionList({
  items = [],
  columns = 1,
  dividers = false,
  layout = "inline",
  labelWidth = "10rem",
  copyable = false,
  empty,
  className = "",
  style,
  ...props
}) {
  const [copied, setCopied] = React.useState(null);
  const timer = React.useRef(null);
  React.useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    []
  );
  const copy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      if (timer.current !== null) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(null), 1500);
    } catch {
      setCopied(null);
    }
  };
  if (items.length === 0) {
    return <div className={cx("w-full py-4 text-sm text-[var(--muted)]", className)}>
        {empty ?? "No details yet."}
      </div>;
  }
  return <dl
    className={cx(
      "w-full",
      columns === 2 && "grid gap-x-8 sm:grid-cols-2",
      dividers && columns === 1 && "divide-y divide-[var(--border)]",
      className
    )}
    style={vars({ "--dl-label": labelWidth, ...style })}
    {...props}
  >
      {items.map((item, index) => {
    const key = `${item.term}-${index}`;
    const copyText = item.copyValue;
    const hasValue = item.value !== null && item.value !== void 0 && item.value !== "";
    const isCopied = copied === key;
    return <div
      key={key}
      className={cx(
        "flex py-2",
        layout === "inline" ? "items-baseline gap-3" : "flex-col gap-0.5",
        dividers && columns === 2 && "border-b border-[var(--border)] last:border-0"
      )}
    >
            <dt
      className="shrink-0 text-xs font-medium uppercase tracking-wide text-[var(--muted)]"
      style={layout === "inline" ? { width: "var(--dl-label)" } : void 0}
    >
              {item.term}
            </dt>
            <dd className="flex min-w-0 flex-1 items-center gap-2 text-sm text-[var(--foreground)]">
              <span className="min-w-0 break-words">
                {hasValue ? item.value : <>
                    <span aria-hidden="true">—</span>
                    <span className="sr-only">Not set</span>
                  </>}
              </span>
              {copyable && copyText ? <button
      type="button"
      onClick={() => copy(key, copyText)}
      aria-label={isCopied ? `${item.term} copied` : `Copy ${item.term}`}
      className="shrink-0 rounded-[var(--radius-xs)] p-1 text-[var(--muted)] transition-colors duration-150 hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
    >
                  {isCopied ? <CheckIcon /> : <CopyIcon />}
                </button> : null}
              <span role="status" className="sr-only">
                {isCopied ? `${item.term} copied to clipboard` : ""}
              </span>
            </dd>
          </div>;
  })}
    </dl>;
}
var stdin_default = DescriptionList;
export {
  DescriptionList,
  stdin_default as default
};
