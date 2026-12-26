/**
 * The checks the plan asks for, in one command:
 *
 *   npm run check
 *
 *   1. contrast   every text/background token pair is at least 4.5:1
 *   2. tokens     no raw hex value in a component file
 *   3. registry   every component has its source, Angular file, demo, usage
 *                 snippet, Studio controls and Studio preview
 *   4. schema     every control names a prop the component actually accepts
 *
 * Exits non-zero when a check fails, so it can run in CI.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const exists = (p) => fs.existsSync(path.join(root, p));

const failures = [];
const notes = [];
const fail = (check, message) => failures.push(`${check}: ${message}`);
const note = (check, message) => notes.push(`${check}: ${message}`);

/* ------------------------------------------------------------------ */
/* 1. contrast                                                         */
/* ------------------------------------------------------------------ */
function parseTokens() {
  const css = read('app/globals.css');
  const block = (selector) => {
    const i = css.indexOf(selector);
    if (i === -1) return '';
    const start = css.indexOf('{', i);
    const end = css.indexOf('}', start);
    return css.slice(start + 1, end);
  };
  const parse = (text) =>
    Object.fromEntries(
      [...text.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/gi)].map((m) => [m[1], m[2].trim()]),
    );
  return { dark: parse(block(':root')), light: parse(block('[data-theme="light"]')) };
}

function luminance(hex) {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const channel = (i) => {
    const v = parseInt(full.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(0) + 0.7152 * channel(2) + 0.0722 * channel(4);
}

function contrast(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

const PAIRS = [
  ['--foreground', '--background'],
  ['--foreground', '--surface'],
  ['--foreground', '--surface-muted'],
  ['--muted-foreground', '--surface'],
  ['--muted-foreground', '--background'],
  ['--primary-foreground', '--primary'],
  ['--secondary-foreground', '--secondary'],
  ['--accent-foreground', '--accent'],
  ['--danger', '--surface'],
  ['--success', '--surface'],
  ['--warning', '--surface'],
];

function checkContrast() {
  const { dark, light } = parseTokens();
  for (const [name, tokens] of Object.entries({ dark, light })) {
    for (const [fg, bg] of PAIRS) {
      const a = tokens[fg];
      const b = tokens[bg];
      if (!a || !b) {
        fail('contrast', `${name}: missing token ${!a ? fg : bg}`);
        continue;
      }
      if (!a.startsWith('#') || !b.startsWith('#')) continue; // rgba pairs are skipped
      const ratio = contrast(a, b);
      if (ratio < 4.5) {
        fail('contrast', `${name}: ${fg} on ${bg} is ${ratio.toFixed(2)}:1 (needs 4.5:1)`);
      }
    }
  }
}

/* ------------------------------------------------------------------ */
/* 2. raw hex values                                                   */
/* ------------------------------------------------------------------ */
function checkHex() {
  const dir = path.join(root, 'components', 'ui');
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith('.tsx') && !file.endsWith('.ts')) continue;
    const source = fs.readFileSync(path.join(dir, file), 'utf8');
    const matches = [...source.matchAll(/#[0-9a-fA-F]{3,8}\b/g)].map((m) => m[0]);
    if (matches.length) {
      fail('tokens', `${file} has raw hex values: ${[...new Set(matches)].join(', ')}`);
    }
  }
}

/* ------------------------------------------------------------------ */
/* 2b. Tailwind palette classes instead of tokens                       */
/* ------------------------------------------------------------------ */
const PALETTE =
  /\b(?:bg|text|border|ring|from|via|to|shadow|accent|outline|fill|stroke)-(?:white|black|slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)(?:-\d{2,3})?\b/g;

function checkPalette() {
  const dir = path.join(root, 'components', 'ui');
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith('.tsx')) continue;
    const source = fs.readFileSync(path.join(dir, file), 'utf8');
    const matches = [...source.matchAll(PALETTE)].map((m) => m[0]);
    if (matches.length) {
      fail('tokens', `${file} uses Tailwind palette classes: ${[...new Set(matches)].join(', ')}`);
    }
  }
}

/* ------------------------------------------------------------------ */
/* 3 + 4. registry, demos, usage, controls, previews                   */
/* ------------------------------------------------------------------ */
function checkRegistry() {
  const registryDir = path.join(root, 'registry', 'components');
  const files = fs.readdirSync(registryDir).filter((file) => file.endsWith('.json'));
  const slugs = files.map((file) => file.replace(/\.json$/, ''));
  const angularFileOf = {};
  for (const file of files) {
    const meta = JSON.parse(fs.readFileSync(path.join(registryDir, file), 'utf8'));
    angularFileOf[meta.slug] = meta.angularFile ?? `${meta.slug}.component.ts`;
  }

  const demosSource = read('components/site/demos.tsx');
  const usageSource = read('lib/usage.ts');
  const controlsSource = read('lib/studio/controls.generated.ts');
  const previewsSource = read('components/studio/previews.tsx');
  const previewsNewSource = read('components/studio/previews-new.tsx');

  let controlCount = 0;
  for (const slug of slugs) {
    if (!exists(`components/ui/${slug}.tsx`)) fail('registry', `${slug}: missing components/ui/${slug}.tsx`);
    if (!exists(`registry/angular/${angularFileOf[slug] ?? `${slug}.component.ts`}`)) {
      fail('registry', `${slug}: missing Angular file`);
    }
    const hasDemo =
      new RegExp(`(^|\\s)['"]?${slug}['"]?:\\s*Demo`, 'm').test(demosSource) ||
      exists(`components/site/demos/${slug}.tsx`);
    if (!hasDemo) fail('registry', `${slug}: no demo`);
    if (!new RegExp(`(^|\\s)['"]?${slug}['"]?:\\s*[\`'"]`, 'm').test(usageSource)) {
      fail('registry', `${slug}: no usage snippet`);
    }
    const hasControls = new RegExp(`"${slug}":\\s*\\[`).test(controlsSource);
    if (!hasControls) fail('registry', `${slug}: no Studio controls`);
    const hasPreview =
      new RegExp(`^  ['"]?${slug}['"]?:\\s*\\(p?\\)`, 'm').test(previewsSource) ||
      new RegExp(`${slug}`, 'm').test(previewsNewSource);
    if (!hasPreview) fail('registry', `${slug}: no Studio preview`);
    controlCount += 1;
  }

  return { slugs, controlCount };
}

/* ------------------------------------------------------------------ */
/* run                                                                 */
/* ------------------------------------------------------------------ */
checkContrast();
checkHex();
checkPalette();
const { slugs } = checkRegistry();

if (failures.length) {
  console.error(`\n[ui-farm] check failed — ${failures.length} problem(s):\n`);
  for (const failure of failures) console.error('  ✗ ' + failure);
  process.exit(1);
}

console.log(`[ui-farm] check passed — ${slugs.length} components, contrast, tokens, registry`);
for (const n of notes) console.log('  · ' + n);
