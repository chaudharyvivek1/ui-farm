#!/usr/bin/env node
/*
 * Builds the ui-farm website into assets/app.js + assets/app.css.
 *
 *   npm run build
 *
 * The site is built from the real ui-farm repository, not a copy of it:
 * the components, the live demos, the registry metadata and the markdown
 * docs are read from a checkout of github.com/chaudharyvivek1/ui-farm.
 * Point UIFARM_DIR at a local checkout to build against uncommitted work.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'site-src');
const GEN = path.join(SRC, 'generated');
// The site lives in ui-farm/docs, so the library is usually the checkout this
// file is in. Outside the repo (a standalone copy) it clones ui-farm instead.
const localRoot = path.resolve(ROOT, '..');
const UIFARM = process.env.UIFARM_DIR
  ? path.resolve(process.env.UIFARM_DIR)
  : fs.existsSync(path.join(localRoot, 'components', 'ui'))
    ? localRoot
    : path.join(ROOT, '.cache', 'ui-farm');
const REPO = process.env.UIFARM_REPO || 'https://github.com/chaudharyvivek1/ui-farm.git';

const log = (m) => console.log('  ' + m);
const read = (p) => fs.readFileSync(p, 'utf8');
const write = (p, s) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, s);
};

/* ------------------------------------------------------------------ */
/* 1. a checkout of ui-farm                                            */
/* ------------------------------------------------------------------ */
if (!fs.existsSync(path.join(UIFARM, 'components', 'ui'))) {
  fs.mkdirSync(path.dirname(UIFARM), { recursive: true });
  log(`cloning ${REPO}`);
  execFileSync('git', ['clone', '--depth', '1', REPO, UIFARM], { stdio: 'inherit' });
} else if (process.env.UIFARM_REFRESH !== '0' && UIFARM === path.join(ROOT, '.cache', 'ui-farm')) {
  spawnSync('git', ['-C', UIFARM, 'pull', '--ff-only'], { stdio: 'ignore' });
}
const commit = spawnSync('git', ['-C', UIFARM, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).stdout.trim();
log(`ui-farm @ ${commit || 'unknown'}`);

/* ------------------------------------------------------------------ */
/* 2. snippets: the three variants of every component                  */
/* ------------------------------------------------------------------ */
const uiDir = path.join(UIFARM, 'components', 'ui');
// the registry is the list of components (components/ui also holds helpers like field.tsx)
// one JSON file per component in registry/components; lib/registry.ts is built from them
const registryDir = path.join(UIFARM, 'registry', 'components');
const registryFiles = fs.readdirSync(registryDir).filter((f) => f.endsWith('.json'));
const slugs = registryFiles.map((f) => f.replace(/\.json$/, ''));
// each registry entry names its Angular file (tooltip ships a directive, not a component)
const angularFileOf = {};
for (const f of registryFiles) {
  const meta = JSON.parse(read(path.join(registryDir, f)));
  angularFileOf[meta.slug] = meta.angularFile || `${meta.slug}.component.ts`;
}

const snippets = {};
for (const slug of slugs) {
  const tsx = read(path.join(uiDir, `${slug}.tsx`));
  const jsxPath = path.join(UIFARM, 'lib', 'generated', 'js', `${slug}.jsx`);
  const angularName = angularFileOf[slug] || `${slug}.component.ts`;
  const angularPath = path.join(UIFARM, 'registry', 'angular', angularName);
  snippets[slug] = {
    tsx,
    jsx: fs.existsSync(jsxPath) ? read(jsxPath) : null,
    angular: fs.existsSync(angularPath) ? read(angularPath) : null,
    tsxFile: `components/ui/${slug}.tsx`,
    jsxFile: `lib/generated/js/${slug}.jsx`,
    angularFile: `registry/angular/${angularName}`,
  };
}
write(path.join(GEN, 'snippets.json'), JSON.stringify(snippets));

/* ------------------------------------------------------------------ */
/* 3. docs: the repository's markdown, rendered by the site            */
/* ------------------------------------------------------------------ */
const mdFiles = {
  readme: 'README.md',
  architecture: 'docs/ARCHITECTURE.md',
  adding: 'docs/ADDING-A-COMPONENT.md',
  theming: 'docs/THEMING.md',
  studio: 'docs/STUDIO.md',
  ejs: 'registry/ejs/README.md',
  changelog: 'CHANGELOG.md',
};
const docs = {};
for (const [key, rel] of Object.entries(mdFiles)) {
  const p = path.join(UIFARM, rel);
  docs[key] = fs.existsSync(p) ? read(p) : '';
}
write(path.join(GEN, 'docs.json'), JSON.stringify(docs));

/* ------------------------------------------------------------------ */
/* 4. design tokens, parsed out of globals.css                         */
/* ------------------------------------------------------------------ */
const globals = read(path.join(UIFARM, 'app', 'globals.css'));
const block = (selector) => {
  const i = globals.indexOf(selector);
  if (i === -1) return '';
  const start = globals.indexOf('{', i);
  const end = globals.indexOf('}', start);
  return globals.slice(start + 1, end);
};
const parseTokens = (css) =>
  [...css.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/gi)].map((m) => ({ name: m[1], value: m[2].trim() }));
