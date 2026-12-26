import { Component, computed, input } from '@angular/core';

type Variant = 'card' | 'quote' | 'compact';

@Component({
  selector: 'uif-testimonial',
  standalone: true,
  template: `
    <figure [class]="classes()">
      @if (rating() && variant() !== 'compact') {
        <span
          role="img"
          [attr.aria-label]="'Rated ' + stars() + ' out of 5'"
          class="order-1 inline-flex items-center gap-0.5"
        >
          @for (i of starRange; track i) {
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linejoin="round"
              [class]="starClass(i)"
            >
              <path d="m12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.8 6.2 20.8l1.1-6.4L2.6 9.8l6.5-.9L12 3Z" />
            </svg>
          }
        </span>
      }

      <blockquote [class]="quoteClass()">
        @if (href()) {
          <a
            [href]="href()"
            class="rounded-[var(--radius-sm)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
          >
            {{ quote() }}
          </a>
        } @else {
          {{ quote() }}
        }
      </blockquote>

      <figcaption [class]="captionClass()">
        <span
          aria-hidden="true"
          class="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--primary)]/15 text-sm font-semibold text-[var(--primary)]"
        >
          {{ initials() }}
        </span>
        <span class="min-w-0">
          <span class="block truncate text-sm font-semibold text-[var(--foreground)]">{{ author() }}</span>
          @if (byline()) {
            <span class="block truncate text-xs text-[var(--muted)]">{{ byline() }}</span>
          }
        </span>
        <span class="ms-auto shrink-0"><ng-content select="[testimonial-logo]" /></span>
      </figcaption>
    </figure>
  `,
})
export class TestimonialComponent {
  readonly quote = input.required<string>();
  readonly author = input.required<string>();
  readonly role = input('');
  readonly company = input('');
  readonly rating = input(0);
  readonly href = input('');
  readonly variant = input<Variant>('card');
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly starRange = [0, 1, 2, 3, 4];
  readonly stars = computed(() => Math.max(0, Math.min(5, Math.round(this.rating()))));
  readonly byline = computed(() => [this.role(), this.company()].filter(Boolean).join(', '));
  readonly initials = computed(() =>
    this.author()
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join(''),
  );

  readonly classes = computed(() =>
    [
      this.variant() === 'card'
        ? 'relative flex min-w-0 flex-col gap-4 rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-sm)]'
        : this.variant() === 'quote'
          ? 'mx-auto flex max-w-2xl flex-col items-center gap-4 text-center'
          : 'flex min-w-0 items-center gap-3',
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' '),
  );

  readonly quoteClass = computed(() =>
    this.variant() === 'quote'
      ? 'order-2 text-xl font-medium leading-snug text-balance text-[var(--foreground)] sm:text-2xl'
      : this.variant() === 'compact'
        ? 'order-2 line-clamp-1 min-w-0 flex-1 text-sm leading-snug text-[var(--foreground)]'
        : 'order-2 text-sm leading-relaxed text-[var(--foreground)] sm:text-base',
  );

  readonly captionClass = computed(() =>
    this.variant() === 'compact'
      ? 'order-1 flex shrink-0 items-center gap-3'
      : this.variant() === 'quote'
        ? 'order-3 flex flex-wrap items-center justify-center gap-3'
        : 'order-3 mt-auto flex items-center gap-3',
  );

  starClass(i: number): string {
    return i < this.stars()
      ? 'size-4 fill-[var(--warning)] text-[var(--warning)]'
      : 'size-4 fill-none text-[var(--border-strong)]';
  }
}
