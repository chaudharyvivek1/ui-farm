import * as React from 'react';
import { createRoot } from 'react-dom/client';

import { components } from '@/lib/registry';

import { Landing, ComponentsIndex, ComponentPage, DocsPage, NotFound } from './pages';
import { useTheme } from './ui';
import meta from './generated/meta.json';

type Route =
  | { name: 'home' }
  | { name: 'components' }
  | { name: 'component'; slug: string }
  | { name: 'docs'; doc?: string }
  | { name: 'notfound' };

function parseHash(): Route {
  const raw = window.location.hash.replace(/^#\/?/, '').replace(/\/$/, '');
  if (!raw) return { name: 'home' };
  const [head, tail] = raw.split('/');
  if (head === 'components') return { name: 'components' };
  if (head === 'component' && tail) return { name: 'component', slug: decodeURIComponent(tail) };
  if (head === 'docs') return { name: 'docs', doc: tail || undefined };
  return { name: 'notfound' };
}

function titleFor(route: Route): string {
  switch (route.name) {
    case 'components':
      return `Components · UI Farm`;
    case 'component': {
      const c = components.find((x) => x.slug === route.slug);
      return c ? `${c.name} · UI Farm` : 'Not found · UI Farm';
    }
    case 'docs':
      return `Docs · UI Farm`;
    case 'notfound':
      return 'Not found · UI Farm';
    default:
      return 'UI Farm — components you own for React, Next.js and Angular';
  }
}

const NAV = [
  { label: 'Components', href: '#/components', match: ['components', 'component'] },
  { label: 'Docs', href: '#/docs', match: ['docs'] },
  { label: 'Styling', href: '#/docs/styling', match: [] },
  { label: 'Theming', href: '#/docs/theming', match: [] },
];

function SiteHeader({ route }: { route: Route }) {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => setOpen(false), [route]);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/85 backdrop-blur-lg">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-6">
        <a href="#/" className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-lg bg-[var(--primary)] text-[13px] font-bold text-[var(--primary-foreground)] shadow-md shadow-[var(--primary)]/30">
            V
          </span>
          <span className="text-base font-bold tracking-tight">UI Farm</span>
          <span className="hidden rounded-full border border-[var(--border)] px-2 py-0.5 text-[11px] font-medium text-[var(--muted)] sm:inline">
            v0.3
          </span>
        </a>

        <nav className="hidden items-center gap-6 text-sm md:flex">
          {NAV.map((n) => {
            const active = n.match.includes(route.name);
            return (
              <a
                key={n.label}
                href={n.href}
                className={active ? 'font-medium text-[var(--foreground)]' : 'text-[var(--muted)] hover:text-[var(--foreground)]'}
              >
                {n.label}
              </a>
            );
          })}
          <a
            href="https://github.com/chaudharyvivek1/ui-farm"
            target="_blank"
            rel="noreferrer"
            className="text-[var(--muted)] hover:text-[var(--foreground)]"
          >
            GitHub ↗
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="grid size-9 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--foreground)] transition hover:-translate-y-0.5 hover:border-[var(--primary)]/40"
          >
            <span aria-hidden="true" className="text-sm">{theme === 'dark' ? '☀' : '◐'}</span>
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="Menu"
            className="grid size-9 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--foreground)] md:hidden"
          >
            <span aria-hidden="true">{open ? '×' : '☰'}</span>
          </button>
        </div>
      </div>

      {open ? (
        <nav className="border-t border-[var(--border)] px-5 py-3 md:hidden">
          <ul className="space-y-1 text-sm">
            {NAV.map((n) => (
              <li key={n.label}>
                <a className="block rounded-lg px-2 py-2 text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]" href={n.href}>
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <a className="block rounded-lg px-2 py-2 text-[var(--muted)]" href="https://github.com/chaudharyvivek1/ui-farm" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-[var(--border)] bg-[var(--surface)]/40">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid size-7 place-items-center rounded-lg bg-[var(--primary)] text-[12px] font-bold text-[var(--primary-foreground)]">V</span>
            <span className="font-bold tracking-tight">UI Farm</span>
          </div>
          <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-[var(--muted)]">
            Components you own: {meta.components} components, {meta.files.total} source files, 0 dependencies —
            for React, Next.js and Angular.
          </p>
        </div>
        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">Explore</p>
          <ul className="space-y-1.5 text-[13px] text-[var(--muted)]">
            <li><a className="hover:text-[var(--foreground)]" href="#/components">All components</a></li>
            <li><a className="hover:text-[var(--foreground)]" href="#/docs/start">Getting started</a></li>
            <li><a className="hover:text-[var(--foreground)]" href="#/docs/tokens">Design tokens</a></li>
            <li><a className="hover:text-[var(--foreground)]" href="#/docs/architecture">Architecture</a></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">This site</p>
          <p className="text-[13px] leading-relaxed text-[var(--muted)]">
            Built from{' '}
            <a className="text-[var(--primary)]" href="https://github.com/chaudharyvivek1/ui-farm" target="_blank" rel="noreferrer">
              this repository
            </a>{' '}
            at <code className="text-[var(--foreground)]">{meta.commit}</code>. The components, the live demos and
            the docs on this site are read from the checkout at build time — nothing here is a copy.
          </p>
        </div>
      </div>
      <div className="border-t border-[var(--border)] px-5 py-5 text-center text-[12px] text-[var(--muted)] sm:px-6">
        MIT licensed · built {meta.builtAt.slice(0, 10)}
      </div>
    </footer>
  );
}

function App() {
  const [route, setRoute] = React.useState<Route>(parseHash);

  React.useEffect(() => {
    const onHash = () => {
      setRoute(parseHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  React.useEffect(() => {
    document.title = titleFor(route);
  }, [route]);

  let page: React.ReactNode;
  switch (route.name) {
    case 'components':
      page = <ComponentsIndex />;
      break;
    case 'component':
      page = <ComponentPage slug={route.slug} />;
      break;
    case 'docs':
      page = <DocsPage doc={route.doc} />;
      break;
    case 'notfound':
      page = <NotFound />;
      break;
    default:
      page = <Landing />;
  }

  return (
    <>
      <SiteHeader route={route} />
      <main>{page}</main>
      <SiteFooter />
    </>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
