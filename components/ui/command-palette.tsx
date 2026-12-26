'use client';

import * as React from 'react';

import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { cx } from '@/lib/ui/props';

export type Command = {
  id: string;
  label: string;
  /** Rows are grouped under this heading. */
  group?: string;
  /** An inline `<svg>`. Rendered aria-hidden. */
  icon?: React.ReactNode;
  /** Short muted text on the right of the row. */
  hint?: string;
  /** Key caps shown on the right of the row, e.g. `['Ctrl', 'K']`. */
  shortcut?: string[];
  /** Extra words the filter matches on. */
  keywords?: string[];
  disabled?: boolean;
  /** Run when the command is chosen, if `onSelect` is not given. */
  run?: () => void;
};

export interface CommandPaletteProps {
  /** Controlled open state. */
  open: boolean;
  /** Called on open and close. */
  onOpenChange: (open: boolean) => void;
  /** The command list. */
  commands?: Command[];
  /** Runs the chosen command. Falls back to the command's own `run`. */
  onSelect?: (command: Command) => void;
  placeholder?: string;
  emptyText?: string;
  /** Binds Cmd/Ctrl-K to open and close the palette. */
  shortcut?: boolean;
  /** Command ids to show under "Recent" while the query is empty. */
  recent?: string[];
  /** Rows before the list scrolls. */
  maxResults?: number;
  /** Accessible name for the dialog. */
  label?: string;
  className?: string;
}

const norm = (value: string) => value.toLowerCase().trim();

