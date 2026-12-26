import type { Control } from './schema';

/**
 * Corrections to the generated control schema, keyed `slug.prop`.
 *
 * scripts/gen-controls.mjs derives one control per public prop from the props
 * type; anything the rules get wrong — a label, a group, a `showIf`, a tone
 * that should be a colour swatch — is fixed here and the generator prints how
 * many overrides it applied.
 */
export const overrides: Record<string, Partial<Control> & { hide?: boolean }> = {
  /* Foundation */
  'button.radius': { label: 'Corner', group: 'Shape' },
  'button.tone': {
    label: 'Tone',
    kind: 'color',
    group: 'Style',
    options: ['primary', 'secondary', 'accent', 'danger', 'success', 'warning'],
  },
  'card.radius': { label: 'Corner', group: 'Shape' },
  'card.padding': { label: 'Padding', group: 'Layout' },
  'card.elevation': { label: 'Shadow', group: 'Shape' },
  'card.tone': {
    label: 'Surface',
    kind: 'color',
    group: 'Style',
    options: ['surface', 'surface-muted', 'surface-raised', 'background'],
  },
  'input.radius': { label: 'Corner', group: 'Shape' },
  'input.size': { label: 'Size', group: 'Layout' },
};