const tokens = { dark: parseTokens(block(':root')), light: parseTokens(block('[data-theme="light"]')) };
write(path.join(GEN, 'tokens.json'), JSON.stringify(tokens));

/* ------------------------------------------------------------------ */
/* 5. counts + provenance for the page                                 */
/* ------------------------------------------------------------------ */
const exists = (p) => fs.existsSync(p);
const meta = {
  commit,
  builtAt: new Date().toISOString(),
  components: slugs.length,
  files: {
    tsx: slugs.filter((s) => exists(path.join(uiDir, `${s}.tsx`))).length,
    jsx: slugs.filter((s) => exists(path.join(UIFARM, 'lib', 'generated', 'js', `${s}.jsx`))).length,
    angular: slugs.filter((s) => exists(path.join(UIFARM, 'registry', 'angular', angularFileOf[s] || `${s}.component.ts`))).length,
  },
  ejs:
    (exists(path.join(UIFARM, 'registry', 'ejs', 'layout.ejs')) ? 1 : 0) +
    (exists(path.join(UIFARM, 'registry', 'ejs', 'partials'))
      ? fs.readdirSync(path.join(UIFARM, 'registry', 'ejs', 'partials')).filter((f) => f.endsWith('.ejs')).length
      : 0),
  categories: [...new Set(slugs)].length,
};
meta.files.total = meta.files.tsx + meta.files.jsx + meta.files.angular;
write(path.join(GEN, 'meta.json'), JSON.stringify(meta));
log(`${meta.components} components · ${meta.files.total} source files (${meta.files.tsx} tsx, ${meta.files.jsx} jsx, ${meta.files.angular} angular) · ${meta.ejs} ejs partials`);

/* ------------------------------------------------------------------ */
/* 6. JavaScript bundle: React + the real components + this site       */
/* ------------------------------------------------------------------ */
const bundle = await esbuild.build({
  entryPoints: [path.join(SRC, 'main.tsx')],
  bundle: true,
  format: 'esm',
  target: ['es2022'],
  jsx: 'automatic',
  outfile: path.join(ROOT, 'assets', 'app.js'),
  alias: { '@': UIFARM },
  nodePaths: [path.join(ROOT, 'node_modules')],
  define: { 'process.env.NODE_ENV': '"production"' },
  minify: true,
  legalComments: 'none',
  logLevel: 'warning',
});
if (bundle.errors.length) process.exit(1);
const jsSize = fs.statSync(path.join(ROOT, 'assets', 'app.js')).size;
log(`assets/app.js  ${(jsSize / 1024).toFixed(0)} KB`);

/* ------------------------------------------------------------------ */
/* 7. CSS: ui-farm's own globals.css + Tailwind scanning the components */
/* ------------------------------------------------------------------ */
const rel = (p) => path.relative(SRC, p).split(path.sep).join('/');
const stripped = globals.replace(/@import\s+["']tailwindcss["'];?\s*/i, '');
const extra = fs.existsSync(path.join(SRC, 'extra.css')) ? read(path.join(SRC, 'extra.css')) : '';
const cssEntry = `@import "tailwindcss";
@source "${rel(path.join(UIFARM, 'components'))}";
@source "${rel(SRC)}";
@source "../index.html";

${stripped}

${extra}`;
const entryPath = path.join(SRC, 'site.generated.css');
write(entryPath, cssEntry);

const twBin = path.join(ROOT, 'node_modules', '.bin', 'tailwindcss');
execFileSync(twBin, ['-i', entryPath, '-o', path.join(ROOT, 'assets', 'app.css'), '--minify'], {
  stdio: 'inherit',
  cwd: ROOT,
});
const cssSize = fs.statSync(path.join(ROOT, 'assets', 'app.css')).size;
log(`assets/app.css ${(cssSize / 1024).toFixed(0)} KB`);
log('done — open index.html, or run npm run serve');
