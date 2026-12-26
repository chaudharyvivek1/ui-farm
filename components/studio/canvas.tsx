'use client';

import * as React from 'react';

type CanvasProps = {
  /** The previewed component, already rendered with the effective props. */
  children: React.ReactNode;
  viewport: number;
  onViewport: (width: number) => void;
  theme: 'dark' | 'light';
  onTheme: (theme: 'dark' | 'light') => void;
  rtl: boolean;
  onRtl: (rtl: boolean) => void;
  background: 'page' | 'surface' | 'muted';
  onBackground: (background: 'page' | 'surface' | 'muted') => void;
};

const WIDTHS = [360, 768, 1024, 1440];

const BACKGROUNDS: Record<CanvasProps['background'], string> = {
  page: 'var(--background)',
  surface: 'var(--surface)',
  muted: 'var(--surface-muted)',
};

/** A bad JSON edit should show the message in the frame, not a white screen. */
class PreviewBoundary extends React.Component<
  { children: React.ReactNode },
  { error: Error | null }
> {
  state = { error: null as Error | null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidUpdate(prev: { children: React.ReactNode }) {
    if (prev.children !== this.props.children && this.state.error) {
      this.setState({ error: null });
    }
  }

  render() {
    if (this.state.error) {
      return (
        <div className="max-w-md rounded-xl border border-[var(--danger)]/40 bg-[var(--danger)]/10 p-4 text-sm text-[var(--danger)]">
          <p className="font-semibold">The preview could not render.</p>
          <p className="mt-1 font-mono text-xs">{this.state.error.message}</p>
        </div>
      );
    }
    return this.props.children;
  }
}

function Segmented({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: string | number; label: string }[];
  value: string | number;
  onChange: (value: string | number) => void;
}) {
  return (
    <div className="flex items-center gap-1" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={String(option.value)}
          type="button"
          aria-pressed={String(option.value) === String(value)}
          onClick={() => onChange(option.value)}
          className={[
            'rounded-md px-2 py-1 text-[11px] font-medium transition-colors',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
            String(option.value) === String(value)
              ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
              : 'text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]',
          ].join(' ')}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function Canvas({
  children,
  viewport,
  onViewport,
  theme,
  onTheme,
  rtl,
  onRtl,
  background,
  onBackground,
}: CanvasProps) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[var(--border)] px-4 py-2.5">
        <Segmented
          label="Viewport width"
          options={WIDTHS.map((width) => ({ value: width, label: `${width}` }))}
          value={viewport}
          onChange={(value) => onViewport(Number(value))}
        />
        <label className="flex items-center gap-2 text-[11px] text-[var(--muted)]">
          <span className="sr-only">Viewport width in pixels</span>
          <input
            type="range"
            min={320}
            max={1440}
            step={8}
            value={viewport}
            onChange={(event) => onViewport(Number(event.target.value))}
            className="w-28 accent-[var(--primary)]"
          />
          <span className="w-9 font-mono">{viewport}px</span>
        </label>
        <Segmented
          label="Theme"
          options={[
            { value: 'dark', label: 'Dark' },
            { value: 'light', label: 'Light' },
          ]}
          value={theme}
          onChange={(value) => onTheme(value === 'light' ? 'light' : 'dark')}
        />
        <button
          type="button"
          aria-pressed={rtl}
          onClick={() => onRtl(!rtl)}
          className={[
            'rounded-md px-2 py-1 text-[11px] font-medium',
            rtl
              ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
              : 'text-[var(--muted)] hover:bg-[var(--surface-muted)]',
          ].join(' ')}
        >
          RTL
        </button>
        <Segmented
          label="Background"
          options={[
            { value: 'page', label: 'Page' },
            { value: 'surface', label: 'Surface' },
            { value: 'muted', label: 'Muted' },
          ]}
          value={background}
          onChange={(value) => onBackground(value as CanvasProps['background'])}
        />
      </div>

      <div className="min-h-0 flex-1 overflow-auto p-6">
        <div
          data-theme={theme}
          dir={rtl ? 'rtl' : undefined}
          className="mx-auto rounded-xl border border-[var(--border)] p-6 transition-[width] duration-200"
          style={{
            width: `min(100%, ${viewport}px)`,
            background: BACKGROUNDS[background],
            color: 'var(--foreground)',
          }}
        >
          <PreviewBoundary>{children}</PreviewBoundary>
        </div>
      </div>
    </div>
  );
}

export default Canvas;
