/**
 * timeline — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
import { cx } from "@/lib/ui/props";
const markerTone = {
  default: "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--muted)]",
  primary: "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]",
  success: "border-[var(--success)] bg-[var(--success)] text-[var(--primary-foreground)]",
  warning: "border-[var(--warning)] bg-[var(--warning)] text-[var(--primary-foreground)]",
  danger: "border-[var(--danger)] bg-[var(--danger)] text-[var(--primary-foreground)]"
};
function Timeline({
  items = [],
  size = "md",
  line = "solid",
  align = "left",
  className = "",
  ...props
}) {
  return <ol className={cx("relative", className)} {...props}>
      {items.length === 0 ? <li className="text-sm text-[var(--muted)]">No activity to show yet.</li> : null}

      {items.map((item, index) => {
    const last = index === items.length - 1;
    const tone = item.tone ?? "default";
    return <li
      key={item.id}
      className={cx(
        "relative flex gap-3",
        size === "sm" ? "pb-4" : "pb-6",
        align === "right" && "flex-row-reverse text-end"
      )}
    >
            <div className="flex flex-col items-center">
              <span
      aria-hidden="true"
      className={cx(
        "mt-1 grid shrink-0 place-items-center rounded-full border-2 [&_svg]:size-4",
        item.icon ? "size-7" : "size-2.5",
        markerTone[tone]
      )}
    >
                {item.icon}
              </span>
              {!last && line !== "none" ? <span
      aria-hidden="true"
      className={cx(
        "mt-1 w-px flex-1",
        line === "dashed" ? "border-s border-dashed border-[var(--border)]" : "bg-[var(--border)]"
      )}
    /> : null}
            </div>

            <div className={cx("min-w-0 flex-1", size === "sm" ? "space-y-0.5" : "space-y-1")}>
              <div
      className={cx(
        "flex flex-wrap items-baseline gap-x-2 gap-y-0.5",
        align === "right" && "flex-row-reverse"
      )}
    >
                <p
      className={cx(
        "break-words font-medium text-[var(--foreground)]",
        size === "sm" ? "text-xs" : "text-sm"
      )}
    >
                  {item.title}
                </p>
                {item.time ? item.dateTime ? <time
      dateTime={item.dateTime}
      className="shrink-0 text-xs text-[var(--muted)]"
    >
                      {item.time}
                    </time> : <span className="shrink-0 text-xs text-[var(--muted)]">{item.time}</span> : null}
              </div>
              {item.description ? <p
      className={cx(
        "break-words leading-relaxed text-[var(--muted)]",
        size === "sm" ? "text-xs" : "text-sm"
      )}
    >
                  {item.description}
                </p> : null}
            </div>
          </li>;
  })}
    </ol>;
}
var stdin_default = Timeline;
export {
  Timeline,
  stdin_default as default
};
