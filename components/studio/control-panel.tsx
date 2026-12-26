'use client';

import * as React from 'react';

import { controlGroups, type Control } from '@/lib/studio/schema';

export type ControlPanelProps = {
  controls: Control[];
  /** The effective props: sample, then preset, then what the user changed. */
  values: Record<string, unknown>;
  onChange: (prop: string, value: unknown) => void;
  onReset: () => void;
  presets: string[];
  activePreset: string | null;
  onPreset: (name: string | null) => void;
};

const labelClass = 'text-xs font-medium text-[var(--foreground)]';
const hintClass = 'mt-1 text-[11px] leading-snug text-[var(--muted)]';

function JsonControl({
  control,
  value,
  onChange,
}: {
  control: Control;
  value: unknown;
  onChange: (value: unknown) => void;
}) {
  const [text, setText] = React.useState(() => JSON.stringify(value ?? null, null, 2));
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const next = JSON.stringify(value ?? null, null, 2);
    setText((current) => {
      try {
        return JSON.stringify(JSON.parse(current), null, 2) === next ? current : next;
      } catch {
        return next;
      }
    });
  }, [value]);

  function commit(next: string) {
    setText(next);
    try {
      const parsed = JSON.parse(next);
      setError(null);
      onChange(parsed);
    } catch (err) {
      setError(`Not valid JSON — ${(err as Error).message}`);
    }
  }

  return (
    <div>
      <label className={labelClass} htmlFor={`control-${control.prop}`}>
        {control.label}
      </label>
      <textarea
        id={`control-${control.prop}`}
        value={text}
        spellCheck={false}
        onChange={(event) => setText(event.target.value)}
        onBlur={(event) => commit(event.target.value)}
        rows={Math.min(12, Math.max(4, text.split('\n').length))}
        className="mt-1.5 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--background)] p-2 font-mono text-[11px] leading-relaxed text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]/40"
      />
      {error ? (
        <p className="mt-1 text-[11px] text-[var(--danger)]" role="alert">
          {error}
        </p>
      ) : control.hint ? (
        <p className={hintClass}>{control.hint}</p>
      ) : null}
    </div>
  );
}

