/**
 * UI Farm — Studio sample data.
 *
 * The starting value for every `json` control, keyed `slug` then prop. The
 * docs examples and the Studio share this one source, so the data a visitor
 * sees in the panel is the same data the demo renders.
 *
 * Edit samples.json — this module only types it.
 */
import samplesJson from './samples.json';

export const samples: Record<string, Record<string, unknown>> = samplesJson as Record<
  string,
  Record<string, unknown>
>;

export default samples;
