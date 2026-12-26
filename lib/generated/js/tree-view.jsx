/**
 * tree-view — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
import { cx, vars } from "@/lib/ui/props";
const INDENT = 16;
function TreeView({
  nodes = [],
  selectedId,
  onSelect,
  expandedIds,
  defaultExpandedIds = [],
  onExpandedChange,
  size = "md",
  guides = true,
  label = "Tree",
  className = "",
  style,
  ...props
}) {
  const [inner, setInner] = React.useState(defaultExpandedIds);
  const open = expandedIds ?? inner;
  const [focusedId, setFocusedId] = React.useState(null);
  const refs = React.useRef(/* @__PURE__ */ new Map());
  const typed = React.useRef({ text: "", at: 0 });
  const flat = React.useMemo(() => {
    const out = [];
    const walk = (list, level, parentId) => {
      for (const node of list) {
        const hasKids = Boolean(node.children?.length);
        const isOpen = open.includes(node.id);
        out.push({ node, level, parentId, hasKids, isOpen });
        if (hasKids && isOpen) walk(node.children, level + 1, node.id);
      }
    };
    walk(nodes, 1, null);
    return out;
  }, [nodes, open]);
  const tabStopId = flat.some((entry) => entry.node.id === focusedId) ? focusedId : flat[0]?.node.id ?? null;
  const setOpen = (next) => {
    if (expandedIds === void 0) setInner(next);
    onExpandedChange?.(next);
  };
  const toggle = (entry) => setOpen(
    entry.isOpen ? open.filter((id) => id !== entry.node.id) : [...open, entry.node.id]
  );
  const focusNode = (id) => {
    if (!id) return;
    setFocusedId(id);
    refs.current.get(id)?.focus();
  };
  const onKeyDown = (event, entry) => {
    const index = flat.findIndex((item) => item.node.id === entry.node.id);
    const { node, hasKids, isOpen, parentId } = entry;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      focusNode(flat[index + 1]?.node.id);
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      focusNode(flat[index - 1]?.node.id);
      return;
    }
    if (event.key === "Home") {
      event.preventDefault();
      focusNode(flat[0]?.node.id);
      return;
    }
    if (event.key === "End") {
      event.preventDefault();
      focusNode(flat[flat.length - 1]?.node.id);
      return;
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      if (node.disabled) return;
      if (hasKids && !isOpen) toggle(entry);
      else if (hasKids) focusNode(node.children?.[0]?.id);
      return;
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      if (hasKids && isOpen) toggle(entry);
      else focusNode(parentId);
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (node.disabled) return;
      onSelect?.(node);
      if (hasKids) toggle(entry);
      return;
    }
    if (event.key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) {
      const now = Date.now();
      const text = now - typed.current.at > 700 ? event.key : typed.current.text + event.key;
      typed.current = { text, at: now };
      const needle = text.toLowerCase();
      const ordered = [...flat.slice(index + 1), ...flat.slice(0, index + 1)];
      const hit = ordered.find(
        (item) => !item.node.disabled && item.node.label.toLowerCase().startsWith(needle)
      );
      if (hit) focusNode(hit.node.id);
    }
  };
  const renderNodes = (list, level, parentId) => list.map((node) => {
    const hasKids = Boolean(node.children?.length);
    const isOpen = open.includes(node.id);
    const entry = { node, level, parentId, hasKids, isOpen };
    const isSelected = selectedId === node.id;
    return <li
      key={node.id}
      ref={(element) => {
        if (element) refs.current.set(node.id, element);
        else refs.current.delete(node.id);
      }}
      role="treeitem"
      aria-level={level}
      aria-expanded={hasKids ? isOpen : void 0}
      aria-selected={isSelected}
      aria-disabled={node.disabled || void 0}
      tabIndex={tabStopId === node.id ? 0 : -1}
      onFocus={() => setFocusedId(node.id)}
      onKeyDown={(event) => onKeyDown(event, entry)}
      className="group relative block focus-visible:outline-none"
    >
          <span
      onClick={() => {
        if (node.disabled) return;
        setFocusedId(node.id);
        refs.current.get(node.id)?.focus();
        onSelect?.(node);
        if (hasKids) toggle(entry);
      }}
      className={cx(
        "relative flex h-[var(--tv-row-h)] cursor-pointer select-none items-center gap-1.5 rounded-[var(--radius-sm)] pe-2 text-sm text-[var(--foreground)] transition-colors duration-150",
        "hover:bg-[var(--surface-muted)]",
        "group-focus-visible:ring-2 group-focus-visible:ring-inset group-focus-visible:ring-[var(--ring)]",
        isSelected && "bg-[var(--primary)]/10 font-medium",
        node.disabled && "pointer-events-none opacity-40"
      )}
      style={{ paddingInlineStart: `${(level - 1) * INDENT + 6}px` }}
    >
            {guides ? Array.from({ length: level - 1 }).map((_, depth) => <span
      key={depth}
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 w-px bg-[var(--border)]"
      style={{ insetInlineStart: `${depth * INDENT + 13}px` }}
    />) : null}

            {hasKids ? <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cx(
        "size-3.5 shrink-0 text-[var(--muted)] transition-transform duration-150 motion-reduce:transition-none",
        isOpen && "rotate-90"
      )}
    >
                <path d="M9 6l6 6-6 6" />
              </svg> : <span aria-hidden="true" className="size-3.5 shrink-0" />}

            {node.icon ? <span
      aria-hidden="true"
      className="grid size-4 shrink-0 place-items-center text-[var(--muted)] [&_svg]:size-3.5"
    >
                {node.icon}
              </span> : null}

            <span className="truncate">{node.label}</span>
          </span>

          {hasKids && isOpen ? <ul role="group" className="block">
              {renderNodes(node.children, level + 1, node.id)}
            </ul> : null}
        </li>;
  });
  return <ul
    role="tree"
    aria-label={label}
    className={cx("w-full", className)}
    style={vars({
      "--tv-row-h": size === "sm" ? "1.75rem" : "2.25rem",
      ...style
    })}
    {...props}
  >
      {flat.length === 0 ? <li role="none" className="px-2 py-1.5 text-xs text-[var(--muted)]">
          Nothing to show
        </li> : renderNodes(nodes, 1, null)}
    </ul>;
}
var stdin_default = TreeView;
export {
  TreeView,
  stdin_default as default
};
