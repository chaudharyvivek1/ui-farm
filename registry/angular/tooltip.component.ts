import { Component, computed, input } from '@angular/core';

type TooltipSide = 'top' | 'bottom' | 'left' | 'right';

const POSITIONS: Record<TooltipSide, string> = {
  top: 'bottom-full left-1/2 mb-2 -translate-x-1/2',
  bottom: 'top-full left-1/2 mt-2 -translate-x-1/2',
  left: 'right-full top-1/2 mr-2 -translate-y-1/2',
  right: 'left-full top-1/2 ml-2 -translate-y-1/2',
};

/**
 * CSS-only tooltip: shows on hover and on keyboard focus, no JavaScript state
 * and no portal. Wrap any focusable element:
 *
 *   <uif-tooltip label="Delete project" side="bottom">
 *     <button type="button">…</button>
 *   </uif-tooltip>
 */
@Component({
  selector: 'uif-tooltip',
  standalone: true,
  template: `
    <span [class]="classes()">
      <ng-content />
      <span role="tooltip" [class]="bubbleClasses()">{{ label() }}</span>
    </span>
  `,
})
export class TooltipComponent {
  /** Tooltip text. Keep it short — one line. */
  readonly label = input.required<string>();
  /** Placement relative to the child. */
  readonly side = input<TooltipSide>('top');
  /** Extra classes on the wrapper span (className in React). */
  readonly extraClass = input('');

  readonly classes = computed(() =>
    ['group relative inline-flex', this.extraClass()].filter(Boolean).join(' '),
  );

  readonly bubbleClasses = computed(() =>
    [
      'pointer-events-none absolute z-40 w-max max-w-64 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1.5 text-xs font-medium text-[var(--foreground)] opacity-0 shadow-md transition-opacity duration-150',
      'group-hover:opacity-100 group-focus-within:opacity-100',
      POSITIONS[this.side()],
    ].join(' '),
  );
}
