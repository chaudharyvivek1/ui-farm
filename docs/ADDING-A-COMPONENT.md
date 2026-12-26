# Adding a component

The library follows the same five steps for every component. Keeping them in order
means the docs page, the props table, the Studio and the Angular variant stay consistent.

## 1. Write the React source

Create `components/ui/<name>.tsx`. Conventions:

- Plain function components. No classes, no `forwardRef` — React 19 passes `ref`
  through props, so `{...props}` on the root element is enough.
- Named exports for the component and any sub-parts; a default export as well.
- Export a props type named `<PascalName>Props` — the Studio derives its controls from it.
- Spread `...props` onto the root element so `id`, `aria-*` and data attributes work.
- Join class strings with `cx()` from `@/lib/ui/props` — no `clsx` or `tailwind-merge`
  dependency.
- Read colours from tokens: `bg-[var(--surface)]`, `text-[var(--muted)]`. Never a raw hex
  value (the check fails on one).
- Style, scale and shape props go through the **CSS-variable bridge**: write `--<prefix>-*`
  custom properties with `vars({...})` on the root and read them in the class string.

  ```tsx
  const radius = radiusOf(props.radius);          // 'lg' → var(--radius-lg), 12 → 12px

  <div
    className={cx('rounded-[var(--x-radius)] p-[var(--x-pad)]', className)}
    style={vars({ '--x-radius': radius, '--x-pad': padOf(padding), ...style })}
    {...props}
  />
  ```

- Add `'use client'` only if the component uses state, effects or event handlers.
- Keep the file self-contained: imports from `react`, sibling UI files and `@/lib/ui/props` only.

## 2. Register it

Add `registry/components/<name>.json`:

```json
{
  "slug": "toast",
  "name": "Toast",
  "category": "Feedback",
  "status": "new",
  "since": "0.2.0",
  "summary": "One line shown in the corner after an action.",
  "overview": "Two or three sentences on the component and its trade-offs.",
  "whenToUse": ["After a save or delete.", "When the result matters but the page should not move."],
  "client": true,
  "angularFile": "toast.component.ts",
  "exports": ["Toast"],
  "props": [
    { "name": "tone", "type": "'info' | 'danger'", "defaultValue": "'info'", "description": "Colour of the toast." }
  ],
  "accessibility": ["role=\"status\" so it is announced politely."],
  "presets": { "danger": { "tone": "danger" } }
}
```

Then run:

```bash
npm run registry     # registry/components/*.json → lib/registry.ts
```

The entry drives the sidebar, the component index, the props table, the `'use client'`
badge, the Studio presets and the previous/next links.

## 3. Add the Angular variant

Create `registry/angular/<name>.component.ts`:

- `standalone: true`, `selector: 'uif-<name>'`.
- Signals: `input()` for props, `model()` for two-way bindings.
- `@if` / `@for` control flow, not `*ngIf` / `*ngFor`.
- Form controls implement `ControlValueAccessor` and provide `NG_VALUE_ACCESSOR`
  with `forwardRef`.
- Same Tailwind classes as the React version, so the two look identical.

## 4. Add the demo, the Studio preview and the example

- `components/site/demos/<name>.tsx` — a default `Demo<Name>` for the docs page and a named
  `Preview(props)` the Studio canvas renders with the panel's props:

  ```tsx
  export default function DemoToast() { /* a realistic example */ }

  export function Preview(props: Record<string, unknown>) {
    return <Toast {...(props as unknown as ToastProps)} />;
  }
  ```

- `lib/usage.ts` — a short, realistic example (10–15 lines) shown under **Usage**.
- `lib/studio/samples.json` — starting data for any `json` control the component has.

## 5. Regenerate and check

```bash
npm run studio:controls   # props types → lib/studio/controls.generated.ts
npm run sync              # TypeScript → JavaScript snippets
npm run check             # contrast, raw hex, registry completeness
npm test                  # Studio codegen + preset unit tests
npm run dev               # check the page and /studio/<name> in both themes
npm run build             # catches type errors and broken imports
```

Anything the generated controls get wrong (a label, a group, a `showIf`) is fixed in
`lib/studio/overrides.ts`, keyed `slug.prop`.

## Definition of done

- [ ] Component page renders with a live preview
- [ ] `/studio/<name>` renders and both copy buttons produce working code
- [ ] All three tabs show code and copy works
- [ ] Props table matches the implementation
- [ ] Accessibility notes are true — verify with keyboard only
- [ ] Works in dark and light, at 360 px, and with RTL
- [ ] `npm run check`, `npm test` and `npm run build` pass
