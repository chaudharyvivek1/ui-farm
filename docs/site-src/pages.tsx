import * as React from 'react';

import { components, type ComponentMeta } from '@/lib/registry';
import { Demo } from '@/components/site/demos';
import { Preview, PropsTable } from '@/components/site/preview';
import { Button, buttonStyles } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

import snippets from './generated/snippets.json';
import docs from './generated/docs.json';
import tokens from './generated/tokens.json';
import meta from './generated/meta.json';

import { CodeBlock, CopyButton, Markdown, SectionHeading, Tabs } from './ui';

const CATEGORIES = [
  'Foundation',
  'Layout',
  'Forms',
  'Feedback',
  'Navigation',
  'Data',
  'Media',
  'Chat',
  'Marketing',
] as const;

const CATEGORY_TONE: Record<string, string> = {
  Foundation: 'primary',
  Layout: 'outline',
  Forms: 'accent',
  Feedback: 'warning',
  Navigation: 'success',
  Data: 'primary',
  Media: 'accent',
  Chat: 'success',
  Marketing: 'warning',
};

function bySlug(slug: string): ComponentMeta | undefined {
  return components.find((c) => c.slug === slug);
}

function CategoryBadge({ category }: { category: string }) {
  return (
    <Badge variant={(CATEGORY_TONE[category] ?? 'default') as never} dot>
      {category}
    </Badge>
  );
}

