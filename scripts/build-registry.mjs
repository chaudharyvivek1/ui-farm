/**
 * Builds lib/registry.ts from registry/components/<slug>.json.
 *
 *   npm run registry
 *
 * Each component has one JSON file: its name, category, summary, props table,
 * accessibility notes, exports, Studio presets and data shape. The registry
 * is the single place the sidebar, the index, the docs page, the Studio and
 * the static site read from — this script only turns the JSON into a typed
 * TypeScript module so the rest of the app can import it.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dir = path.join(root, 'registry', 'components');
const outPath = path.join(root, 'lib', 'registry.ts');

/** The order a page is built in: the catalog order from the plan. */
export const CATALOG_ORDER = [
  'button', 'badge', 'card', 'avatar', 'separator',
  'sidebar', 'navbar', 'footer', 'container', 'page-header', 'breadcrumbs',
  'input', 'textarea', 'select', 'switch', 'checkbox', 'label', 'text-input',
  'number-input', 'currency-input', 'phone-input', 'password-input',
  'slider', 'range-slider', 'combobox', 'radio-group', 'file-upload', 'otp-input',
  'date-picker', 'tag-input', 'rating',
  'alert', 'dialog', 'tooltip', 'progress', 'skeleton', 'toast', 'popover',
  'drawer', 'empty-state', 'spinner',
  'accordion', 'tabs', 'dropdown-menu', 'pagination', 'stepper', 'timeline',
  'command-palette',
  'table', 'data-table', 'stat-card', 'list', 'description-list', 'tree-view',
  'carousel', 'lightbox',
  'chat-box', 'message-bubble', 'chat-widget',
  'hero', 'pricing-card', 'feature-grid', 'testimonial',
];

export const CATEGORIES = [
  'Foundation', 'Layout', 'Forms', 'Feedback', 'Navigation', 'Data', 'Media', 'Chat', 'Marketing',
];

const REQUIRED = ['slug', 'name', 'category', 'summary', 'overview', 'whenToUse', 'exports', 'props', 'accessibility'];

function load() {
  const files = fs.readdirSync(dir).filter((file) => file.endsWith('.json'));
  const entries = files.map((file) => {
    const data = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
    for (const field of REQUIRED) {
      if (data[field] === undefined) {
        throw new Error(`${file}: missing required field "${field}"`);
      }
    }
    if (!CATEGORIES.includes(data.category)) {
      throw new Error(`${file}: unknown category "${data.category}"`);
    }
    if (!data.angularFile) data.angularFile = `${data.slug}.component.ts`;
    if (!data.status) data.status = 'existing';
    return data;
  });

  const rank = (slug) => {
    const i = CATALOG_ORDER.indexOf(slug);
    return i === -1 ? CATALOG_ORDER.length : i;
  };
  return entries.sort((a, b) => rank(a.slug) - rank(b.slug) || a.slug.localeCompare(b.slug));
}

const HEADER = `/* ------------------------------------------------------------------
 * UI Farm — the component registry.
 *
 * GENERATED FILE. Each component's entry lives in
 * registry/components/<slug>.json; edit that file, then run
 * \`npm run registry\` to rebuild this module.
 *
 * The registry is the single source the sidebar, the index page, the docs
 * page, the Studio and the static site read from.
 * ------------------------------------------------------------------ */
`;

const TYPES = `
export type Category =
  | 'Foundation'
  | 'Layout'
  | 'Forms'
  | 'Feedback'
  | 'Navigation'
  | 'Data'
  | 'Media'
  | 'Chat'
  | 'Marketing';

/** 'new' marks a component added by the 63-component plan. */
export type ComponentStatus = 'existing' | 'new';

export type PropRow = {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
};

export type ComponentMeta = {
  slug: string;
  name: string;
  category: Category;
  /** One line, shown in the index and the sidebar. */
  summary: string;
  /** Short paragraph on the component page. */
  overview: string;
  /** Bullet list: when this component is the right choice. */
  whenToUse: string[];
  /** Set when the component needs 'use client' in the App Router. */
  client?: boolean;
  /** Angular file name inside registry/angular. */
  angularFile: string;
  /** Exported names to import. */
  exports: string[];
  props: PropRow[];
  accessibility: string[];
  notes?: string[];
  /** Where the component came from: the original 26, or the 63-component plan. */
  status?: ComponentStatus;
  /** Version the component first shipped in. */
  since?: string;
  /** TypeScript type of the collection a component renders, shown on its docs page. */
  dataShape?: string;
  /** Named prop bundles the Studio offers as one click. */
  presets?: Record<string, Record<string, unknown>>;
  /** Example children the Studio and the usage snippet show, when the component takes children. */
  childrenLabel?: string;
};
`;

const FOOTER = `
export const categories: Category[] = [
  'Foundation',
  'Layout',
  'Forms',
  'Feedback',
  'Navigation',
  'Data',
  'Media',
  'Chat',
  'Marketing',
];

export function getComponent(slug: string) {
  return components.find((component) => component.slug === slug);
}

export function getComponentsByCategory() {
  return categories
    .map((category) => ({
      category,
      items: components.filter((component) => component.category === category),
    }))
    .filter((group) => group.items.length > 0);
}

export const stats = {
  components: components.length,
  variants: components.length * 3,
  frameworks: 2,
  dependencies: 0,
};
`;

const entries = load();
const body = `\nexport const components: ComponentMeta[] = ${JSON.stringify(entries, null, 2)};\n`;

fs.writeFileSync(outPath, HEADER + TYPES + body + FOOTER, 'utf8');
console.log(`[ui-farm] registry: ${entries.length} components written to lib/registry.ts`);
