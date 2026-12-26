# The Studio

The Studio is the page where a component's props become a control panel. You move a slider, pick a
colour, drop in JSON, watch the preview change, then copy code that already carries your choices.

Open `/studio` for the index (every component, grouped by category, with a search box), or
`/studio/<slug>` for one component.

## The loop

1. Open `/studio/sidebar`. The component renders with its documented defaults.
2. Move the controls: width 280, radius `lg`, tone surface, elevation `md`, collapsible on.
3. The preview updates as you drag — no save, no reload, no code edit.
4. Press **Copy** on the **Usage (JSX)** tab and paste the snippet into your page, or switch to
   **Source (TSX)** and get the whole component file with your values baked into its defaults.
5. The URL hash holds the configuration, so the link you share opens the same look. Named presets
   are saved to `localStorage` under `uifarm.presets` (capped at 20, oldest dropped first).

## Files

| Path | Job |
| --- | --- |
| `app/studio/page.tsx` | The index: every component by category, with search. |
| `app/studio/[slug]/page.tsx` | Loads the meta, the controls, the sample data and the source, then renders the shell. |
| `components/studio/studio.tsx` | Holds the prop state; wires the panel, the canvas and the code output. |
| `components/studio/control-panel.tsx` | Renders the controls from the schema, one row per prop. |
| `components/studio/canvas.tsx` | The preview frame: width, theme, RTL, background, error boundary. |
| `components/studio/code-out.tsx` | Usage, source and preset output, with copy and download. |
| `components/studio/previews.tsx` | Maps a slug to the render function the canvas uses. |
| `lib/studio/schema.ts` | The `Control` and `StudioSchema` types. |
| `lib/studio/controls.generated.ts` | One `Control[]` per component — generated, do not edit. |
| `lib/studio/overrides.ts` | Corrections to the generated controls, keyed `slug.prop`. |
| `lib/studio/codegen.ts` | `serializeProps`, `buildUsage`, `bakeDefaults` — pure functions, unit tested. |
| `lib/studio/presets.ts` | URL-hash encode/decode and the localStorage preset list. |
| `lib/studio/samples.json` | Starting data for every `json` control (`samples.ts` types it). |

## The control schema

`scripts/gen-controls.mjs` reads each component's props type with the TypeScript compiler API and
derives a control per public prop:

| Prop type | Control |
| --- | --- |
| union of 2–4 string literals | `segmented` |
| union of 5+ string literals | `select` |
| boolean | `switch` |
| number | `number` (or `range` when a min and max are declared) |
| string | `text` |
| array or object | `json` |
| callback / `ReactNode` | skipped — not configurable |

It then applies `lib/studio/overrides.ts` and writes `lib/studio/controls.generated.ts`:

```bash
npm run studio:controls
```

An override can change a label, a group (`Style`, `Shape`, `Layout`, `Content`, `State`), the
control kind, the options, or add a `showIf` so a control only appears when another prop has the
right value:

```ts
export const overrides = {
  'sidebar.collapsed': {
    label: 'Collapsed',
    group: 'State',
    showIf: { prop: 'collapsible', equals: true },
  },
};
```

## Code generation

Three outputs, one source of truth — all pure functions of the effective props:

- **Usage (JSX)** — the import line plus the component with your props (`buildUsage`).
- **Source (TSX)** — the whole component file with your values rewritten into its destructuring
  defaults (`bakeDefaults`). Only props that have a default in the source are baked; anything else
  is passed as a prop in the usage snippet, and the panel says so.
- **Preset (JSON)** — the prop object, for saving or sharing (`buildPresetJson`).

`npm test` covers all three plus the preset codec.

## Adding a component to the Studio

1. Write the component with a typed props type (`<Pascal>Props`).
2. Add `registry/components/<slug>.json` (the registry entry).
3. Add the demo file `components/site/demos/<slug>.tsx` with a named `Preview` export.
4. Add sample data to `lib/studio/samples.json` if the component has collection props.
5. Run `npm run studio:controls`, then `npm run check`.
