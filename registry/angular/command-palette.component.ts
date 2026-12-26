import { Component, HostListener, computed, input, model, output, signal } from '@angular/core';

export interface Command {
  id: string;
  label: string;
  group?: string;
  hint?: string;
  /** Key caps shown on the right of the row, e.g. ['Ctrl', 'K']. */
  shortcut?: string[];
  /** Extra words the filter matches on. */
  keywords?: string[];
  disabled?: boolean;
}

@Component({
  selector: 'uif-command-palette',
  standalone: true,
  template: `
    @if (open()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          class="absolute inset-0 bg-[var(--overlay)] backdrop-blur-sm"
          aria-hidden="true"
          (click)="close()"
        ></div>

        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          [class]="panelClasses()"
        >
          <div class="flex items-center gap-2 border-b border-[var(--border)] px-4">
            <input
              #search
              [value]="query()"
              (input)="onInput($event)"
              (keydown)="onKeyDown($event)"
              [attr.placeholder]="placeholder()"
              aria-label="Search commands"
              class="h-12 w-full bg-transparent text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--muted)]"
            />
            <kbd class="shrink-0 rounded border border-[var(--border)] px-1.5 py-0.5 text-[10px] text-[var(--muted)]">
              ESC
            </kbd>
          </div>

          <div role="listbox" aria-label="Commands" class="max-h-80 overflow-y-auto overscroll-contain p-2">
            @if (rows().length === 0) {
              <p class="px-3 py-8 text-center text-sm text-[var(--muted)]">{{ emptyText() }}</p>
            }

            @for (group of groups(); track group.name) {
              <div role="group" [attr.aria-label]="group.name" class="mb-2 last:mb-0">
                <p class="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                  {{ group.name }}
                </p>
                @for (command of group.commands; track command.id) {
                  <button
                    type="button"
                    role="option"
                    [attr.aria-selected]="rows()[active()]?.id === command.id"
                    [attr.aria-disabled]="command.disabled || null"
                    (mouseenter)="active.set(rows().indexOf(command))"
                    (click)="run(command)"
                    [class]="rowClasses(command)"
                  >
                    <span class="min-w-0 flex-1 truncate">{{ command.label }}</span>
                    @if (command.hint) {
                      <span class="hidden shrink-0 text-xs text-[var(--muted)] sm:inline">
                        {{ command.hint }}
                      </span>
                    }
                    @if (command.shortcut?.length) {
                      <span class="hidden shrink-0 items-center gap-1 sm:flex">
                        @for (key of command.shortcut; track key) {
                          <kbd class="rounded border border-[var(--border)] px-1.5 py-0.5 text-[10px] text-[var(--muted)]">
                            {{ key }}
                          </kbd>
                        }
                      </span>
                    }
                  </button>
                }
              </div>
            }
          </div>

          <div
            class="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[var(--border)] px-4 py-2 text-[11px] text-[var(--muted)]"
          >
            <span>Up/Down to move</span>
            <span>Enter to run</span>
          </div>
        </div>
      </div>
    }
  `,
})
export class CommandPaletteComponent {
  /** Two-way bindable: [(open)]="paletteOpen". */
  readonly open = model(false);
  readonly commands = input<Command[]>([]);
  readonly placeholder = input('Type a command or search...');
  readonly emptyText = input('No results found.');
  /** Command ids to show under "Recent" while the query is empty. */
  readonly recent = input<string[]>([]);
  readonly maxResults = input(12);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly selected = output<Command>();

  readonly query = signal('');
  readonly active = signal(0);

  private readonly results = computed(() => {
    const q = this.query().toLowerCase().trim();
    const hit = (command: Command) =>
      !q ||
      command.label.toLowerCase().includes(q) ||
      (command.keywords ?? []).some((keyword) => keyword.toLowerCase().includes(q));
    return this.commands().filter(hit).slice(0, Math.max(1, this.maxResults()));
  });

  readonly groups = computed(() => {
    const map = new Map<string, Command[]>();
    const pinned = this.query()
      ? []
      : this.recent()
          .map((id) => this.commands().find((command) => command.id === id))
          .filter((command): command is Command => Boolean(command));
    const pinnedIds = new Set(pinned.map((command) => command.id));
    if (pinned.length > 0) map.set('Recent', pinned);
    for (const command of this.results()) {
      if (pinnedIds.has(command.id)) continue;
      const name = command.group ?? 'Commands';
      map.set(name, [...(map.get(name) ?? []), command]);
    }
    return [...map.entries()].map(([name, commands]) => ({ name, commands }));
  });

  /** Display order, which is what the arrow keys walk. */
  readonly rows = computed(() => this.groups().flatMap((group) => group.commands));

  readonly panelClasses = computed(() =>
    [
      'relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-lg',
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' '),
  );

  rowClasses(command: Command): string {
    const selected = this.rows()[this.active()]?.id === command.id;
    return [
      'flex w-full items-center gap-3 rounded-[var(--radius-sm)] px-2 py-2 text-start text-sm',
      'focus-visible:outline-none',
      selected
        ? 'bg-[var(--surface-muted)] text-[var(--foreground)]'
        : 'text-[var(--foreground)] hover:bg-[var(--surface-muted)]/60',
      command.disabled ? 'cursor-not-allowed opacity-40' : '',
    ]
      .filter(Boolean)
      .join(' ');
  }

  onInput(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
    this.active.set(0);
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.move(1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.move(-1);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      this.run(this.rows()[this.active()]);
    }
  }

  run(command?: Command): void {
    if (!command || command.disabled) return;
    this.selected.emit(command);
    this.close();
  }

  close(): void {
    this.open.set(false);
    this.query.set('');
    this.active.set(0);
  }

  private move(delta: number): void {
    const total = this.rows().length;
    if (total === 0) return;
    let next = this.active();
    for (let step = 0; step < total; step += 1) {
      next = (next + delta + total) % total;
      if (!this.rows()[next]?.disabled) break;
    }
    this.active.set(next);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.close();
  }
}
