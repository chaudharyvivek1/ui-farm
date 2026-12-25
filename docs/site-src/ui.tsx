import * as React from 'react';
import { marked } from 'marked';

/* ------------------------------------------------------------------ */
/* small shared pieces used by every page                              */
/* ------------------------------------------------------------------ */

export function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [copied, setCopied] = React.useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(text).then(
          () => {
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1400);
          },
          () => undefined,
        );
      }}
      className="rounded-md border border-[var(--border)] px-2.5 py-1 text-[11px] font-medium text-[var(--muted)] transition hover:border-[var(--primary)]/50 hover:text-[var(--foreground)]"
    >
      {copied ? 'Copied' : label}
    </button>
  );
}

export function CodeBlock({
  code,
  filename,
  maxHeight = 420,
}: {
  code: string;
  filename?: string;
  maxHeight?: number;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-2">
        <span className="truncate font-mono text-[11px] text-[var(--muted)]">{filename ?? 'code'}</span>
        <CopyButton text={code} />
      </div>
      <pre
        className="overflow-auto p-4 font-mono text-[12.5px] leading-relaxed text-[var(--foreground)]"
        style={{ maxHeight }}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function Tabs({
  tabs,
  active,
  onChange,
}: {
  tabs: { id: string; label: string }[];
  active: string;
  onChange: (id: string) => void;
}) {
  return (
    <div role="tablist" className="flex flex-wrap gap-1.5">
      {tabs.map((t) => {
        const on = t.id === active;
        return (
          <button
            key={t.id}
            role="tab"
            aria-selected={on}
            type="button"
            onClick={() => onChange(t.id)}
            className={[
              'rounded-lg border px-3 py-1.5 text-xs font-medium transition',
              on
                ? 'border-[var(--primary)]/50 bg-[var(--primary)]/10 text-[var(--foreground)]'
                : 'border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]',
            ].join(' ')}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  id,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  id?: string;
}) {
  return (
    <div id={id} className="mb-8 max-w-2xl scroll-mt-24">
      {eyebrow ? (
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      {lead ? <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted-foreground)]">{lead}</p> : null}
    </div>
  );
}

/* Markdown is rendered from the ui-farm repository's own docs/*.md files. */
export function Markdown({ source }: { source: string }) {
  const html = React.useMemo(() => {
    const out = marked.parse(source ?? '', { gfm: true, breaks: false, async: false });
    // docs/ is the site root here, so repo-relative links like docs/x.png still resolve
    return typeof out === 'string' ? out.replace(/(src|href)="docs\//g, '$1="./') : '';
  }, [source]);
  return <div className="md" dangerouslySetInnerHTML={{ __html: html }} />;
}

export function useTheme() {
  const [theme, setTheme] = React.useState<'dark' | 'light'>(() => {
    if (typeof document === 'undefined') return 'dark';
    return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  });
  React.useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem('ui-farm-theme', theme);
    } catch {
      /* private mode */
    }
  }, [theme]);
  return { theme, toggle: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')) };
}
