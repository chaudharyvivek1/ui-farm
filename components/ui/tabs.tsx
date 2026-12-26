'use client';

import * as React from 'react';

import { cx, vars, radiusOf, type Radius, type Size } from '@/lib/ui/props';

export type TabsVariant = 'underline' | 'pill' | 'enclosed';

type TabsContextValue = {
  value: string;
  setValue: (value: string) => void;
  baseId: string;
  variant: TabsVariant;
  size: Size;
  scrollable: boolean;
};

const TabsContext = React.createContext<TabsContextValue | null>(null);

const listShell: Record<TabsVariant, string> = {
  pill: 'rounded-full border border-[var(--border)] bg-[var(--surface)] p-1',
  underline: 'border-b border-[var(--border)]',
  enclosed: 'rounded-[var(--tabs-radius)] border border-[var(--border)] bg-[var(--surface-muted)]/40 p-1',
};

/* Underline tabs carry their own padding so the rule sits under the text. */
const triggerPadding: Record<TabsVariant, Record<Size, string>> = {
  pill: {
    sm: 'px-3 py-1 text-xs',
    md: 'px-4 py-1.5 text-sm',
    lg: 'px-5 py-2 text-base',
  },
  underline: {
    sm: 'px-1 py-1.5 text-xs',
    md: 'px-1 py-2 text-sm',
    lg: 'px-2 py-2.5 text-base',
  },
  enclosed: {
    sm: 'px-3 py-1 text-xs',
    md: 'px-4 py-1.5 text-sm',
    lg: 'px-5 py-2 text-base',
  },
};

export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue: string;
  value?: string;
  onValueChange?: (value: string) => void;
  /** Tab shape. */
  variant?: TabsVariant;
  /** Tab height and text size. */
  size?: Size;
  /** Scrolls the tab list sideways instead of wrapping. */
  scrollable?: boolean;
  /** Corner rounding of the list and the enclosed tabs. */
  radius?: Radius | number;
}

export function Tabs({
  defaultValue,
  value,
  onValueChange,
  variant = 'pill',
  size = 'md',
  scrollable = false,
  radius = 'full',
  className = '',
  style,
  children,
  ...props
}: TabsProps) {
  const [internal, setInternal] = React.useState(defaultValue);
  const baseId = React.useId();
  const isControlled = value !== undefined;
  const active = isControlled ? value : internal;

  function setValue(next: string) {
    if (!isControlled) setInternal(next);
    onValueChange?.(next);
  }

  const resolvedRadius = radiusOf(radius);

  return (
    <TabsContext.Provider
      value={{ value: active, setValue, baseId, variant, size, scrollable }}
    >
      <div
        className={className}
        style={vars({
          '--tabs-radius': resolvedRadius,
          ...(style as Record<string, string>),
        })}
        {...props}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
}

export function TabsList({
  className = '',
  onKeyDown,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const listRef = React.useRef<HTMLDivElement>(null);
  const context = React.useContext(TabsContext);
  const variant = context?.variant ?? 'pill';
  const scrollable = context?.scrollable ?? false;

  // Triggers use a roving tabindex, so arrow keys are the only way to reach
  // the inactive tabs. Without this they were unreachable by keyboard.
  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;

    const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
    if (!keys.includes(event.key)) return;

    const tabs = Array.from(
      listRef.current?.querySelectorAll<HTMLElement>('[role="tab"]:not([disabled])') ?? [],
    );
    if (tabs.length === 0) return;

    const index = tabs.indexOf(document.activeElement as HTMLElement);
    const from = index < 0 ? 0 : index;
    let next = from;

    if (event.key === 'ArrowRight') next = (from + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (from - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;

    event.preventDefault();
    tabs[next].focus();
    tabs[next].click();
  }

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-orientation="horizontal"
      onKeyDown={handleKeyDown}
      className={cx(
        'inline-flex items-center gap-1',
        listShell[variant],
        scrollable
          ? 'max-w-full flex-nowrap overflow-x-auto overflow-y-hidden whitespace-nowrap'
          : 'flex-wrap',
        className,
      )}
      {...props}
    />
  );
}

export interface TabsTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

export function TabsTrigger({
  value,
  className = '',
  children,
  ...props
}: TabsTriggerProps) {
  const context = React.useContext(TabsContext);
  const isActive = context?.value === value;
  const variant = context?.variant ?? 'pill';
  const size = context?.size ?? 'md';

  const shape: Record<TabsVariant, string> = {
    pill: cx(
      'rounded-full transition-all',
      isActive
        ? 'bg-[var(--primary)] text-[var(--primary-foreground)] shadow-sm'
        : 'text-[var(--muted)] hover:text-[var(--foreground)]',
    ),
    underline: cx(
      '-mb-px border-b-2 transition-colors',
      isActive
        ? 'border-[var(--primary)] text-[var(--foreground)]'
        : 'border-transparent text-[var(--muted)] hover:text-[var(--foreground)]',
    ),
    enclosed: cx(
      'rounded-[var(--tabs-radius)] border transition-colors',
      isActive
        ? 'border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] shadow-sm'
        : 'border-transparent text-[var(--muted)] hover:text-[var(--foreground)]',
    ),
  };

  return (
    <button
      type="button"
      role="tab"
      id={`tab-${context?.baseId}-${value}`}
      aria-selected={isActive}
      aria-controls={`panel-${context?.baseId}-${value}`}
      tabIndex={isActive ? 0 : -1}
      onClick={() => context?.setValue(value)}
      className={cx(
        'shrink-0 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
        triggerPadding[variant][size],
        shape[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

export function TabsContent({
  value,
  className = '',
  children,
  ...props
}: TabsContentProps) {
  const context = React.useContext(TabsContext);
  if (context?.value !== value) return null;

  return (
    <div
      role="tabpanel"
      id={`panel-${context?.baseId}-${value}`}
      aria-labelledby={`tab-${context?.baseId}-${value}`}
      tabIndex={0}
      className={cx('focus-visible:outline-none', className)}
      {...props}
    >
      {children}
    </div>
  );
}

export default Tabs;