function ControlRow({
  control,
  value,
  onChange,
}: {
  control: Control;
  value: unknown;
  onChange: (value: unknown) => void;
}) {
  const id = `control-${control.prop}`;

  switch (control.kind) {
    case 'switch':
      return (
        <div className="flex items-center justify-between gap-3">
          <label className={labelClass} htmlFor={id}>
            {control.label}
          </label>
          <button
            id={id}
            type="button"
            role="switch"
            aria-checked={Boolean(value)}
            onClick={() => onChange(!value)}
            className={[
              'relative h-5 w-9 shrink-0 rounded-full transition-colors',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
              value ? 'bg-[var(--primary)]' : 'bg-[var(--surface-muted)] border border-[var(--border-strong)]',
            ].join(' ')}
          >
            <span
              aria-hidden="true"
              className={[
                'absolute top-0.5 size-4 rounded-full bg-[var(--primary-foreground)] shadow transition-transform',
                value ? 'translate-x-4' : 'translate-x-0.5',
              ].join(' ')}
            />
          </button>
        </div>
      );

    case 'segmented':
      return (
        <div>
          <span className={labelClass}>{control.label}</span>
          <div
            role="group"
            aria-label={control.label}
            className="mt-1.5 flex rounded-lg border border-[var(--border)] bg-[var(--background)] p-0.5"
          >
            {(control.options ?? []).map((option) => {
              const active = String(option) === String(value);
              return (
                <button
                  key={String(option)}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChange(option)}
                  className={[
                    'flex-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
                    active
                      ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
                      : 'text-[var(--muted)] hover:text-[var(--foreground)]',
                  ].join(' ')}
                >
                  {String(option)}
                </button>
              );
            })}
          </div>
          {control.hint ? <p className={hintClass}>{control.hint}</p> : null}
        </div>
      );

    case 'select':
      return (
        <div>
          <label className={labelClass} htmlFor={id}>
            {control.label}
          </label>
          <select
            id={id}
            value={value === undefined ? '' : String(value)}
            onChange={(event) => {
              const raw = event.target.value;
              const match = (control.options ?? []).find((option) => String(option) === raw);
              onChange(match ?? raw);
            }}
            className="mt-1.5 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--background)] px-2.5 py-1.5 text-xs text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]/40"
          >
            {(control.options ?? []).map((option) => (
              <option key={String(option)} value={String(option)}>
                {String(option)}
              </option>
            ))}
          </select>
          {control.hint ? <p className={hintClass}>{control.hint}</p> : null}
        </div>
      );

    case 'color':
      return (
        <div>
          <span className={labelClass}>{control.label}</span>
          <div role="group" aria-label={control.label} className="mt-1.5 flex flex-wrap gap-1.5">
            {(control.options ?? []).map((option) => {
              const active = String(option) === String(value);
              return (
                <button
                  key={String(option)}
                  type="button"
                  aria-pressed={active}
                  title={String(option)}
                  onClick={() => onChange(option)}
                  className={[
                    'flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px]',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
                    active
                      ? 'border-[var(--primary)] text-[var(--foreground)]'
                      : 'border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]',
                  ].join(' ')}
                >
                  <span
                    aria-hidden="true"
                    className="size-3 rounded-full border border-[var(--border-strong)]"
                    style={{ background: `var(--${String(option)})` }}
                  />
                  {String(option)}
                </button>
              );
            })}
          </div>
        </div>
      );

    case 'number':
      return (
        <div>
          <label className={labelClass} htmlFor={id}>
            {control.label}
          </label>
          <input
            id={id}
            type="number"
            value={typeof value === 'number' ? value : ''}
            min={control.min}
            max={control.max}
            step={control.step ?? 1}
            onChange={(event) => {
              const next = event.target.value === '' ? undefined : Number(event.target.value);
              onChange(next);
            }}
            className="mt-1.5 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--background)] px-2.5 py-1.5 text-xs text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]/40"
          />
          {control.hint ? <p className={hintClass}>{control.hint}</p> : null}
        </div>
      );

    case 'range':
      return (
        <div>
          <div className="flex items-center justify-between">
            <label className={labelClass} htmlFor={id}>
              {control.label}
            </label>
            <span className="font-mono text-[11px] text-[var(--muted)]">
              {typeof value === 'number' ? value : ''}
            </span>
          </div>
          <input
            id={id}
            type="range"
            min={control.min ?? 0}
            max={control.max ?? 100}
            step={control.step ?? 1}
            value={typeof value === 'number' ? value : control.min ?? 0}
            onChange={(event) => onChange(Number(event.target.value))}
            className="mt-1.5 w-full accent-[var(--primary)]"
          />
          {control.hint ? <p className={hintClass}>{control.hint}</p> : null}
        </div>
      );

    case 'textarea':
      return (
        <div>
          <label className={labelClass} htmlFor={id}>
            {control.label}
          </label>
          <textarea
            id={id}
            rows={3}
            value={typeof value === 'string' ? value : ''}
            onChange={(event) => onChange(event.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--background)] px-2.5 py-1.5 text-xs text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]/40"
          />
          {control.hint ? <p className={hintClass}>{control.hint}</p> : null}
        </div>
      );

    case 'json':
      return <JsonControl control={control} value={value} onChange={onChange} />;

    case 'slot':
    case 'readonly':
      return (
        <p className="text-[11px] text-[var(--muted)]">
          <span className="font-medium text-[var(--foreground)]">{control.label}</span> — {control.hint ?? 'set in your own code'}
        </p>
      );

    case 'text':
    default:
      return (
        <div>
          <label className={labelClass} htmlFor={id}>
            {control.label}
          </label>
          <input
            id={id}
            type="text"
            value={typeof value === 'string' ? value : ''}
            onChange={(event) => onChange(event.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--background)] px-2.5 py-1.5 text-xs text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]/40"
          />
          {control.hint ? <p className={hintClass}>{control.hint}</p> : null}
        </div>
      );
  }
}

export function ControlPanel({
  controls,
  values,
  onChange,
  onReset,
  presets,
  activePreset,
  onPreset,
}: ControlPanelProps) {
  const visible = controls.filter(
    (control) =>
      !control.showIf || values[control.showIf.prop] === control.showIf.equals,
  );

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] px-4 py-3">
        <h2 className="text-sm font-bold tracking-tight">Props</h2>
        <button
          type="button"
          onClick={onReset}
          className="rounded-md px-2 py-1 text-[11px] text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"
        >
          Reset
        </button>
      </div>

      {presets.length ? (
        <div className="border-b border-[var(--border)] px-4 py-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
            Presets
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {presets.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={activePreset === name}
                onClick={() => onPreset(activePreset === name ? null : name)}
                className={[
                  'rounded-full border px-2.5 py-0.5 text-[11px]',
                  activePreset === name
                    ? 'border-[var(--primary)] bg-[var(--primary)]/12 text-[var(--foreground)]'
                    : 'border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]',
                ].join(' ')}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        {visible.length === 0 ? (
          <p className="text-xs text-[var(--muted)]">
            This component takes no configurable props — copy the source and pass your own
            content.
          </p>
        ) : (
          controlGroups.map((group) => {
            const rows = visible.filter((control) => (control.group ?? 'Content') === group);
            if (!rows.length) return null;
            return (
              <section key={group} className="mb-5">
                <h3 className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
                  {group}
                </h3>
                <div className="space-y-3.5">
                  {rows.map((control) => (
                    <ControlRow
                      key={control.prop}
                      control={control}
                      value={values[control.prop]}
                      onChange={(value) => onChange(control.prop, value)}
                    />
                  ))}
                </div>
              </section>
            );
          })
        )}
      </div>
    </div>
  );
}

export default ControlPanel;
