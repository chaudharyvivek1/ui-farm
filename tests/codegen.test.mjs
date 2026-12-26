/**
 * Unit tests for the Studio's pure functions: serializeProps, buildUsage,
 * bakeDefaults and the URL-hash codec. Run with `npm test`.
 *
 * The sources are TypeScript, so esbuild strips the types first — the same
 * way scripts/build-snippets.mjs generates the JavaScript variants.
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { build } from 'esbuild';

async function load(entry) {
  const result = await build({
    entryPoints: [entry],
    bundle: true,
    format: 'esm',
    write: false,
    platform: 'node',
    logLevel: 'silent',
  });
  const code = result.outputFiles[0].text;
  return import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);
}

const codegen = await load('lib/studio/codegen.ts');
const presets = await load('lib/studio/presets.ts');

const buttonSource = `export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  className = '',
  ...props
}: ButtonProps) {
  return <button />;
}`;

test('serializeProps writes strings as attributes and numbers as expressions', () => {
  const out = codegen.serializeProps({ size: 'lg', width: 280, loading: true });
  assert.match(out, /size="lg"/);
  assert.match(out, /width=\{280\}/);
  assert.match(out, /loading=\{true\}/);
});

test('serializeProps drops undefined and writes objects as JSON', () => {
  const out = codegen.serializeProps({ items: [{ label: 'Home' }], variant: undefined });
  assert.match(out, /items=\{\[/);
  assert.doesNotMatch(out, /variant/);
});

test('buildUsage writes the import line and the component', () => {
  const usage = codegen.buildUsage(
    { slug: 'button', name: 'Button', exports: ['Button'], childrenLabel: 'Click me' },
    { variant: 'outline', size: 'lg' },
  );
  assert.match(usage, /import \{ Button \} from '@\/components\/ui\/button';/);
  assert.match(usage, /<Button/);
  assert.match(usage, /variant="outline"/);
  assert.match(usage, /Click me/);
});

test('buildUsage self-closes a component with no children', () => {
  const usage = codegen.buildUsage(
    { slug: 'badge', name: 'Badge', exports: ['Badge'] },
    { variant: 'success' },
  );
  assert.match(usage, /\/>/);
  assert.doesNotMatch(usage, /<\/Badge>/);
});

test('bakeDefaults rewrites a default in the destructuring block only', () => {
  const baked = codegen.bakeDefaults(buttonSource, { size: 'lg' });
  assert.match(baked, /size = 'lg'/);
  assert.match(baked, /variant = 'primary'/);
});

test('bakeDefaults leaves a prop with no default alone', () => {
  const baked = codegen.bakeDefaults(buttonSource, { variant: 'ghost' });
  assert.match(baked, /variant = 'ghost'/);
  assert.equal(codegen.bakedProps(buttonSource, { tone: 'danger' }).length, 0);
});

test('bakeDefaults never touches text outside the parameter block', () => {
  const baked = codegen.bakeDefaults(buttonSource, { size: 'lg' });
  assert.match(baked, /return <button \/>;/);
});

test('bakedProps reports only the props that have a default', () => {
  const baked = codegen.bakedProps(buttonSource, { size: 'lg', tone: 'danger' });
  assert.deepEqual(baked, ['size']);
});

test('encodeConfig and decodeConfig round-trip', () => {
  const config = { props: { size: 'lg', width: 280 }, preset: 'admin', viewport: 768, theme: 'light', rtl: true };
  const encoded = presets.encodeConfig(config);
  assert.deepEqual(presets.decodeConfig(`#cfg=${encoded}`), config);
});

test('decodeConfig returns null for junk', () => {
  assert.equal(presets.decodeConfig('#cfg=not-json'), null);
  assert.equal(presets.decodeConfig(''), null);
});

test('savePreset caps the list at 20 and replaces by name', () => {
  const store = new Map();
  const storage = {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => store.set(key, value),
  };
  for (let i = 0; i < 25; i += 1) presets.savePreset(storage, `p${i}`, { size: 'sm' }, i);
  let list = presets.readPresets(storage);
  assert.equal(list.length, 20);
  assert.equal(list[0].name, 'p24');

  list = presets.savePreset(storage, 'p24', { size: 'lg' }, 100);
  assert.equal(presets.readPresets(storage).filter((p) => p.name === 'p24').length, 1);

  list = presets.deletePreset(storage, 'p24');
  assert.equal(list.some((p) => p.name === 'p24'), false);
});