export function CommandPalette({
  open,
  onOpenChange,
  commands = [],
  onSelect,
  placeholder = 'Type a command or search...',
  emptyText = 'No results found.',
  shortcut = true,
  recent,
  maxResults = 12,
  label = 'Command palette',
  className = '',
}: CommandPaletteProps) {
  const [query, setQuery] = React.useState('');
  const [active, setActive] = React.useState(0);
  const listRef = React.useRef<HTMLDivElement>(null);
  const baseId = React.useId();

  /* Fresh search every time the palette opens. */
  React.useEffect(() => {
    if (!open) return;
    setQuery('');
    setActive(0);
  }, [open]);

  /* Cmd/Ctrl-K, skipped while the user is typing in a form field. */
  React.useEffect(() => {
    if (!shortcut) return;
    function onKeyDown(event: KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return;
      const target = event.target as HTMLElement | null;
      const typing =
        !!target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable) &&
        !!target.closest('form');
      if (typing) return;
      event.preventDefault();
      onOpenChange(!open);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, shortcut, onOpenChange]);

  const results = React.useMemo(() => {
    const q = norm(query);
    const hit = (command: Command) =>
      !q ||
      norm(command.label).includes(q) ||
      (command.keywords ?? []).some((keyword) => norm(keyword).includes(q));
    return commands.filter(hit).slice(0, Math.max(1, maxResults));
  }, [commands, query, maxResults]);

  const groups = React.useMemo(() => {
    const map = new Map<string, Command[]>();
    const recentCommands = query
      ? []
      : (recent ?? [])
          .map((id) => commands.find((command) => command.id === id))
          .filter((command): command is Command => Boolean(command));
    const pinned = new Set(recentCommands.map((command) => command.id));
    if (recentCommands.length > 0) map.set('Recent', recentCommands);
    for (const command of results) {
      if (pinned.has(command.id)) continue;
      const group = command.group ?? 'Commands';
      map.set(group, [...(map.get(group) ?? []), command]);
    }
    return [...map.entries()];
  }, [results, commands, recent, query]);

  /** Display order, which is what the arrow keys walk. */
  const rows = React.useMemo(() => groups.flatMap(([, list]) => list), [groups]);

  React.useEffect(() => {
    if (!open) return;
    const option = listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    option?.scrollIntoView({ block: 'nearest' });
  }, [active, open]);

  const run = (command?: Command) => {
    if (!command || command.disabled) return;
    if (onSelect) onSelect(command);
    else command.run?.();
    onOpenChange(false);
  };

  const move = (delta: number) => {
    setActive((current) => {
      const total = rows.length;
      if (total === 0) return 0;
      let next = current;
      for (let step = 0; step < total; step += 1) {
        next = (next + delta + total) % total;
        if (!rows[next]?.disabled) return next;
      }
      return current;
    });
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      move(1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      move(-1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActive(rows.findIndex((row) => !row.disabled) === -1 ? 0 : rows.findIndex((row) => !row.disabled));
    } else if (event.key === 'End') {
      event.preventDefault();
      const last = [...rows].reverse().findIndex((row) => !row.disabled);
      setActive(last === -1 ? Math.max(0, rows.length - 1) : rows.length - 1 - last);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      run(rows[active]);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={cx('max-w-xl overflow-hidden p-0', className)}>
        <DialogTitle className="sr-only">{label}</DialogTitle>

        <div className="flex items-center gap-2 border-b border-[var(--border)] ps-4 pe-10">
          <svg
            viewBox="0 0 24 24"
            className="size-4 shrink-0 text-[var(--muted)]"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            autoFocus
            role="combobox"
            aria-expanded="true"
            aria-autocomplete="list"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            placeholder={placeholder}
            aria-label="Search commands"
            aria-controls={`${baseId}-list`}
            aria-activedescendant={rows[active] ? `${baseId}-${rows[active].id}` : undefined}
            className="h-12 w-full bg-transparent text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--muted)] focus-visible:outline-none"
          />
          <kbd className="hidden shrink-0 rounded border border-[var(--border)] px-1.5 py-0.5 text-[10px] text-[var(--muted)] sm:block">
            ESC
          </kbd>
        </div>

        <div
          ref={listRef}
          id={`${baseId}-list`}
          role="listbox"
          aria-label="Commands"
          className="max-h-80 overflow-y-auto overscroll-contain p-2"
        >
          {rows.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-[var(--muted)]">{emptyText}</p>
          ) : null}

          {groups.map(([group, list]) => (
            <div key={group} role="group" aria-label={group} className="mb-2 last:mb-0">
              <p className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                {group}
              </p>
              {list.map((command) => {
                const index = rows.indexOf(command);
                const selected = index === active;
                return (
                  <button
                    key={command.id}
                    id={`${baseId}-${command.id}`}
                    type="button"
                    role="option"
                    tabIndex={-1}
                    aria-selected={selected}
                    aria-disabled={command.disabled || undefined}
                    data-index={index}
                    onMouseEnter={() => setActive(index)}
                    onClick={() => run(command)}
                    className={cx(
                      'flex w-full items-center gap-3 rounded-[var(--radius-sm)] px-2 py-2 text-start text-sm',
                      'focus-visible:outline-none',
                      selected
                        ? 'bg-[var(--surface-muted)] text-[var(--foreground)]'
                        : 'text-[var(--foreground)] hover:bg-[var(--surface-muted)]/60',
                      command.disabled && 'cursor-not-allowed opacity-40',
                    )}
                  >
                    {command.icon ? (
                      <span
                        aria-hidden="true"
                        className="grid size-5 shrink-0 place-items-center text-[var(--muted)] [&_svg]:size-4"
                      >
                        {command.icon}
                      </span>
                    ) : null}
                    <span className="min-w-0 flex-1 truncate">{command.label}</span>
                    {command.hint ? (
                      <span className="hidden shrink-0 text-xs text-[var(--muted)] sm:inline">
                        {command.hint}
                      </span>
                    ) : null}
                    {command.shortcut && command.shortcut.length > 0 ? (
                      <span className="hidden shrink-0 items-center gap-1 sm:flex">
                        {command.shortcut.map((key) => (
                          <kbd
                            key={key}
                            className="rounded border border-[var(--border)] px-1.5 py-0.5 text-[10px] text-[var(--muted)]"
                          >
                            {key}
                          </kbd>
                        ))}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[var(--border)] px-4 py-2 text-[11px] text-[var(--muted)]">
          <span>Up/Down to move</span>
          <span>Enter to run</span>
          <span className="ms-auto hidden sm:inline">Esc to close</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default CommandPalette;
