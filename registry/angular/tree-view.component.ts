import { CommonModule, NgTemplateOutlet } from '@angular/common';
import { Component, ElementRef, inject, input, output, signal } from '@angular/core';

export type TreeNode = {
  id: string;
  label: string;
  /** Inline SVG path data (`d`) for a small leading icon. */
  icon?: string;
  children?: TreeNode[];
  disabled?: boolean;
};

type FlatNode = {
  node: TreeNode;
  level: number;
  parentId: string | null;
  hasKids: boolean;
  isOpen: boolean;
};

const INDENT = 16;

/**
 * The hierarchy as a keyboard-driven tree: one tab stop, arrow keys move and
 * open, Enter selects. Mirrors components/ui/tree-view.tsx.
 */
@Component({
  selector: 'uif-tree-view',
  standalone: true,
  imports: [CommonModule, NgTemplateOutlet],
  template: `
    <ul
      role="tree"
      [attr.aria-label]="label()"
      [class]="classes()"
      [style.--tv-row-h]="size() === 'sm' ? '1.75rem' : '2.25rem'"
    >
      @if (flat().length === 0) {
        <li role="none" class="px-2 py-1.5 text-xs text-[var(--muted)]">Nothing to show</li>
      } @else {
        <ng-container
          *ngTemplateOutlet="branch; context: { $implicit: nodes(), level: 1, parentId: null }"
        />
      }
    </ul>

    <ng-template #branch let-list let-level="level" let-parentId="parentId">
      @for (node of list; track node.id) {
        <li
          role="treeitem"
          [attr.data-node-id]="node.id"
          [attr.aria-level]="level"
          [attr.aria-expanded]="hasKids(node) ? isOpen(node.id) : null"
          [attr.aria-selected]="selectedId() === node.id"
          [attr.aria-disabled]="node.disabled || null"
          [attr.tabindex]="tabStopId() === node.id ? 0 : -1"
          (focus)="focusedId.set(node.id)"
          (keydown)="onKeyDown($event, node, level, parentId)"
          class="group relative block focus-visible:outline-none"
        >
          <span
            (click)="activate(node)"
            [class]="rowClasses(node, level)"
            [style.padding-inline-start]="(level - 1) * indent + 6 + 'px'"
          >
            @if (guides()) {
              @for (depth of guideDepths(level); track depth) {
                <span
                  aria-hidden="true"
                  class="pointer-events-none absolute inset-y-0 w-px bg-[var(--border)]"
                  [style.inset-inline-start]="depth * indent + 13 + 'px'"
                ></span>
              }
            }

            @if (hasKids(node)) {
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                [class]="chevronClasses(node)"
              >
                <path d="M9 6l6 6-6 6" />
              </svg>
            } @else {
              <span aria-hidden="true" class="size-3.5 shrink-0"></span>
            }

            @if (node.icon) {
              <span
                aria-hidden="true"
                class="grid size-4 shrink-0 place-items-center text-[var(--muted)] [&_svg]:size-3.5"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path [attr.d]="node.icon" />
                </svg>
              </span>
            }

            <span class="truncate">{{ node.label }}</span>
          </span>

          @if (hasKids(node) && isOpen(node.id)) {
            <ul role="group" class="block">
              <ng-container
                *ngTemplateOutlet="
                  branch;
                  context: { $implicit: node.children, level: level + 1, parentId: node.id }
                "
              />
            </ul>
          }
        </li>
      }
    </ng-template>
  `,
})
export class TreeViewComponent {
  private readonly host = inject(ElementRef<HTMLElement>);
  readonly indent = INDENT;

  readonly nodes = input<TreeNode[]>([]);
  readonly selectedId = input<string | undefined>(undefined);
  readonly expandedIds = input<string[] | undefined>(undefined);
  readonly defaultExpandedIds = input<string[]>([]);
  readonly size = input<'sm' | 'md'>('md');
  readonly guides = input(true);
  readonly label = input('Tree');
  readonly extraClass = input('');

  readonly selected = output<TreeNode>();
  readonly expandedChange = output<string[]>();

  readonly focusedId = signal<string | null>(null);
  private readonly innerOpen = signal<string[]>([]);
  private readonly typed = { text: '', at: 0 };

  constructor() {
    queueMicrotask(() => {
      if (this.expandedIds() === undefined) this.innerOpen.set(this.defaultExpandedIds());
    });
  }

  private openIds(): string[] {
    return this.expandedIds() ?? this.innerOpen();
  }

