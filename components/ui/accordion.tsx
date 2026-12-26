'use client';

import * as React from 'react';

import { cx, vars, radiusOf, type Radius, type Size } from '@/lib/ui/props';

export type AccordionVariant = 'bordered' | 'ghost';

type AccordionContextValue = {
  openItems: string[];
  toggle: (value: string) => void;
  variant: AccordionVariant;
  chevron?: React.ReactNode;
};

const AccordionContext = React.createContext<AccordionContextValue | null>(null);

/* Trigger and panel padding move together, so a size change keeps the
   accordion's rhythm. */
const sizes: Record<Size, { padX: string; padY: string; text: string }> = {
  sm: { padX: '1rem', padY: '0.75rem', text: '0.875rem' },
  md: { padX: '1.5rem', padY: '1.25rem', text: '1rem' },
  lg: { padX: '2rem', padY: '1.5rem', text: '1.125rem' },
};

const shell: Record<AccordionVariant, string> = {
  bordered:
    'divide-y divide-[var(--border)] overflow-hidden rounded-[var(--acc-radius)] border border-[var(--border)] bg-[var(--surface)]',
  ghost: 'divide-y divide-[var(--border)]',
};

export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  /** "single" closes the open panel when another opens. */
  type?: 'single' | 'multiple';
  /** Values open on first render (uncontrolled). */
  defaultValue?: string | string[];
  /** Controlled open values. */
  value?: string | string[];
  onValueChange?: (value: string[]) => void;
  /** `bordered` draws the card shell; `ghost` is a bare stack of rules. */
  variant?: AccordionVariant;
  /** Trigger and panel padding and text size. */
  size?: Size;
  /** Corner rounding for the bordered variant. */
  radius?: Radius | number;
  /** Replaces the default chevron in every trigger. */
  chevron?: React.ReactNode;
}

export function Accordion({
  type = 'single',
  defaultValue,
  value,
  onValueChange,
  variant = 'bordered',
  size = 'md',
  radius = 'lg',
  chevron,
  className = '',
  style,
  children,
  ...props
}: AccordionProps) {
  const toArray = (input?: string | string[]) =>
    input === undefined ? [] : Array.isArray(input) ? input : [input];

  const [internal, setInternal] = React.useState<string[]>(toArray(defaultValue));
  const isControlled = value !== undefined;
  const openItems = isControlled ? toArray(value) : internal;

  function toggle(itemValue: string) {
    const isOpen = openItems.includes(itemValue);
    let next: string[];

    if (isOpen) {
      next = openItems.filter((entry) => entry !== itemValue);
    } else {
      next = type === 'single' ? [itemValue] : [...openItems, itemValue];
    }

    if (!isControlled) setInternal(next);
    onValueChange?.(next);
  }

  return (
    <AccordionContext.Provider value={{ openItems, toggle, variant, chevron }}>
      <div
        className={cx(shell[variant], className)}
        style={vars({
          '--acc-radius': radiusOf(radius),
          '--acc-pad-x': sizes[size].padX,
          '--acc-pad-y': sizes[size].padY,
          '--acc-text': sizes[size].text,
          ...(style as Record<string, string>),
        })}
        {...props}
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

export interface AccordionItemProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Unique id for the panel. Falls back to the title. */
  value?: string;
  title: React.ReactNode;
  /** Small muted line under the title in the trigger. */
  subtitle?: string;
  disabled?: boolean;
  /** Replaces the chevron for this item only. */
  chevron?: React.ReactNode;
}

export function AccordionItem({
  value,
  title,
  subtitle,
  disabled = false,
  chevron,
  className = '',
  children,
  ...props
}: AccordionItemProps) {
  const context = React.useContext(AccordionContext);
  const panelId = React.useId();
  const itemValue = value ?? panelId;
  const isOpen = context?.openItems.includes(itemValue) ?? false;
  const glyph = chevron ?? context?.chevron;
  const ghost = context?.variant === 'ghost';

  return (
    <div className={className} {...props}>
      <button
        type="button"
        disabled={disabled}
        aria-expanded={isOpen}
        aria-controls={`panel-${panelId}`}
        onClick={() => context?.toggle(itemValue)}
        className={cx(
          'flex w-full items-center justify-between gap-4 px-[var(--acc-pad-x)] py-[var(--acc-pad-y)] text-left transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--ring)] disabled:cursor-not-allowed disabled:opacity-50',
          ghost ? 'rounded-[var(--acc-radius)]' : '',
        )}
      >
        <span className="space-y-1">
          <span className="block text-[length:var(--acc-text)] font-semibold text-[var(--foreground)]">
            {title}
          </span>
          {subtitle ? (
            <span className="block text-sm text-[var(--muted)]">{subtitle}</span>
          ) : null}
        </span>

        <span
          aria-hidden="true"
          className={cx(
            'flex shrink-0 items-center text-[var(--muted)] transition-transform duration-200 motion-reduce:transition-none',
            isOpen ? 'rotate-180' : '',
          )}
        >
          {glyph ?? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-5"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          )}
        </span>
      </button>

      <div
        id={`panel-${panelId}`}
        role="region"
        hidden={!isOpen}
        className={cx(
          'px-[var(--acc-pad-x)] py-[var(--acc-pad-y)] text-sm leading-relaxed text-[var(--muted)]',
          ghost
            ? 'bg-transparent'
            : 'border-t border-[var(--border)]/60 bg-[var(--surface-muted)]/30',
        )}
      >
        {children}
      </div>
    </div>
  );
}

export default Accordion;
