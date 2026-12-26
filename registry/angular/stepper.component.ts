import { CommonModule } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';

export type StepStatus = 'complete' | 'current' | 'upcoming' | 'error';
export type StepperOrientation = 'horizontal' | 'vertical';
export type StepperSize = 'sm' | 'md' | 'lg';
export type StepperTone = 'primary' | 'accent';

export type Step = {
  id: string;
  label: string;
  description?: string;
  status?: StepStatus;
  /** A disabled step cannot be clicked, even when it is complete. */
  disabled?: boolean;
};

const MARKER_SIZE: Record<StepperSize, string> = {
  sm: 'size-6 text-xs',
  md: 'size-8 text-sm',
  lg: 'size-10 text-base',
};

const TONE: Record<StepperTone, { color: string; foreground: string }> = {
  primary: { color: 'var(--primary)', foreground: 'var(--primary-foreground)' },
  accent: { color: 'var(--accent)', foreground: 'var(--accent-foreground)' },
};

@Component({
  selector: 'uif-stepper',
  standalone: true,
  imports: [CommonModule],
  template: `
    <ol [class]="classes()" [style.--st-tone]="toneColor()" [style.--st-tone-fg]="toneForeground()">
      @if (steps().length === 0) {
        <li class="text-sm text-[var(--muted)]">No steps in this flow yet.</li>
      }

      @for (step of steps(); track step.id; let index = $index; let last = $last) {
        <li
          [attr.aria-current]="statusOf(step, index) === 'current' ? 'step' : null"
          [class]="itemClasses()"
        >
          <div [class]="railClasses()">
            @if (isInteractive(step, index)) {
              <button
                type="button"
                (click)="stepClick.emit(index)"
                [attr.aria-label]="'Step ' + (index + 1) + ' of ' + steps().length + ': ' + step.label"
                class="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              >
                <ng-container
                  *ngTemplateOutlet="marker; context: { $implicit: step, index: index }"
                />
              </button>
            } @else {
              <ng-container
                *ngTemplateOutlet="marker; context: { $implicit: step, index: index }"
              />
            }

            @if (!last) {
              <span aria-hidden="true" [class]="lineClasses(index)"></span>
            }
          </div>

          <div [class]="labelClasses(last)">
            <p [class]="titleClasses(step, index)">{{ step.label }}</p>
            @if (showDescriptions() && step.description) {
              <p class="break-words text-xs leading-relaxed text-[var(--muted)]">
                {{ step.description }}
              </p>
            }
          </div>
        </li>
      }

      <ng-template #marker let-step let-index="index">
        <span [class]="markerClasses(step, index)">
          @if (statusOf(step, index) === 'complete') {
            <svg
              viewBox="0 0 24 24"
              class="size-4"
              fill="none"
              stroke="currentColor"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m5 13 4 4L19 7" />
            </svg>
          } @else if (statusOf(step, index) === 'error') {
            <span aria-hidden="true">!</span>
          } @else {
            {{ index + 1 }}
          }
        </span>
      </ng-template>
    </ol>
  `,
})
export class StepperComponent {
  /** The flow. */
  readonly steps = input<Step[]>([]);
  /** Zero-based index of the active step. */
  readonly current = input(0);
  /** Layout direction. */
  readonly orientation = input<StepperOrientation>('horizontal');
  /** Marker size: 24, 32 or 40 px. */
  readonly size = input<StepperSize>('md');
  /** Colour of the current step. */
  readonly tone = input<StepperTone>('primary');
  /** Renders the description under each label. */
  readonly showDescriptions = input(true);
  /** Completed steps become buttons. */
  readonly clickable = input(false);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  /** Called when a completed step is clicked. */
  readonly stepClick = output<number>();

  readonly vertical = computed(() => this.orientation() === 'vertical');
  readonly toneColor = computed(() => TONE[this.tone()].color);
  readonly toneForeground = computed(() => TONE[this.tone()].foreground);

  readonly classes = computed(() =>
    [
      'flex',
      this.vertical() ? 'flex-col' : 'flex-row items-start gap-2',
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' '),
  );

  readonly itemClasses = computed(() =>
    [
      'flex min-w-0',
      this.vertical() ? 'flex-row gap-3' : 'flex-1 flex-col items-center text-center',
    ].join(' '),
  );

  readonly railClasses = computed(() =>
    [
      'flex',
      this.vertical() ? 'flex-col items-center' : 'w-full flex-row items-center gap-2',
    ].join(' '),
  );

  /** A step falls back to its position when it carries no explicit status. */
  statusOf(step: Step, index: number): StepStatus {
    if (step.status) return step.status;
    if (index < this.current()) return 'complete';
    if (index === this.current()) return 'current';
    return 'upcoming';
  }

  /** Only a completed step can be clicked, and only when the stepper is clickable. */
  isInteractive(step: Step, index: number): boolean {
    return this.clickable() && this.statusOf(step, index) === 'complete' && !step.disabled;
  }

  markerClasses(step: Step, index: number): string {
    const status = this.statusOf(step, index);
    return [
      'grid shrink-0 place-items-center rounded-full border-2 font-semibold transition-colors duration-[var(--motion-base)]',
      MARKER_SIZE[this.size()],
      status === 'complete' && 'border-[var(--st-tone)] bg-[var(--st-tone)] text-[var(--st-tone-fg)]',
      status === 'current' && 'border-[var(--st-tone)] text-[var(--st-tone)]',
      status === 'upcoming' && 'border-[var(--border)] text-[var(--muted)]',
      status === 'error' && 'border-[var(--danger)] text-[var(--danger)]',
      step.disabled ? 'opacity-50' : '',
    ]
      .filter(Boolean)
      .join(' ');
  }

  lineClasses(index: number): string {
    return [
      'rounded-full',
      this.vertical() ? 'w-0.5 flex-1' : 'h-0.5 flex-1',
      index < this.current() ? 'bg-[var(--st-tone)]' : 'bg-[var(--border)]',
    ].join(' ');
  }

  labelClasses(last: boolean): string {
    return [
      'min-w-0 space-y-0.5',
      this.vertical() ? 'pb-6' : 'mt-2',
      !this.vertical() && !last ? 'pe-2' : '',
    ]
      .filter(Boolean)
      .join(' ');
  }

  titleClasses(step: Step, index: number): string {
    return [
      'break-words text-sm font-medium',
      this.statusOf(step, index) === 'upcoming'
        ? 'text-[var(--muted)]'
        : 'text-[var(--foreground)]',
    ].join(' ');
  }
}
