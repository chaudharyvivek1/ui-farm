/**
 * Derives the Studio control schema from each component's props type.
 *
 *   npm run studio:controls
 *
 * Reads components/ui/<slug>.tsx with the TypeScript compiler API, turns every
 * public prop into a Control (chapter 6 of the plan), applies the corrections
 * in lib/studio/overrides.ts, and writes lib/studio/controls.generated.ts.
 * The script prints how many overrides it applied so drift is visible.
 */
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const root = process.cwd();
const uiDir = path.join(root, 'components', 'ui');
const registryPath = path.join(root, 'lib', 'registry.ts');
const outPath = path.join(root, 'lib', 'studio', 'controls.generated.ts');

const registrySource = fs.readFileSync(registryPath, 'utf8');
const slugs = [...registrySource.matchAll(/slug:\s*'([a-z0-9-]+)'/g)].map((m) => m[1]);

/* ------------------------------------------------------------------ */
/* overrides                                                           */
/* ------------------------------------------------------------------ */
async function loadOverrides() {
  const file = path.join(root, 'lib', 'studio', 'overrides.ts');
  if (!fs.existsSync(file)) return {};
  const result = await build({
    entryPoints: [file],
    bundle: true,
    format: 'esm',
    write: false,
    platform: 'node',
    logLevel: 'silent',
  });
  const code = result.outputFiles[0].text;
  const mod = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);
  return mod.overrides ?? mod.default ?? {};
}

/* ------------------------------------------------------------------ */
/* classification                                                      */
/* ------------------------------------------------------------------ */
const SKIP = new Set(['className', 'style', 'children', 'ref', 'key']);

const GROUP_BY_NAME = {
  Style: ['variant', 'tone', 'appearance', 'color', 'accent', 'destructive'],
  Shape: ['radius', 'elevation', 'shadow', 'border', 'rounded'],
  Layout: [
    'size', 'width', 'height', 'orientation', 'align', 'justify', 'gap', 'padding', 'fullWidth',
    'sticky', 'stickyHeader', 'dense', 'density', 'collapsible', 'collapsed', 'wrap',
    'maxWidth', 'inset', 'spacing', 'side', 'position',
  ],
  Content: [
    'items', 'data', 'links', 'messages', 'options', 'steps', 'nodes', 'slides', 'files', 'plans',
    'features', 'label', 'placeholder', 'title', 'description', 'text', 'content', 'caption',
    'header', 'footer', 'quote', 'author', 'role', 'company', 'href', 'icon', 'value', 'badge',
    'subtitle', 'eyebrow', 'cta', 'actions', 'name', 'price', 'period', 'nodes', 'path', 'count',
    'columns',
  ],
  State: [
    'loading', 'disabled', 'invalid', 'open', 'checked', 'selected', 'active', 'error', 'empty',
    'collapsible', 'collapsed', 'defaultCollapsed', 'interactive', 'readOnly', 'required',
    'indeterminate', 'closable', 'dismissible', 'autoFocus', 'multiple', 'clearable',
    'defaultOpen', 'defaultChecked', 'defaultValue', 'defaultIndex', 'defaultPage',
  ],
};

function groupOf(name) {
  for (const [group, names] of Object.entries(GROUP_BY_NAME)) {
    if (names.includes(name)) return group;
  }
  return 'Content';
}

/** Known option sets keep the order a person would write them in. */
const CANONICAL = [
  ['none', 'xs', 'sm', 'md', 'lg', 'xl', 'full'],
  ['none', 'sm', 'md', 'lg', 'glow'],
  ['none', 'sm', 'md', 'lg', 'xl'],
  ['sm', 'md', 'lg'],
  ['primary', 'secondary', 'accent', 'danger', 'success', 'warning'],
];

function sortOptions(options) {
  if (!Array.isArray(options)) return options;
  for (const set of CANONICAL) {
    if (options.every((o) => set.includes(o))) {
      return [...options].sort((a, b) => set.indexOf(a) - set.indexOf(b));
    }
  }
  return options;
}

function humanize(name) {
  const spaced = name.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/[-_]/g, ' ');
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

function classify(type, checker) {
  const members = type.isUnion()
    ? type.types.filter((t) => !(t.flags & (ts.TypeFlags.Undefined | ts.TypeFlags.Null)))
    : [type];
  if (members.length === 0) return null;

  const stringLiterals = members.filter((t) => t.isStringLiteral()).map((t) => t.value);
  const numberLiterals = members.filter((t) => t.isNumberLiteral()).map((t) => t.value);
  const isBoolean = members.some((t) => (t.flags & ts.TypeFlags.Boolean) !== 0 || t.flags === ts.TypeFlags.BooleanLiteral);
  const isNumber = members.some((t) => (t.flags & ts.TypeFlags.Number) !== 0);
  const isString = members.some((t) => (t.flags & ts.TypeFlags.String) !== 0);
  const isObject = members.some((t) => (t.flags & ts.TypeFlags.Object) !== 0);

  const allBoolean = members.every(
    (t) => (t.flags & ts.TypeFlags.Boolean) !== 0 || t.flags === ts.TypeFlags.BooleanLiteral,
  );
  if (allBoolean) return { kind: 'switch' };

  if (stringLiterals.length === members.length && stringLiterals.length > 0) {
    return {
      kind: stringLiterals.length <= 4 ? 'segmented' : 'select',
      options: stringLiterals,
    };
  }
  if (numberLiterals.length === members.length && numberLiterals.length > 0) {
    return { kind: 'segmented', options: numberLiterals };
  }
  if (stringLiterals.length > 0 && isNumber && members.length === stringLiterals.length + 1) {
    // e.g. Radius | number: the named options plus a free number.
    return { kind: stringLiterals.length <= 4 ? 'segmented' : 'select', options: stringLiterals };
  }
  if (stringLiterals.length > 0 && isString) return { kind: 'text' };
  if (isBoolean && members.length === 1) return { kind: 'switch' };
  if (isNumber && members.length === 1) return { kind: 'number' };
  if (isString && members.length === 1) return { kind: 'text' };

  if (members.length === 1) {
    const t = members[0];
    if (t.getCallSignatures().length > 0) return null; // a callback: not configurable
    if (checker.isArrayType(t)) return { kind: 'json' };
    const name = t.symbol?.getName?.() ?? '';
    if (name === 'ReactNode' || name === 'ReactElement' || name === 'React.ReactNode') return null;
    if (isObject) return { kind: 'json' };
  }
  return null;
}

