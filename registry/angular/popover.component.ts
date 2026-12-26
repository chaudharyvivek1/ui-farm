import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  HostListener,
  computed,
  effect,
  input,
  model,
  signal,
  viewChild,
} from '@angular/core';

export type PopoverSide = 'top' | 'bottom' | 'left' | 'right';
export type PopoverAlign = 'start' | 'center' | 'end';

type Radius = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
type Padding = 'none' | 'sm' | 'md' | 'lg' | 'xl';
type Elevation = 'none' | 'sm' | 'md' | 'lg' | 'glow';

const RADIUS: Record<Radius, string> = {
  none: '0px',
  xs: 'var(--radius-xs)',
  sm: 'var(--radius-sm)',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  xl: 'var(--radius-xl)',
  full: '9999px',
};

const PAD: Record<Padding, string> = {
  none: '0',
  sm: '0.75rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
};

const ELEVATION: Record<Elevation, string> = {
  none: 'none',
  sm: 'var(--shadow-sm)',
  md: 'var(--shadow-md)',
  lg: 'var(--shadow-lg)',
  glow: 'var(--shadow-glow)',
};

/** Resolve a radius token, a pixel count or any CSS length. */
const radiusOf = (value: Radius | number = 'lg') =>
  typeof value === 'number' ? `${value}px` : (RADIUS[value] ?? value);

/** Resolve a padding token, a pixel count or any CSS length. */
const padOf = (value: Padding | number = 'sm') =>
  typeof value === 'number' ? `${value}px` : (PAD[value] ?? value);

const elevationOf = (value: Elevation = 'md') => ELEVATION[value] ?? value;

const toPx = (value: number | string) => (typeof value === 'number' ? `${value}px` : value);

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * A panel anchored to a trigger. Project the trigger with `uifPopoverTrigger`
 * and the panel content as plain children:
 *
 *   <uif-popover label="Filters">
 *     <button uifPopoverTrigger>Filters</button>
 *     <p>Panel content</p>
 *   </uif-popover>
 */
