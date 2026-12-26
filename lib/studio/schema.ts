/**
 * UI Farm — the control schema.
 *
 * One description of a component's props, read by the docs table, the Studio
 * panel and the code generator. It is derived from the props type by
 * scripts/gen-controls.mjs and written to lib/studio/controls.generated.ts;
 * corrections go in lib/studio/overrides.ts, keyed by `slug.prop`.
 */

export type ControlKind =
  | 'select'
  | 'segmented'
  | 'switch'
  | 'number'
  | 'range'
  | 'color'
  | 'text'
  | 'textarea'
  | 'json'
  | 'slot'
  | 'readonly';

export type ControlGroup = 'Style' | 'Shape' | 'Layout' | 'Content' | 'State';

export type Control = {
  /** The prop this control writes. */
  prop: string;
  label: string;
  kind: ControlKind;
  /** Options for select and segmented. Values keep their real type. */
  options?: Array<string | number | boolean>;
  min?: number;
  max?: number;
  step?: number;
  /** One line under the control: what it changes. */
  hint?: string;
  /** Hide the control until another prop has a value. */
  showIf?: { prop: string; equals: unknown };
  /** Group in the panel: Style, Shape, Layout, Content, State. */
  group?: ControlGroup;
};

export type StudioSchema = {
  slug: string;
  controls: Control[];
  /** Props that are always present in generated code. */
  requiredProps?: string[];
  /** Named bundles, applied before individual props. */
  presets?: Record<string, Record<string, unknown>>;
  /** Starting data for json controls. */
  sample?: Record<string, unknown>;
};

/** The order groups appear in the panel. */
export const controlGroups: ControlGroup[] = ['Style', 'Shape', 'Layout', 'Content', 'State'];