/* ------------------------------------------------------------------ */
/* main                                                                */
/* ------------------------------------------------------------------ */
async function main() {
  const overrides = await loadOverrides();
  const configFile = ts.readConfigFile(path.join(root, 'tsconfig.json'), ts.sys.readFile);
  const parsed = ts.parseJsonConfigFileContent(configFile.config, ts.sys, root);
  const program = ts.createProgram(parsed.fileNames, parsed.options);
  const checker = program.getTypeChecker();

  const out = {};
  let overrideCount = 0;
  let controlCount = 0;

  for (const slug of slugs) {
    const file = path.join(uiDir, `${slug}.tsx`);
    if (!fs.existsSync(file)) continue;
    const sourceFile = program.getSourceFile(file);
    if (!sourceFile) continue;

    const pascal = slug
      .split('-')
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join('');

    let fnNode = null;
    sourceFile.forEachChild((node) => {
      if (ts.isFunctionDeclaration(node) && node.name && node.name.text === pascal) fnNode = node;
    });
    if (!fnNode) {
      sourceFile.forEachChild((node) => {
        if (!fnNode && ts.isFunctionDeclaration(node) && node.name && /^[A-Z]/.test(node.name.text) && node.parameters.length > 0) {
          const paramType = node.parameters[0].type;
          if (paramType && /Props/.test(paramType.getText())) fnNode = node;
        }
      });
    }
    if (!fnNode) {
      console.warn(`  ! ${slug}: no exported component function found`);
      continue;
    }

    const signature = checker.getSignatureFromDeclaration(fnNode);
    const param = signature?.parameters?.[0];
    if (!param) continue;
    const paramType = checker.getTypeOfSymbolAtLocation(param, fnNode);

    const controls = [];
    for (const prop of paramType.getProperties()) {
      const name = prop.getName();
      if (SKIP.has(name)) continue;
      const declaredHere = prop.declarations?.some((d) => d.getSourceFile() === sourceFile);
      if (!declaredHere) continue;

      const type = checker.getTypeOfSymbolAtLocation(prop, fnNode);
      const kind = classify(type, checker);
      if (!kind) continue;

      const docs = ts.displayPartsToString(prop.getDocumentationComment(checker)).replace(/\s+/g, ' ').trim();
      const tags = prop.getJsDocTags(checker);
      const tagValue = (tag) => tags.find((t) => t.name === tag)?.text?.map((p) => p.text).join(' ').trim();

      const control = {
        prop: name,
        label: tagValue('label') || humanize(name),
        kind: kind.kind,
        ...(kind.options ? { options: sortOptions(kind.options) } : {}),
        ...(tagValue('min') ? { min: Number(tagValue('min')) } : {}),
        ...(tagValue('max') ? { max: Number(tagValue('max')) } : {}),
        ...(tagValue('step') ? { step: Number(tagValue('step')) } : {}),
        ...(docs ? { hint: docs } : {}),
        group: groupOf(name),
      };

      const override = overrides[`${slug}.${name}`];
      if (override) {
        overrideCount += 1;
        if (override.hide) continue;
        Object.assign(control, override, override.hide ? {} : {});
        delete control.hide;
      }
      if (control.kind === 'number' && control.min === undefined && control.max !== undefined) {
        control.min = 0;
      }
      controls.push(control);
    }

    const order = ['Style', 'Shape', 'Layout', 'Content', 'State'];
    controls.sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group));
    out[slug] = controls;
    controlCount += controls.length;
  }

  const header = `/**
 * Generated by scripts/gen-controls.mjs — do not edit by hand.
 *
 * One Control[] per component, derived from its props type. Corrections live
 * in lib/studio/overrides.ts (keyed \`slug.prop\`), then run
 * \`npm run studio:controls\` again.
 */
import type { Control } from './schema';

export const controls: Record<string, Control[]> = `;

  fs.writeFileSync(outPath, header + JSON.stringify(out, null, 2) + ';\n', 'utf8');
  console.log(
    `[ui-farm] controls for ${Object.keys(out).length} components, ${controlCount} controls, ${overrideCount} overrides applied`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
