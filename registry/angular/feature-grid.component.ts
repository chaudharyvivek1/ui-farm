import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';

export type FeatureBlock = {
  icon?: string;
  title: string;
  description?: string;
  href?: string;
};

type Columns = 2 | 3 | 4;
type Variant = 'default' | 'inline' | 'bordered';
type Gap = 'sm' | 'md' | 'lg';
type Align = 'left' | 'center';

const COLS: Record<Columns, string> = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
};

const GAP: Record<Gap, string> = { sm: '1rem', md: '1.5rem', lg: '2rem' };

@Component({
  selector: 'uif-feature-grid',
  standalone: true,
  imports: [NgTemplateOutlet],
  template: `
    <section [class]="classes()" [style.--fg-gap]="gapValue()">
      @if (heading()) {
        <div [class]="headClass()">
          <h2 class="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
            {{ heading() }}
          </h2>
          @if (subheading()) {
            <p class="text-sm text-[var(--muted)] sm:text-base">{{ subheading() }}</p>
          }
        </div>
      }

      @if (features().length) {
        <ul [class]="listClass()">
          @for (f of features(); track $index) {
            <li class="min-w-0">
              @if (f.href) {
                <a [href]="f.href" [class]="shellClass(f)">
                  <ng-container *ngTemplateOutlet="body; context: { $implicit: f }" />
                </a>
              } @else {
                <div [class]="shellClass(f)">
                  <ng-container *ngTemplateOutlet="body; context: { $implicit: f }" />
                </div>
              }
            </li>
          }
        </ul>
      } @else {
        <p
          class="rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] bg-[var(--surface-muted)] px-4 py-10 text-center text-sm text-[var(--muted)]"
        >
          No features yet — pass a features array to fill this grid.
        </p>
      }

      <ng-template #body let-f>
        @if (f.icon) {
          <span
            aria-hidden="true"
            class="grid size-10 shrink-0 place-items-center rounded-[var(--radius-md)] bg-[var(--primary)]/10 text-[var(--primary)]"
          >
            {{ f.icon }}
          </span>
        }
        <div class="min-w-0 space-y-1">
          <h3 class="text-sm font-semibold text-[var(--foreground)]">{{ f.title }}</h3>
          @if (f.description) {
            <p class="line-clamp-2 text-sm leading-relaxed text-[var(--muted)]">
              {{ f.description }}
            </p>
          }
        </div>
      </ng-template>
    </section>
  `,
})
export class FeatureGridComponent {
  readonly heading = input('');
  readonly subheading = input('');
  readonly features = input<FeatureBlock[]>([]);
  readonly columns = input<Columns>(3);
  readonly variant = input<Variant>('default');
  readonly gap = input<Gap>('md');
  readonly align = input<Align>('left');
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly centered = computed(() => this.align() === 'center');
  readonly gapValue = computed(() => GAP[this.gap()]);
  readonly classes = computed(() => ['w-full', this.extraClass()].filter(Boolean).join(' '));
  readonly headClass = computed(() =>
    ['mb-8 max-w-2xl space-y-2', this.centered() ? 'mx-auto text-center' : '']
      .filter(Boolean)
      .join(' '),
  );
  readonly listClass = computed(() =>
    ['grid grid-cols-1', COLS[this.columns()], 'gap-[var(--fg-gap)]'].join(' '),
  );

  shellClass(f: FeatureBlock): string {
    return [
      'flex min-w-0 gap-3',
      this.variant() === 'inline' ? 'flex-row' : 'flex-col',
      this.centered()
        ? 'items-center text-center'
        : this.variant() === 'inline'
          ? 'items-start'
          : '',
      this.variant() === 'bordered'
        ? 'rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5'
        : '',
      f.href
        ? 'block rounded-[var(--radius-md)] transition-colors hover:border-[var(--primary)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]'
        : '',
    ]
      .filter(Boolean)
      .join(' ');
  }
}
