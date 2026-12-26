'use client';

import Link from 'next/link';
import * as React from 'react';

import { getComponentsByCategory } from '@/lib/registry';

export function StudioIndex() {
  const [query, setQuery] = React.useState('');
  const groups = getComponentsByCategory();
  const needle = query.trim().toLowerCase();
  const matches = (text: string) => !needle || text.toLowerCase().includes(needle);

  const total = groups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <div>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Studio</h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--muted-foreground)]">
            Every one of the {total} components, configurable from its props. Move a control, watch
            the preview, copy the code that already carries your choices.
          </p>
        </div>
        <label className="w-full max-w-xs">
          <span className="sr-only">Search components</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search components…"
            className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]/40"
          />
        </label>
      </header>

      <div className="mt-10 space-y-10">
        {groups.map((group) => {
          const items = group.items.filter(
            (component) =>
              matches(component.name) ||
              matches(component.slug) ||
              matches(component.summary),
          );
          if (!items.length) return null;
          return (
            <section key={group.category}>
              <div className="flex items-center gap-3">
                <h2 className="text-lg font-bold tracking-tight">{group.category}</h2>
                <span className="text-xs text-[var(--muted)]">{items.length}</span>
                <span className="h-px flex-1 bg-[var(--border)]" aria-hidden="true" />
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((component) => (
                  <Link
                    key={component.slug}
                    href={`/studio/${component.slug}`}
                    className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-all hover:-translate-y-0.5 hover:border-[var(--primary)]/40 hover:shadow-md"
                  >
                    <span className="font-semibold tracking-tight">{component.name}</span>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                      {component.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
        {groups.every(
          (group) =>
            !group.items.some(
              (component) =>
                matches(component.name) ||
                matches(component.slug) ||
                matches(component.summary),
            ),
        ) ? (
          <p className="text-sm text-[var(--muted)]">No component matches “{query}”.</p>
        ) : null}
      </div>
    </div>
  );
}

export default StudioIndex;