  private isOpen(id: string): boolean {
    return this.openIds().includes(id);
  }

  private hasKids(node: TreeNode): boolean {
    return Boolean(node.children?.length);
  }

  readonly flat = () => {
    const out: FlatNode[] = [];
    const walk = (list: TreeNode[], level: number, parentId: string | null) => {
      for (const node of list) {
        const hasKids = Boolean(node.children?.length);
        const isOpen = this.openIds().includes(node.id);
        out.push({ node, level, parentId, hasKids, isOpen });
        if (hasKids && isOpen) walk(node.children as TreeNode[], level + 1, node.id);
      }
    };
    walk(this.nodes(), 1, null);
    return out;
  };

  readonly tabStopId = () => {
    const flat = this.flat();
    const focused = this.focusedId();
    return flat.some((entry) => entry.node.id === focused) ? focused : (flat[0]?.node.id ?? null);
  };

  classes(): string {
    return ['w-full', this.extraClass()].filter(Boolean).join(' ');
  }

  guideDepths(level: number): number[] {
    return Array.from({ length: level - 1 }, (_, depth) => depth);
  }

  chevronClasses(node: TreeNode): string {
    return [
      'size-3.5 shrink-0 text-[var(--muted)] transition-transform duration-150 motion-reduce:transition-none',
      this.isOpen(node.id) ? 'rotate-90' : '',
    ]
      .filter(Boolean)
      .join(' ');
  }

  rowClasses(node: TreeNode, _level: number): string {
    return [
      'relative flex h-[var(--tv-row-h)] cursor-pointer select-none items-center gap-1.5 rounded-[var(--radius-sm)] pe-2 text-sm text-[var(--foreground)] transition-colors duration-150',
      'hover:bg-[var(--surface-muted)]',
      'group-focus-visible:ring-2 group-focus-visible:ring-inset group-focus-visible:ring-[var(--ring)]',
      this.selectedId() === node.id ? 'bg-[var(--primary)]/10 font-medium' : '',
      node.disabled ? 'pointer-events-none opacity-40' : '',
    ]
      .filter(Boolean)
      .join(' ');
  }

  private setOpen(next: string[]) {
    if (this.expandedIds() === undefined) this.innerOpen.set(next);
    this.expandedChange.emit(next);
  }

  private toggle(node: TreeNode) {
    const open = this.openIds();
    this.setOpen(
      open.includes(node.id) ? open.filter((id) => id !== node.id) : [...open, node.id],
    );
  }

  private focusNode(id: string | null | undefined) {
    if (!id) return;
    this.focusedId.set(id);
    const element = (this.host.nativeElement as HTMLElement).querySelector<HTMLElement>(
      `[data-node-id="${id}"]`,
    );
    element?.focus();
  }

  activate(node: TreeNode) {
    if (node.disabled) return;
    this.focusedId.set(node.id);
    this.selected.emit(node);
    if (this.hasKids(node)) this.toggle(node);
  }

  onKeyDown(event: KeyboardEvent, node: TreeNode, _level: number, parentId: string | null) {
    const flat = this.flat();
    const index = flat.findIndex((item) => item.node.id === node.id);
    const hasKids = this.hasKids(node);
    const isOpen = this.isOpen(node.id);

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.focusNode(flat[index + 1]?.node.id);
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.focusNode(flat[index - 1]?.node.id);
      return;
    }
    if (event.key === 'Home') {
      event.preventDefault();
      this.focusNode(flat[0]?.node.id);
      return;
    }
    if (event.key === 'End') {
      event.preventDefault();
      this.focusNode(flat[flat.length - 1]?.node.id);
      return;
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      if (node.disabled) return;
      if (hasKids && !isOpen) this.toggle(node);
      else if (hasKids) this.focusNode(node.children?.[0]?.id);
      return;
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      if (hasKids && isOpen) this.toggle(node);
      else this.focusNode(parentId);
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (node.disabled) return;
      this.selected.emit(node);
      if (hasKids) this.toggle(node);
      return;
    }
    if (event.key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) {
      const now = Date.now();
      const text = now - this.typed.at > 700 ? event.key : this.typed.text + event.key;
      this.typed.text = text;
      this.typed.at = now;
      const needle = text.toLowerCase();
      const ordered = [...flat.slice(index + 1), ...flat.slice(0, index + 1)];
      const hit = ordered.find(
        (item) => !item.node.disabled && item.node.label.toLowerCase().startsWith(needle),
      );
      if (hit) this.focusNode(hit.node.id);
    }
  }
}

export default TreeViewComponent;
