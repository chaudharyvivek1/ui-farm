/**
 * UI Farm — Studio presets.
 *
 * A configuration travels two ways: the URL hash (compact JSON, shareable)
 * and localStorage (named presets, capped at 20 entries, oldest dropped
 * first). Both are plain functions so they can be tested without a browser.
 */

export type StudioConfig = {
  /** Only the props the user changed. */
  props: Record<string, unknown>;
  preset?: string | null;
  viewport?: number;
  theme?: 'dark' | 'light';
  rtl?: boolean;
  background?: 'page' | 'surface' | 'muted';
};

export const PRESET_KEY = 'uifarm.presets';
export const PRESET_LIMIT = 20;

export type SavedPreset = { name: string; props: Record<string, unknown>; savedAt: number };

/* ------------------------------------------------------------------ */
/* URL hash                                                            */
/* ------------------------------------------------------------------ */

export function encodeConfig(config: StudioConfig): string {
  const json = JSON.stringify(config);
  const b64 = typeof btoa === 'function' ? btoa(unescape(encodeURIComponent(json))) : '';
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeConfig(hash: string): StudioConfig | null {
  const raw = hash.replace(/^#/, '').replace(/^cfg=/, '').trim();
  if (!raw) return null;
  try {
    const padded = raw.replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(escape(atob(padded)));
    const parsed = JSON.parse(json);
    if (!parsed || typeof parsed !== 'object' || typeof parsed.props !== 'object') return null;
    return parsed as StudioConfig;
  } catch {
    return null;
  }
}

/* ------------------------------------------------------------------ */
/* localStorage presets                                                */
/* ------------------------------------------------------------------ */

export function readPresets(storage: Pick<Storage, 'getItem'> | null): SavedPreset[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(PRESET_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? (list as SavedPreset[]) : [];
  } catch {
    return [];
  }
}

export function writePresets(
  storage: Pick<Storage, 'setItem'> | null,
  list: SavedPreset[],
): SavedPreset[] {
  const capped = [...list].sort((a, b) => b.savedAt - a.savedAt).slice(0, PRESET_LIMIT);
  if (storage) {
    try {
      storage.setItem(PRESET_KEY, JSON.stringify(capped));
    } catch {
      /* quota or private mode: the in-memory list still works */
    }
  }
  return capped;
}

export function savePreset(
  storage: Pick<Storage, 'getItem' | 'setItem'> | null,
  name: string,
  props: Record<string, unknown>,
  now = Date.now(),
): SavedPreset[] {
  const list = readPresets(storage).filter((preset) => preset.name !== name);
  list.push({ name, props, savedAt: now });
  return writePresets(storage, list);
}

export function deletePreset(
  storage: Pick<Storage, 'getItem' | 'setItem'> | null,
  name: string,
): SavedPreset[] {
  const list = readPresets(storage).filter((preset) => preset.name !== name);
  return writePresets(storage, list);
}
