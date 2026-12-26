'use client';

import * as React from 'react';

import {
  bakeDefaults,
  bakedProps,
  buildPresetJson,
  buildUsage,
} from '@/lib/studio/codegen';
import {
  decodeConfig,
  deletePreset,
  encodeConfig,
  readPresets,
  savePreset,
  type SavedPreset,
} from '@/lib/studio/presets';
import type { Control } from '@/lib/studio/schema';

import { Canvas } from './canvas';
import { CodeOut } from './code-out';
import { ControlPanel } from './control-panel';
import { Preview } from './previews';

export type StudioProps = {
  slug: string;
  name: string;
  /** The component's own source, for bake mode. */
  source: string;
  controls: Control[];
  presets: Record<string, Record<string, unknown>>;
  /** Starting values for json controls, keyed by prop. */
  sample: Record<string, unknown>;
  childrenLabel?: string;
  exports: string[];
};

type State = {
  props: Record<string, unknown>;
  preset: string | null;
  viewport: number;
  theme: 'dark' | 'light';
  rtl: boolean;
  background: 'page' | 'surface' | 'muted';
};

const initial: State = {
  props: {},
  preset: null,
  viewport: 1024,
  theme: 'dark',
  rtl: false,
  background: 'page',
};

export function Studio({
  slug,
  name,
  source,
  controls,
  presets,
  sample,
  childrenLabel,
  exports,
}: StudioProps) {
  const [state, setState] = React.useState<State>(initial);
  const [saved, setSaved] = React.useState<SavedPreset[]>([]);
  const [presetName, setPresetName] = React.useState('');
  const [ready, setReady] = React.useState(false);

  /* Restore from the URL hash, then from localStorage. */
  React.useEffect(() => {
    const config = decodeConfig(window.location.hash);
    if (config) {
      setState((current) => ({
        ...current,
        props: config.props ?? {},
        preset: config.preset ?? null,
        viewport: config.viewport ?? current.viewport,
        theme: config.theme ?? current.theme,
        rtl: config.rtl ?? current.rtl,
        background: config.background ?? current.background,
      }));
    }
    setSaved(readPresets(window.localStorage));
    setReady(true);
  }, []);

  /* Mirror state into the URL hash, debounced. */
  React.useEffect(() => {
    if (!ready) return;
    const timer = window.setTimeout(() => {
      const hash = `#cfg=${encodeConfig(state)}`;
      window.history.replaceState(null, '', hash);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [state, ready]);

  const presetValues = state.preset ? presets[state.preset] ?? {} : {};
  const effective: Record<string, unknown> = { ...sample, ...presetValues, ...state.props };

  const meta = { slug, name, exports, childrenLabel };
  const usage = buildUsage(meta, effective);
  const baked = bakedProps(source, effective);
  const unbaked = Object.keys(effective).filter((key) => !baked.includes(key));
  const bakedSource = bakeDefaults(source, effective);
  const presetJson = buildPresetJson(effective);

  const onChange = (prop: string, value: unknown) =>
    setState((current) => ({ ...current, props: { ...current.props, [prop]: value } }));

  const onPreset = (preset: string | null) =>
    setState((current) => {
      if (preset === null) return { ...current, preset: null };
      const owned = Object.keys(presets[preset] ?? {});
      const props = { ...current.props };
      for (const key of owned) delete props[key];
      return { ...current, preset, props };
    });

  const onReset = () => setState((current) => ({ ...current, props: {}, preset: null }));

  function onSave() {
    const name = presetName.trim();
    if (!name) return;
    const next = savePreset(window.localStorage, name, effective);
    setSaved(next);
    setPresetName('');
  }

  function onDelete() {
    const name = presetName.trim();
    if (!name) return;
    setSaved(deletePreset(window.localStorage, name));
  }

  const presetNames = [...Object.keys(presets), ...saved.map((preset) => preset.name)];

  return (
    <div className="flex h-[calc(100vh-4rem)] min-h-0 flex-col">
      <div className="flex flex-wrap items-center gap-3 border-b border-[var(--border)] px-4 py-3">
        <h1 className="text-lg font-bold tracking-tight">{name}</h1>
        <span className="rounded-full border border-[var(--border)] px-2 py-0.5 font-mono text-[11px] text-[var(--muted)]">
          {slug}
        </span>
        <a
          href={`/docs/components/${slug}`}
          className="text-xs text-[var(--muted)] hover:text-[var(--primary)]"
        >
          Documentation →
        </a>
        <a
          href="/studio"
          className="ml-auto text-xs text-[var(--muted)] hover:text-[var(--primary)]"
        >
          ← All components
        </a>
      </div>

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <aside className="flex w-full shrink-0 flex-col border-b border-[var(--border)] lg:w-72 lg:border-b-0 lg:border-r">
          <ControlPanel
            controls={controls}
            values={effective}
            onChange={onChange}
            onReset={onReset}
            presets={presetNames}
            activePreset={state.preset}
            onPreset={onPreset}
          />
          <div className="border-t border-[var(--border)] px-4 py-3">
            <label htmlFor="preset-name" className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
              Save preset
            </label>
            <div className="mt-1.5 flex gap-1.5">
              <input
                id="preset-name"
                type="text"
                value={presetName}
                placeholder="admin-sidebar"
                onChange={(event) => setPresetName(event.target.value)}
                className="min-w-0 flex-1 rounded-lg border border-[var(--border-strong)] bg-[var(--background)] px-2 py-1 text-xs text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]/40"
              />
              <button
                type="button"
                onClick={onSave}
                className="rounded-lg bg-[var(--primary)] px-2.5 py-1 text-[11px] font-medium text-[var(--primary-foreground)]"
              >
                Save
              </button>
              <button
                type="button"
                onClick={onDelete}
                className="rounded-lg border border-[var(--border)] px-2.5 py-1 text-[11px] text-[var(--muted)] hover:text-[var(--danger)]"
              >
                Delete
              </button>
            </div>
            {saved.length ? (
              <p className="mt-2 text-[11px] text-[var(--muted)]">
                Saved: {saved.map((preset) => preset.name).join(', ')}
              </p>
            ) : null}
          </div>
        </aside>

        <div className="flex min-h-0 flex-1 flex-col">
          <Canvas
            viewport={state.viewport}
            onViewport={(viewport) => setState((current) => ({ ...current, viewport }))}
            theme={state.theme}
            onTheme={(theme) => setState((current) => ({ ...current, theme }))}
            rtl={state.rtl}
            onRtl={(rtl) => setState((current) => ({ ...current, rtl }))}
            background={state.background}
            onBackground={(background) =>
              setState((current) => ({ ...current, background }))
            }
          >
            <Preview slug={slug} props={effective} />
          </Canvas>
          <CodeOut
            slug={slug}
            usage={usage}
            source={bakedSource}
            preset={presetJson}
            baked={baked}
            unbaked={unbaked}
          />
        </div>
      </div>
    </div>
  );
}

export default Studio;
