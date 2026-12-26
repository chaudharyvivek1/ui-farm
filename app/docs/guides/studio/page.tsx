import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { highlight } from '@/lib/highlight';

const schema = `// lib/studio/schema.ts
export type Control = {
  prop: string;          // the prop this control writes
  label: string;         // shown in the panel
  kind: 'select' | 'segmented' | 'switch' | 'number' | 'range'
      | 'color' | 'text' | 'textarea' | 'json' | 'slot' | 'readonly';
  options?: Array<string | number | boolean>;
  min?: number; max?: number; step?: number;
  hint?: string;         // one line under the control
  showIf?: { prop: string; equals: unknown };
  group?: 'Style' | 'Shape' | 'Layout' | 'Content' | 'State';
};`;

const override = `// lib/studio/overrides.ts
export const overrides = {
  'sidebar.collapsed': {
    label: 'Collapsed',
    group: 'State',
    showIf: { prop: 'collapsible', equals: true },
  },
};`;

export const metadata = {
  title: 'Studio',
  description:
    'Configure any UI Farm component from its props, preview it in dark and light, and copy the code with your values baked in.',
};

export default async function StudioGuide() {
  const schemaHtml = await highlight(schema, 'ts');
  const overrideHtml = await highlight(override, 'ts');

  return (
    <article className="max-w-3xl">
      <Badge variant="primary">Guide</Badge>
      <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Studio</h1>
      <p className="mt-3 text-[var(--muted-foreground)]">
        The Studio turns a component&apos;s props into a control panel. Move a control, watch the
        preview, copy code that already carries your choices.
      </p>

      <p className="mt-4">
        <Link href="/studio" className="font-medium text-[var(--primary)] hover:underline">
          Open the Studio →
        </Link>
      </p>

      <div className="prose-docs mt-8 space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-[var(--foreground)]">The loop</h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm text-[var(--muted-foreground)]">
          <li>Open /studio/sidebar. The component renders with its documented defaults.</li>
          <li>Move the controls: width 280, radius lg, tone surface, elevation md, collapsible on.</li>
          <li>The preview updates as you drag — no save, no reload, no code edit.</li>
          <li>
            Copy the <strong>Usage (JSX)</strong> snippet, or switch to <strong>Source (TSX)</strong>{' '}
            and get the whole file with your values baked into its defaults.
          </li>
          <li>
            The URL hash holds the configuration, so a shared link opens the same look. Named presets
            stay in localStorage.
          </li>
        </ol>

        <h2 className="text-xl font-bold tracking-tight text-[var(--foreground)]">
          Where the controls come from
        </h2>
        <p>
          <code>scripts/gen-controls.mjs</code> reads each component&apos;s props type with the
          TypeScript compiler API and derives one control per public prop, then writes{' '}
          <code>lib/studio/controls.generated.ts</code>. Corrections live in{' '}
          <code>lib/studio/overrides.ts</code>, keyed <code>slug.prop</code>. Run{' '}
          <code>npm run studio:controls</code> after changing a props type.
        </p>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        <div dangerouslySetInnerHTML={{ __html: schemaHtml }} />
      </div>

      <div className="prose-docs mt-8 space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-[var(--foreground)]">
          Overrides and conditional controls
        </h2>
        <p>
          A control can be hidden until another prop has the right value — the collapsed switch only
          appears when the sidebar is collapsible.
        </p>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        <div dangerouslySetInnerHTML={{ __html: overrideHtml }} />
      </div>

      <section className="mt-10 grid gap-3 sm:grid-cols-2">
        <Card padding="md">
          <CardHeader>
            <CardTitle>Code generation</CardTitle>
            <CardDescription>
              Usage (JSX), Source (TSX) with baked defaults, and Preset (JSON) — all pure functions
              of the effective props, covered by <code>npm test</code>.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-[var(--muted)]">
              lib/studio/codegen.ts — serializeProps, buildUsage, bakeDefaults
            </p>
          </CardContent>
        </Card>
        <Card padding="md">
          <CardHeader>
            <CardTitle>Presets</CardTitle>
            <CardDescription>
              Named bundles of props, saved in localStorage under <code>uifarm.presets</code> and
              shareable through the URL hash.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-[var(--muted)]">lib/studio/presets.ts</p>
          </CardContent>
        </Card>
      </section>

      <p className="mt-8 text-sm text-[var(--muted)]">
        Full reference: <code>docs/STUDIO.md</code> in the repository.
      </p>
    </article>
  );
}
