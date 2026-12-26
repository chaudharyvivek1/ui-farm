/**
 * UI Farm — Studio code generation.
 *
 * Three outputs, one source of truth. All three are pure functions of the
 * effective props, which is why they can be unit-tested without a browser:
 *
 *   serializeProps  the props as JSX attributes
 *   buildUsage      the import line plus the component with your props
 *   bakeDefaults    the whole component file with your values as its defaults
 */
import type { ComponentMeta } from '@/lib/registry';

export type StudioMeta = Pick<ComponentMeta, 'slug' | 'name' | 'exports' | 'childrenLabel'>;

/** A value is written as a JSX expression unless it is a plain string. */
export function serializeProp(key: string, value: unknown, indent = 2): string {
  const pad = ' '.repeat(indent);
  if (typeof value === 'string') return `${key}="${value.replace(/"/g, '&quot;')}"`;
  if (typeof value === 'number' || typeof value === 'boolean') return `${key}={${value}}`;
  if (Array.isArray(value) && JSON.stringify(value).length < 48) {
    return `${key}={${JSON.stringify(value)}}`;
  }
  if (value !== null && typeof value === 'object') {
    const json = JSON.stringify(value, null, 2).replace(/\n/g, `\n${pad}`);
    return `${key}={${json}}`;
  }
  return `${key}={${String(value)}}`;
}

export function serializeProps(props: Record<string, unknown>, indent = 2): string {
  const pad = ' '.repeat(indent);
  return Object.entries(props)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => serializeProp(key, value, indent))
    .join(`\n${pad}`);
}

/** The import line plus the component with your props. */
export function buildUsage(meta: StudioMeta, props: Record<string, unknown>): string {
  const name = meta.exports[0] ?? meta.name.replace(/\s+/g, '');
  const attrs = serializeProps(props);
  const open = attrs ? `${name}\n  ${attrs}` : name;
  const children = meta.childrenLabel ? `\n  ${meta.childrenLabel}\n` : '';
  const body = meta.childrenLabel
    ? `<${open}>${children}</${name}>`
    : `<${open} />`;
  return `import { ${name} } from '@/components/ui/${meta.slug}';\n\nexport function Example() {\n  return (\n    ${body.split('\n').join('\n    ')}\n  );\n}\n`;
}

/** The prop object, for saving or sharing a preset. */
export function buildPresetJson(props: Record<string, unknown>): string {
  return JSON.stringify(props, null, 2);
}

/**
 * Find the parameter destructuring block of the main exported component.
 * Returns the [start, end] offsets of the block's contents, or null.
 */
export function findDestructuring(source: string): { start: number; end: number } | null {
  const match = /export\s+function\s+[A-Z][A-Za-z0-9_]*\s*(?:<[^>]*>)?\s*\(\s*\{/.exec(source);
  if (!match) return null;
  const start = match.index + match[0].length;
  let depth = 1;
  for (let i = start; i < source.length; i += 1) {
    if (source[i] === '{') depth += 1;
    else if (source[i] === '}') {
      depth -= 1;
      if (depth === 0) return { start, end: i };
    }
  }
  return null;
}

const literalFor = (value: unknown): string | null => {
  if (typeof value === 'string') return `'${value.replace(/'/g, "\\'")}'`;
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  return null;
};

/**
 * Rewrite the component's own default values, so the file you paste already
 * looks like what you configured. Only props that appear in the destructuring
 * defaults are baked; anything else is left for the usage snippet.
 */
export function bakeDefaults(source: string, props: Record<string, unknown>): string {
  const block = findDestructuring(source);
  if (!block) return source;
  let head = source.slice(0, block.start);
  const body = source.slice(block.start, block.end);
  const tail = source.slice(block.end);

  const rewritten = body.replace(
    /(\b([A-Za-z_$][\w$]*)\s*=\s*)([^,\n}]+)/g,
    (whole, prefix: string, key: string, current: string) => {
      if (!(key in props)) return whole;
      const literal = literalFor(props[key]);
      if (literal === null) return whole;
      if (current.trim() === literal) return whole;
      return `${prefix}${literal}`;
    },
  );

  return head + rewritten + tail;
}

/** The props a bake actually rewrote, for the note under the copy button. */
export function bakedProps(source: string, props: Record<string, unknown>): string[] {
  const block = findDestructuring(source);
  if (!block) return [];
  const body = source.slice(block.start, block.end);
  return Object.keys(props).filter((key) =>
    new RegExp(`\\b${key}\\s*=\\s*[^,\\n}]+`).test(body),
  );
}