@Component({
  selector: 'uif-popover',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span #wrap class="relative inline-flex" [class]="extraClass()">
      <span
        #trigger
        class="inline-flex"
        aria-haspopup="dialog"
        [attr.aria-expanded]="isOpen()"
        [attr.aria-controls]="isOpen() ? panelId : null"
        (click)="toggle()"
      >
        <ng-content select="[uifPopoverTrigger]" />
      </span>

      @if (isOpen()) {
        @if (modal()) {
          <span
            aria-hidden="true"
            class="fixed inset-0 z-40 bg-[var(--overlay)]"
            (click)="closeOnOutside() && close()"
          ></span>
        }

        <div
          #panel
          [attr.id]="panelId"
          role="dialog"
          [attr.aria-modal]="modal() || null"
          [attr.aria-label]="label() || null"
          tabindex="-1"
          [class]="panelClasses()"
          [style.--pop-radius]="radiusValue()"
          [style.--pop-pad]="padValue()"
          [style.--pop-shadow]="shadowValue()"
          [style.--pop-width]="widthValue()"
          [style.top]="placement()['top']"
          [style.bottom]="placement()['bottom']"
          [style.left]="placement()['left']"
          [style.right]="placement()['right']"
          [style.inset-inline-start]="placement()['inset-inline-start']"
          [style.inset-inline-end]="placement()['inset-inline-end']"
          [style.transform]="placement()['transform']"
          [style.margin-top]="placement()['margin-top']"
          [style.margin-bottom]="placement()['margin-bottom']"
          [style.margin-inline-start]="placement()['margin-inline-start']"
          [style.margin-inline-end]="placement()['margin-inline-end']"
        >
          @if (arrow()) {
            <span aria-hidden="true" [class]="arrowClasses()"></span>
          }
          <ng-content />
        </div>
      }
    </span>
  `,
})
export class PopoverComponent {
  /** Preferred placement; flips when there is no room. */
  readonly side = input<PopoverSide>('bottom');
  /** Alignment against the trigger. */
  readonly align = input<PopoverAlign>('center');
  /** Gap in pixels between the trigger and the panel. */
  readonly offset = input(8);
  /** Draws a pointer towards the trigger. */
  readonly arrow = input(false);
  /** Panel width. Defaults to the content width. */
  readonly width = input<number | string | undefined>(undefined);
  /** Closes on an outside pointerdown. */
  readonly closeOnOutside = input(true);
  /** Traps focus and renders a scrim. */
  readonly modal = input(false);
  /** Accessible name for the panel. */
  readonly label = input('');
  /** Corner rounding: a token name or a number of pixels. */
  readonly radius = input<Radius | number>('lg');
  /** Panel padding: a token name or a number of pixels. */
  readonly padding = input<Padding | number>('sm');
  /** Shadow depth. */
  readonly elevation = input<Elevation>('md');
  /** Two-way bindable: [(open)]="filtersOpen". */
  readonly open = model(false);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly panelId = `uif-popover-${Math.random().toString(36).slice(2, 9)}`;

  /** The side the panel is actually drawn on, after any flip. */
  readonly placed = signal<PopoverSide>('bottom');

  private readonly wrap = viewChild.required<ElementRef<HTMLElement>>('wrap');
  private readonly trigger = viewChild.required<ElementRef<HTMLElement>>('trigger');
  private readonly panel = viewChild<ElementRef<HTMLDivElement>>('panel');

  readonly isOpen = computed(() => this.open());

  readonly radiusValue = computed(() => radiusOf(this.radius()));
  readonly padValue = computed(() => padOf(this.padding()));
  readonly shadowValue = computed(() => elevationOf(this.elevation()));
  readonly widthValue = computed(() => {
    const width = this.width();
    return width === undefined ? 'max-content' : toPx(width);
  });

  readonly panelClasses = computed(() =>
    [
      'absolute z-50 flex flex-col rounded-[var(--pop-radius)] border border-[var(--border)]',
      'bg-[var(--surface-raised)] p-[var(--pop-pad)] shadow-[var(--pop-shadow)]',
      'w-[var(--pop-width)] max-w-[min(100vw-2rem,100%)] focus:outline-none',
    ].join(' '),
  );

  readonly arrowClasses = computed(() =>
    [
      'absolute size-2 rotate-45 border-[var(--border)] bg-[var(--surface-raised)]',
      this.placed() === 'bottom'
        ? '-top-1 start-1/2 -translate-x-1/2 border-s border-t rtl:translate-x-1/2'
        : '',
      this.placed() === 'top'
        ? '-bottom-1 start-1/2 -translate-x-1/2 border-e border-b rtl:translate-x-1/2'
        : '',
      this.placed() === 'right' ? '-start-1 top-1/2 -translate-y-1/2 border-s border-b' : '',
      this.placed() === 'left' ? '-end-1 top-1/2 -translate-y-1/2 border-t border-e' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );

  /** Placement written as offsets so the class string stays fixed. */
  readonly placement = computed<Record<string, string>>(() => {
    const placed = this.placed();
    const align = this.align();
    const offset = this.offset();
    const style: Record<string, string> = {};

    if (placed === 'top') style['bottom'] = '100%';
    if (placed === 'bottom') style['top'] = '100%';
    if (placed === 'left') style['right'] = '100%';
    if (placed === 'right') style['left'] = '100%';

    const horizontal = placed === 'top' || placed === 'bottom';
    if (horizontal) {
      if (align === 'start') style['inset-inline-start'] = '0';
      if (align === 'center') {
        style['inset-inline-start'] = '50%';
        style['transform'] = 'translateX(-50%)';
      }
      if (align === 'end') style['inset-inline-end'] = '0';
      if (placed === 'bottom') style['margin-top'] = `${offset}px`;
      if (placed === 'top') style['margin-bottom'] = `${offset}px`;
    } else {
      if (align === 'start') style['top'] = '0';
      if (align === 'center') {
        style['top'] = '50%';
        style['transform'] = 'translateY(-50%)';
      }
      if (align === 'end') style['bottom'] = '0';
      if (placed === 'right') style['margin-inline-start'] = `${offset}px`;
      if (placed === 'left') style['margin-inline-end'] = `${offset}px`;
    }
    return style;
  });

  constructor() {
    /* Keep the preferred side in sync, then flip it once the panel has been
       measured and turns out to be off screen. */
    effect(
      () => {
        this.placed.set(this.side());
      },
      { allowSignalWrites: true },
    );

    effect(
      () => {
        if (!this.isOpen()) return;
        const panel = this.panel()?.nativeElement;
        if (!panel) return;

        /* Read every input the measurement depends on, so the effect re-runs. */
        const side = this.side();
        this.align();
        this.offset();
        this.width();
        const current = this.placed();
        /* Once flipped, leave it: re-measuring the flipped panel would flip it
           back and the two states would fight each other forever. */
        if (current !== side) return;

        const rect = panel.getBoundingClientRect();
        const room = {
          top: rect.top,
          bottom: window.innerHeight - rect.bottom,
          left: rect.left,
          right: window.innerWidth - rect.right,
        };
        const needs = { horizontal: rect.width + this.offset(), vertical: rect.height + this.offset() };

        let next: PopoverSide = side;
        if (side === 'bottom' && room.bottom < 0 && room.top > needs.vertical) next = 'top';
        else if (side === 'top' && room.top < 0 && room.bottom > needs.vertical) next = 'bottom';
        else if (side === 'right' && room.right < 0 && room.left > needs.horizontal) next = 'left';
        else if (side === 'left' && room.left < 0 && room.right > needs.horizontal) next = 'right';

        if (next !== current) this.placed.set(next);
      },
      { allowSignalWrites: true },
    );

    /* Modal panels take focus on open and hand it back on close. */
    effect((onCleanup) => {
      if (!this.isOpen() || !this.modal()) return;
      const panel = this.panel()?.nativeElement;
      if (!panel) return;
      const previous = document.activeElement as HTMLElement | null;
      const first = panel.querySelector<HTMLElement>(FOCUSABLE);
      (first ?? panel).focus();
      onCleanup(() => {
        if (previous && typeof previous.focus === 'function') previous.focus();
      });
    });
  }

  /** Outside pointerdown closes the panel. */
  @HostListener('document:pointerdown', ['$event'])
  onDocumentPointerDown(event: PointerEvent): void {
    if (!this.isOpen() || !this.closeOnOutside()) return;
    if (this.wrap().nativeElement.contains(event.target as Node)) return;
    this.close();
  }

  /** Escape closes and returns focus to the trigger; Tab is trapped when modal. */
  @HostListener('document:keydown', ['$event'])
  onDocumentKeyDown(event: KeyboardEvent): void {
    if (!this.isOpen()) return;

    if (event.key === 'Escape') {
      event.stopPropagation();
      this.close();
      this.focusTrigger();
      return;
    }
    if (!this.modal() || event.key !== 'Tab') return;

    const panel = this.panel()?.nativeElement;
    if (!panel) return;
    const focusable = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
      (element) => element.offsetParent !== null,
    );
    if (focusable.length === 0) {
      event.preventDefault();
      panel.focus();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || active === panel)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  toggle(): void {
    this.open.set(!this.isOpen());
  }

  close(): void {
    this.open.set(false);
  }

  private focusTrigger(): void {
    const target = this.trigger().nativeElement.firstElementChild as HTMLElement | null;
    target?.focus();
  }
}
