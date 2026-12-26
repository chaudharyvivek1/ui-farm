/**
 * UI Farm — the props contract helpers.
 *
 * Three helpers appear in every component file:
 *
 *   cx(...)    join class strings, dropping falsy values
 *   vars({})   cast a record of CSS custom properties to a style object
 *   tokens     the scales a prop looks its value up in (re-exported)
 *
 * Import from '@/lib/ui/props' — never from a utility library. The library
 * ships with zero runtime dependencies on purpose.
 */
import type * as React from 'react';

/** Join class strings, dropping falsy values. */
export const cx = (...parts: Array<string | false | null | undefined>) =>
  parts.filter(Boolean).join(' ');

/** Cast a record of CSS custom properties to a style object. */
export const vars = (o: Record<string, string | number | undefined>) =>
  o as React.CSSProperties;

export {
  radiusMap,
  heightMap,
  padMap,
  gapMap,
  elevationMap,
  toneMap,
  alignMap,
  justifyMap,
  toPx,
  radiusOf,
  padOf,
  gapOf,
  elevationOf,
  toneVar,
} from './tokens';

export type {
  Radius,
  Size,
  Elevation,
  Tone,
  Padding,
  Gap,
  Align,
  Justify,
} from './tokens';
