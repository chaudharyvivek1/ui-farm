'use client';

import * as React from 'react';

export type CodeTab = 'jsx' | 'source' | 'json';

export type CodeOutProps = {
  slug: string;
  usage: string;
  source: string;
  preset: string;
  /** Props bakeDefaults actually rewrote, for the note under the copy button. */
  baked: string[];
  /** Props that are not in the destructuring defaults: they go in the usage snippet. */
  unbaked: string[];
};

const TABS: { id: CodeTab; label: string; filename: string }[] = [
  { id: 'jsx', label: 'Usage (JSX)', filename: 'example.tsx' },
  { id: 'source', label: 'Source (TSX)', filename: '' },
  { id: 'json', label: 'Preset (JSON)', filename: 'preset.json' },
];

export function CodeOut({ slug, usage, source, preset, baked, unbaked }: CodeOutProps) {
  const [tab, setTab] = React.useState<CodeTab>('jsx');
  const [copied, setCopied] = React.useState<CodeTab | null>(null);

  const code = tab === 'jsx' ? usage : tab === 'source' ? source : preset;
  const filename =
    tab === 'source' ? `components/ui/${slug}.tsx` : TABS.find((t) => t.id === tab)!.filename;

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(tab);
      window.setTimeout(() => setCopied(null), 1600);
    } catch {
      setCopied(null);
    }
  }

  function download() {
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = tab === 'json' ? `${slug}.preset.json` : `${slug}.tsx`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex min-h-0 flex-col border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="flex flex-wrap items-center gap-1 border-b border-[var(--border)] px-3 py-2">
        <div role="tablist" aria-label="Code output" className="flex gap-1">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={[
                'rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
                tab === item.id
                  ? 'bg-[var(--surface-muted)] text-[var(--foreground)]'
                  : 'text-[var(--muted)] hover:text-[var(--foreground)]',
              ].join(' ')}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="ml-auto hidden font-mono text-[11px] text-[var(--muted)] sm:inline">
          {filename}
        </span>
        <button
          type="button"
          onClick={download}
          className="rounded-md border border-[var(--border)] px-2.5 py-1 text-[11px] text-[var(--muted)] hover:text-[var(--foreground)]"
        >
          Download
        </button>
        <button
          type="button"
          onClick={copy}
          className="rounded-md bg-[var(--primary)] px-2.5 py-1 text-[11px] font-medium text-[var(--primary-foreground)]"
        >
          {copied === tab ? 'Copied' : 'Copy'}
        </button>
      </div>

      {tab === 'source' ? (
        <p className="border-b border-[var(--border)] px-3 py-1.5 text-[11px] text-[var(--muted)]">
          {baked.length
            ? `Baked defaults: ${baked.join(', ')}.`
            : 'No prop with a default in the source was changed, so the file is the original.'}
          {unbaked.length ? ` Passed as props instead: ${unbaked.join(', ')}.` : ''}
        </p>
      ) : null}

      <pre className="max-h-72 overflow-auto p-3 font-mono text-[11px] leading-relaxed text-[var(--foreground)]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default CodeOut;