function ComponentCard({ c }: { c: ComponentMeta }) {
  return (
    <a
      href={`#/component/${c.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--primary)]/40 hover:shadow-md"
    >
      <div className="bg-dot-pattern flex h-44 items-center justify-center overflow-hidden p-4">
        <div className="pointer-events-none max-h-full w-full origin-center scale-[0.82] overflow-hidden">
          <Demo slug={c.slug} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 border-t border-[var(--border)] p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[15px] font-bold tracking-tight">{c.name}</h3>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
            {c.category}
          </span>
        </div>
        <p className="text-[13px] leading-relaxed text-[var(--muted)]">{c.summary}</p>
      </div>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* landing                                                             */
/* ------------------------------------------------------------------ */
export function Landing() {
  const featured = ['button', 'badge', 'card', 'alert', 'input', 'tabs']
    .map(bySlug)
    .filter(Boolean) as ComponentMeta[];

  const features = [
    {
      title: 'Copy, do not install',
      body:
        'Every component is one file. Open it, copy it into your project, and it is yours — no runtime dependency, no version to keep in sync, no breaking release that can break your layout.',
    },
    {
      title: 'Three variants, one source',
      body:
        'React + TypeScript is the source of truth. The JavaScript build is generated from it by esbuild, and the Angular build is a standalone component with signals — so the three cannot drift.',
    },
    {
      title: 'Four styling systems',
      body:
        'Tailwind utilities, a plain-CSS build, Bootstrap 5 classes and a Material UI theme. All four read the same token names, so colours match across a page that mixes them.',
    },
    {
      title: 'A Studio for every component',
      body:
        'Every component also has a Studio page: its props as sliders, switches, selects and JSON boxes beside a live preview, with the usage snippet, the source file with your values baked into the defaults, and a shareable URL.',
    },
    {
      title: 'Docs with live previews',
      body:
        `Each of the ${components.length} pages has a live preview, the three code variants with a copy button, a props table, when-to-use guidance and the accessibility behaviour.`,
    },
    {
      title: 'Server-rendered templates',
      body: `${meta.ejs} EJS partials for Express — layout, nav, footer, forms, table, modal — that need no client JavaScript: the menu is a <details> element and the modal is a native <dialog>.`,
    },
    {
      title: 'Accessible by default',
      body:
        'Real <button> elements, focus-visible rings on both themes, aria-busy while loading, labelled form fields, keyboard-driven dialog, menu, tabs and accordion.',
    },
  ];

  return (
    <>
      <section className="relative overflow-hidden border-b border-[var(--border)]">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-start gap-12 px-5 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <div className="mb-5 flex flex-wrap gap-2">
              <Badge variant="primary" dot>v0.3</Badge>
              <Badge>{meta.components} components</Badge>
              <Badge variant="accent">{meta.files.total} source files</Badge>
              <Badge variant="outline">0 dependencies</Badge>
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Components you <span className="text-[var(--primary)]">own</span>.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--muted-foreground)]">
              UI Farm is not a package you install. It is a set of single-file components and a documentation
              site: open a component, take its source file, and add it to your own project. From that moment
              the code is yours — edit it, extend it, delete the parts you do not use.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#/components" className={buttonStyles('primary', 'lg')}>
                Browse {meta.components} components
              </a>
              <a href="#/docs" className={buttonStyles('outline', 'lg')}>
                Read the docs
              </a>
            </div>
            <p className="mt-6 font-mono text-xs text-[var(--muted)]">
              npm run dev · localhost:3000 in the repo · this page is the static showcase
            </p>
          </div>

          <div className="space-y-4">
            <Preview label="live · button">
              <Demo slug="button" />
            </Preview>
            <div className="grid gap-4 sm:grid-cols-2">
              <Preview label="live · badge">
                <Demo slug="badge" />
              </Preview>
              <Preview label="live · alert">
                <Demo slug="alert" />
              </Preview>
            </div>
          </div>
        </div>
      </section>

      {/* stats */}
      <section className="border-b border-[var(--border)] bg-[var(--surface)]/40">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-10 sm:px-6 md:grid-cols-5">
          {[
            [meta.components, 'components'],
            [meta.files.total, 'source files'],
            ['3', 'variants — TSX, JSX, Angular'],
            ['4', 'styling systems'],
            ['0', 'runtime dependencies'],
          ].map(([n, label]) => (
            <div key={String(label)}>
              <div className="text-3xl font-bold tracking-tight">{n}</div>
              <div className="mt-1 text-[12px] leading-snug text-[var(--muted)]">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* features */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6">
        <SectionHeading
          eyebrow="Why copy-paste"
          title="A library you own, not a dependency you rent"
          lead="No package, no version to keep in sync, no breaking release. The trade is that the code lives in your repo — which is the point."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Card key={f.title}>
              <CardHeader>
                <CardTitle className="text-[17px]">{f.title}</CardTitle>
                <CardDescription>{f.body}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* gallery */}
      <section className="border-y border-[var(--border)] bg-[var(--surface)]/30">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6">
          <SectionHeading
            eyebrow="Live, not screenshots"
            title="Every component on this page is the real component"
            lead="These are the same files you copy into your project, bundled from the ui-farm repository at build time."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((c) => (
              <ComponentCard key={c.slug} c={c} />
            ))}
          </div>
          <div className="mt-8">
            <a href="#/components" className={buttonStyles('outline', 'md')}>
              See all {meta.components} components →
            </a>
          </div>
        </div>
      </section>

      {/* how it works */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6">
        <SectionHeading
          eyebrow="How it works"
          title="Three steps, no install step"
          lead="Pick a component, copy its file, import it. The token file is the only shared piece."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <ol className="space-y-5">
            {[
              ['Pick a component', 'Open the component page and look at the live preview. Every variant and size is rendered, not described.'],
              ['Copy the file', 'Take the React + TypeScript source, the generated JavaScript, or the Angular standalone component. The copy button is on every code block.'],
              ['Own it', 'The file is now in your repo. Edit the classes, delete the branches you do not use, rename the props. Nothing else imports it.'],
            ].map(([title, body], i) => (
              <li key={title} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--primary)]/15 text-sm font-bold text-[var(--primary)]">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-[15px] font-bold">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <CodeBlock
            filename="your-app/page.tsx"
            code={`import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function Page() {
  return (
    <div className="flex items-center gap-3">
      <Button variant="primary" size="md">Save changes</Button>
      <Button variant="outline">Cancel</Button>
      <Badge variant="success" dot>Live</Badge>
    </div>
  );
}`}
          />
        </div>
      </section>

      {/* docs teaser */}
      <section className="border-t border-[var(--border)] bg-[var(--surface)]/30">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6">
          <SectionHeading eyebrow="Documentation" title="Everything is written down" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Getting started', 'The copy-paste model, the token file, the first component.', '#/docs/start'],
              ['Styling systems', 'Tailwind, plain CSS, Bootstrap 5, Material UI — and how they agree.', '#/docs/styling'],
              ['Theming', 'Tokens, dark and light, and how to change the palette.', '#/docs/theming'],
              ['Architecture', 'How the three variants stay in sync.', '#/docs/architecture'],
            ].map(([title, body, href]) => (
              <a
                key={title}
                href={href}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:border-[var(--primary)]/40"
              >
                <h3 className="text-[15px] font-bold">{title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--muted)]">{body}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* components index                                                    */
/* ------------------------------------------------------------------ */
export function ComponentsIndex() {
  const [query, setQuery] = React.useState('');
  const [category, setCategory] = React.useState<string>('All');

  const shown = components.filter((c) => {
    const inCat = category === 'All' || c.category === category;
    const q = query.trim().toLowerCase();
    const hit =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.slug.includes(q) ||
      c.summary.toLowerCase().includes(q) ||
      c.overview.toLowerCase().includes(q);
    return inCat && hit;
  });

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6">
      <SectionHeading
        eyebrow={`${meta.components} components · ${meta.files.total} source files`}
        title="Components"
        lead="Every card is a live preview of the real component. Click one for the preview, the three code variants, the props table and the accessibility notes."
      />

      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search components…"
          aria-label="Search components"
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm outline-none transition focus:border-[var(--primary)]/60 sm:max-w-xs"
        />
        <div className="flex flex-wrap gap-1.5">
          {['All', ...CATEGORIES].map((cat) => {
            const on = category === cat;
            const count = cat === 'All' ? components.length : components.filter((c) => c.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={[
                  'rounded-full border px-3 py-1.5 text-xs font-medium transition',
                  on
                    ? 'border-[var(--primary)]/50 bg-[var(--primary)]/10 text-[var(--foreground)]'
                    : 'border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]',
                ].join(' ')}
              >
                {cat} <span className="opacity-60">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {shown.length === 0 ? (
        <p className="text-sm text-[var(--muted)]">No component matches “{query}”.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {shown.map((c) => (
            <ComponentCard key={c.slug} c={c} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* one component                                                       */
/* ------------------------------------------------------------------ */
export function ComponentPage({ slug }: { slug: string }) {
  const c = bySlug(slug);
  const [tab, setTab] = React.useState<'tsx' | 'jsx' | 'angular'>('tsx');
  React.useEffect(() => setTab('tsx'), [slug]);

  if (!c) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-6">
        <h1 className="text-2xl font-bold">No component called “{slug}”</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          It is not in the registry. <a className="text-[var(--primary)]" href="#/components">Back to the index</a>.
        </p>
      </div>
    );
  }

  const idx = components.findIndex((x) => x.slug === c.slug);
  const prev = components[(idx - 1 + components.length) % components.length];
  const next = components[(idx + 1) % components.length];
  const snip = (snippets as Record<string, { tsx: string; jsx: string | null; angular: string | null; tsxFile: string; jsxFile: string; angularFile: string }>)[c.slug];

  const codeTabs = [
    { id: 'tsx', label: 'React · TypeScript' },
    { id: 'jsx', label: 'React · JavaScript' },
    { id: 'angular', label: 'Angular' },
  ];

  const activeCode = tab === 'tsx' ? snip?.tsx : tab === 'jsx' ? snip?.jsx : snip?.angular;
  const activeFile = tab === 'tsx' ? snip?.tsxFile : tab === 'jsx' ? snip?.jsxFile : snip?.angularFile;

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6">
      <nav className="mb-6 text-xs text-[var(--muted)]" aria-label="Breadcrumb">
        <a href="#/components" className="hover:text-[var(--foreground)]">Components</a>
        <span className="mx-2 opacity-50">/</span>
        <span className="text-[var(--foreground)]">{c.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px]">
        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{c.name}</h1>
            <CategoryBadge category={c.category} />
            {c.client ? <Badge variant="outline">'use client'</Badge> : null}
            {c.status === 'new' ? <Badge variant="success">new</Badge> : null}
          </div>
          <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--muted-foreground)]">{c.summary}</p>

          <div id="preview" className="mt-6 scroll-mt-24">
            <Preview label={`live · ${c.name}`}>
              <Demo slug={c.slug} />
            </Preview>
          </div>

          <section id="overview" className="mt-10 scroll-mt-24">
            <h2 className="mb-3 text-lg font-bold">Overview</h2>
            <p className="max-w-3xl text-[15px] leading-relaxed text-[var(--muted-foreground)]">{c.overview}</p>
          </section>

          <section id="source" className="mt-10 scroll-mt-24">
            <h2 className="mb-3 text-lg font-bold">Source</h2>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <Tabs tabs={codeTabs} active={tab} onChange={(id) => setTab(id as never)} />
              {activeFile ? (
                <a
                  className="text-xs text-[var(--muted)] underline decoration-dotted hover:text-[var(--foreground)]"
                  href={`https://github.com/chaudharyvivek1/ui-farm/blob/main/${activeFile}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {activeFile} on GitHub ↗
                </a>
              ) : null}
            </div>
            {activeCode ? (
              <CodeBlock code={activeCode} filename={activeFile} maxHeight={520} />
            ) : (
              <Alert variant="warning">
                <AlertTitle>No Angular build for this component</AlertTitle>
                <AlertDescription>
                  The registry lists <code>{c.angularFile}</code> but the file was not found in the checkout this
                  site was built from.
                </AlertDescription>
              </Alert>
            )}
          </section>

          <section id="props" className="mt-10 scroll-mt-24">
            <h2 className="mb-3 text-lg font-bold">Props</h2>
            <PropsTable rows={c.props} />
          </section>

          {c.dataShape ? (
            <section id="data-shape" className="mt-10 scroll-mt-24">
              <h2 className="mb-3 text-lg font-bold">Data shape</h2>
              <CodeBlock code={c.dataShape} filename="types.ts" />
            </section>
          ) : null}

          <section id="accessibility" className="mt-10 grid scroll-mt-24 gap-6 md:grid-cols-2">
            <div>
              <h2 className="mb-3 text-lg font-bold">When to use it</h2>
              <ul className="space-y-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                {c.whenToUse.map((w) => (
                  <li key={w} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-3 text-lg font-bold">Accessibility</h2>
              <ul className="space-y-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                {c.accessibility.map((w) => (
                  <li key={w} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--success)]" aria-hidden="true" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {c.notes && c.notes.length ? (
            <section className="mt-10">
              <h2 className="mb-3 text-lg font-bold">Notes</h2>
              <ul className="space-y-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                {c.notes.map((w) => (
                  <li key={w} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--warning)]" aria-hidden="true" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-[var(--border)] pt-6 text-sm">
            <a className="text-[var(--muted)] hover:text-[var(--foreground)]" href={`#/component/${prev.slug}`}>
              ← {prev.name}
            </a>
            <a className="text-[var(--muted)] hover:text-[var(--foreground)]" href={`#/component/${next.slug}`}>
              {next.name} →
            </a>
          </div>
        </div>

        {/* on this page */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-4 text-sm">
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                On this page
              </p>
              <ul className="space-y-1.5 text-[13px] text-[var(--muted)]">
                {[
                  ['preview', 'Preview'],
                  ['overview', 'Overview'],
                  ['source', 'Source'],
                  ['props', 'Props'],
                  ['accessibility', 'Accessibility'],
                ].map(([id, label]) => (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                      className="text-left hover:text-[var(--foreground)]"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">Exports</p>
              <p className="mt-2 font-mono text-[12px] leading-relaxed text-[var(--foreground)]">
                {c.exports.join(', ')}
              </p>
              <p className="mt-3 text-[12px] leading-relaxed text-[var(--muted)]">
                Import from <code className="text-[var(--foreground)]">@/components/ui/{c.slug}</code>.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* documentation                                                       */
/* ------------------------------------------------------------------ */
type DocPage = {
  slug: string;
  title: string;
  group: string;
  body: React.ReactNode;
};

function TokenTable() {
  const dark = (tokens as { dark: { name: string; value: string }[] }).dark;
  const light = (tokens as { light: { name: string; value: string }[] }).light;
  const lightMap = new Map(light.map((t) => [t.name, t.value]));
  return (
    <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="bg-[var(--surface-muted)]/60">
            {['Token', 'Dark', 'Light', 'Preview'].map((h) => (
              <th key={h} className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border)]">
          {dark.map((t) => (
            <tr key={t.name}>
              <td className="whitespace-nowrap px-4 py-2.5 font-mono text-xs text-[var(--primary)]">{t.name}</td>
              <td className="whitespace-nowrap px-4 py-2.5 font-mono text-xs text-[var(--muted)]">{t.value}</td>
              <td className="whitespace-nowrap px-4 py-2.5 font-mono text-xs text-[var(--muted)]">
                {lightMap.get(t.name) ?? '—'}
              </td>
              <td className="px-4 py-2.5">
                <span
                  className="inline-block size-5 rounded border border-[var(--border)]"
                  style={{ background: t.value }}
                  aria-hidden="true"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DocList() {
  const rows = [
    ['Foundation', 'Button, Badge, Card, Avatar, Separator'],
    ['Forms', 'Input, Text Input, Number Input, Currency Input, Phone Input, Password Input, Textarea, Select, Switch, Checkbox, Label'],
    ['Feedback', 'Alert, Dialog, Tooltip, Progress, Skeleton'],
    ['Navigation', 'Accordion, Tabs, Dropdown Menu'],
    ['Data', 'Table, Data Table'],
  ];
  return (
    <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="bg-[var(--surface-muted)]/60">
            {['Category', 'Components'].map((h) => (
              <th key={h} className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border)]">
          {rows.map(([cat, list]) => (
            <tr key={cat}>
              <td className="whitespace-nowrap px-4 py-2.5 font-semibold">{cat}</td>
              <td className="px-4 py-2.5 text-[var(--muted-foreground)]">{list}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const DOC_PAGES: DocPage[] = [
  {
    slug: 'start',
    title: 'Getting started',
    group: 'Guides',
    body: (
      <>
        <p>
          UI Farm is not a package you install. It is a set of single-file components and a documentation
          site: you open a component, take its source file, and add it to your own project. From that moment
          the code is yours — edit it, extend it, delete the parts you do not use.
        </p>
        <h3>1. Copy the token file</h3>
        <p>
          Every component reads its colours from CSS variables. Copy <code>registry/theme.css</code> (or the
          token block in <code>app/globals.css</code>) into your app's global stylesheet once.
        </p>
        <CodeBlock
          filename="globals.css"
          code={`@import "tailwindcss";
@import "./theme.css";   /* --primary, --surface, --border, … */

@theme inline {
  --color-primary: var(--primary);
  --color-surface: var(--surface);
  --color-border: var(--border);
  /* … the rest of the tokens */
}`}
        />
        <h3>2. Copy the component</h3>
        <p>
          Take the React + TypeScript source from <code>components/ui/&lt;name&gt;.tsx</code>, the generated
          JavaScript from <code>lib/generated/js/&lt;name&gt;.jsx</code>, or the Angular standalone component
          from <code>registry/angular/&lt;name&gt;.component.ts</code>.
        </p>
        <h3>3. Import it</h3>
        <CodeBlock
          filename="app/page.tsx"
          code={`import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function Page() {
  return (
    <div className="flex items-center gap-3">
      <Button variant="primary">Save changes</Button>
      <Badge variant="success" dot>Live</Badge>
    </div>
  );
}`}
        />
        <h3>Running the docs site itself</h3>
        <CodeBlock
          filename="terminal"
          code={`npm install        # 1. docs site dependencies
npm run sync       # 2. generate the JavaScript variants from the TypeScript source
npm run dev        # 3. open http://localhost:3000`}
        />
        <h3>What is in the box</h3>
        <DocList />
      </>
    ),
  },
  {
    slug: 'variants',
    title: 'Three variants, one source',
    group: 'Guides',
    body: (
      <>
        <p>Every component ships in three variants, shown as tabs on its documentation page:</p>
        <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[var(--surface-muted)]/60">
                {['Variant', 'File', 'Notes'].map((h) => (
                  <th key={h} className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              <tr>
                <td className="whitespace-nowrap px-4 py-2.5 font-semibold">React + TypeScript</td>
                <td className="px-4 py-2.5 font-mono text-xs">components/ui/&lt;name&gt;.tsx</td>
                <td className="px-4 py-2.5 text-[var(--muted-foreground)]">Source of truth. Typed props, no <code>any</code>.</td>
              </tr>
              <tr>
                <td className="whitespace-nowrap px-4 py-2.5 font-semibold">React + JavaScript</td>
                <td className="px-4 py-2.5 font-mono text-xs">lib/generated/js/&lt;name&gt;.jsx</td>
                <td className="px-4 py-2.5 text-[var(--muted-foreground)]">Generated from the TS source by esbuild, so the two cannot drift.</td>
              </tr>
              <tr>
                <td className="whitespace-nowrap px-4 py-2.5 font-semibold">Angular + TypeScript</td>
                <td className="px-4 py-2.5 font-mono text-xs">registry/angular/&lt;name&gt;.component.ts</td>
                <td className="px-4 py-2.5 text-[var(--muted-foreground)]">Standalone component, signals, <code>input()</code> / <code>model()</code>, <code>ControlValueAccessor</code> for form controls.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The JavaScript build is a build artefact: edit the <code>.tsx</code> file, run <code>npm run sync</code>,
          and the <code>.jsx</code> is regenerated. The Angular component is hand-written but keeps the same prop
          names, so the props table on each component page applies to all three.
        </p>
      </>
    ),
  },
  {
    slug: 'styling',
    title: 'Four styling systems',
    group: 'Guides',
    body: (
      <>
        <p>
          Styling is Tailwind utility classes that reference CSS variables (<code>--primary</code>,{' '}
          <code>--surface</code>, <code>--border</code>, …). That is what lets the same markup work in React and
          in Angular, and what makes dark and light mode switch without a re-render.
        </p>
        <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[var(--surface-muted)]/60">
                {['System', 'Use it with', 'Copy'].map((h) => (
                  <th key={h} className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {[
                ['Tailwind CSS', 'React, Next.js, Angular components', 'nothing beyond theme.css'],
                ['Plain CSS', 'EJS templates, plain HTML, any server-rendered app', 'registry/css/ui-farm.css'],
                ['Bootstrap 5', 'existing Bootstrap apps', 'registry/bootstrap/ui-farm-bootstrap.css'],
                ['Material UI', 'React apps already on MUI', 'registry/mui/theme.ts'],
              ].map(([a, b, c]) => (
                <tr key={a}>
                  <td className="whitespace-nowrap px-4 py-2.5 font-semibold">{a}</td>
                  <td className="px-4 py-2.5 text-[var(--muted-foreground)]">{b}</td>
                  <td className="px-4 py-2.5 font-mono text-xs text-[var(--primary)]">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          All four read the same token names, so the colours match across a page that mixes them. Each component
          page in the docs site has a switch for the four systems: choose one and it lists the exact class (or
          MUI component) for every element of that component, with a copy button per row.
        </p>
        <h3>Server-rendered templates (EJS)</h3>
        <p>
          <code>registry/ejs/</code> holds {meta.ejs} partials for Express: layout, nav, footer, page header,
          breadcrumbs, button, badge, card, alert, field (text / number / currency / phone / password / select /
          textarea), table, pagination, menu, modal, stats and empty state. Each takes locals with defaults, so
          you include one partial instead of rewriting markup. They use the plain-CSS build and need no client
          JavaScript — the menu is a <code>&lt;details&gt;</code> element and the modal is a native{' '}
          <code>&lt;dialog&gt;</code>.
        </p>
      </>
    ),
  },
  {
    slug: 'tokens',
    title: 'Design tokens',
    group: 'Reference',
    body: (
      <>
        <p>
          The tokens are CSS custom properties defined in <code>app/globals.css</code> and{' '}
          <code>registry/theme.css</code>. Dark is the default theme; light is opt-in through{' '}
          <code>[data-theme="light"]</code> on the <code>&lt;html&gt;</code> element.
        </p>
        <TokenTable />
        <p>
          The table above is generated at build time by parsing the ui-farm checkout, so it always matches the
          version of the tokens this site was built from (ui-farm @ <code>{meta.commit}</code>).
        </p>
      </>
    ),
  },
  {
    slug: 'ejs',
    title: 'EJS partials',
    group: 'Reference',
    body: <Markdown source={(docs as Record<string, string>).ejs} />,
  },
  {
    slug: 'theming',
    title: 'Theming (docs/THEMING.md)',
    group: 'Repository docs',
    body: <Markdown source={(docs as Record<string, string>).theming} />,
  },
  {
    slug: 'architecture',
    title: 'Architecture (docs/ARCHITECTURE.md)',
    group: 'Repository docs',
    body: <Markdown source={(docs as Record<string, string>).architecture} />,
  },
  {
    slug: 'studio',
    title: 'Studio (docs/STUDIO.md)',
    group: 'Repository docs',
    body: <Markdown source={(docs as Record<string, string>).studio} />,
  },
  {
    slug: 'adding',
    title: 'Adding a component (docs/ADDING-A-COMPONENT.md)',
    group: 'Repository docs',
    body: <Markdown source={(docs as Record<string, string>).adding} />,
  },
  {
    slug: 'readme',
    title: 'README.md',
    group: 'Repository docs',
    body: <Markdown source={(docs as Record<string, string>).readme} />,
  },
  {
    slug: 'changelog',
    title: 'Changelog',
    group: 'Repository docs',
    body: <Markdown source={(docs as Record<string, string>).changelog} />,
  },
];

export function DocsPage({ doc }: { doc?: string }) {
  const page = DOC_PAGES.find((d) => d.slug === doc) ?? DOC_PAGES[0];
  const groups = [...new Set(DOC_PAGES.map((d) => d.group))];

  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-5 py-10 sm:px-6 lg:grid-cols-[240px_minmax(0,1fr)]">
      <nav aria-label="Documentation" className="text-sm lg:sticky lg:top-24 lg:self-start">
        {groups.map((g) => (
          <div key={g} className="mb-6">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">{g}</p>
            <ul className="space-y-1">
              {DOC_PAGES.filter((d) => d.group === g).map((d) => {
                const on = d.slug === page.slug;
                return (
                  <li key={d.slug}>
                    <a
                      href={`#/docs/${d.slug}`}
                      className={[
                        'block rounded-lg px-3 py-1.5 transition',
                        on
                          ? 'bg-[var(--primary)]/10 text-[var(--foreground)]'
                          : 'text-[var(--muted)] hover:text-[var(--foreground)]',
                      ].join(' ')}
                    >
                      {d.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <article className="min-w-0">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{page.title}</h1>
        <p className="mt-2 text-xs text-[var(--muted)]">
          ui-farm @ <code>{meta.commit}</code> · built {meta.builtAt.slice(0, 10)}
        </p>
        <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-[var(--muted-foreground)]">
          {page.body}
        </div>
      </article>
    </div>
  );
}

/* ------------------------------------------------------------------ */
export function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-6">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-3 text-sm text-[var(--muted)]">
        <a className="text-[var(--primary)]" href="#/">Back to the start</a>.
      </p>
    </div>
  );
}
