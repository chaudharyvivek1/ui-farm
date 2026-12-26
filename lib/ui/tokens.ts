/**
 * UI Farm — token scales.
 *
 * Every component prop that names a size, a corner, a shadow or a tone looks
 * its value up here. The names are a public contract: components, the Studio,
 * the Angular files and every copied project depend on them.
 *
 * Numeric props become pixels; string props become token names, so a copied
 * component needs no Tailwind configuration — the tokens file is enough.
 */

export const radiusMap = {
  none: '0px',
  xs: 'var(--radius-xs)',
  sm: 'var(--radius-sm)',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  xl: 'var(--radius-xl)',
  full: '9999px',
} as const;

export const heightMap = { sm: '2rem', md: '2.5rem', lg: '3rem' } as const;

export const padMap = {
  none: '0',
  sm: '0.75rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
} as const;

export const gapMap = {
  none: '0',
  xs: '0.25rem',
  sm: '0.5rem',
  md: '0.75rem',
  lg: '1rem',
} as const;

export const elevationMap = {
  none: 'none',
  sm: 'var(--shadow-sm)',
  md: 'var(--shadow-md)',
  lg: 'var(--shadow-lg)',
  glow: 'var(--shadow-glow)',
} as const;

/** Tone names map to the CSS variable that holds the colour. */
export const toneMap = {
  neutral: '--surface',
  muted: '--surface-muted',
  primary: '--primary',
  secondary: '--secondary',
  accent: '--accent',
  danger: '--danger',
  success: '--success',
  warning: '--warning',
} as const;

export const alignMap = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
} as const;

export const justifyMap = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  between: 'justify-between',
} as const;

export type Radius = keyof typeof radiusMap;
export type Size = 'sm' | 'md' | 'lg';
export type Elevation = keyof typeof elevationMap;
export type Tone = keyof typeof toneMap;
export type Padding = keyof typeof padMap;
export type Gap = keyof typeof gapMap;
export type Align = keyof typeof alignMap;
export type Justify = keyof typeof justifyMap;

/** A number becomes pixels; a string is passed through as any CSS length. */
export const toPx = (value: number | string) =>
  typeof value === 'number' ? `${value}px` : value;

/** Resolve a radius prop: a token name, a number of pixels, or any CSS length. */
export const radiusOf = (value: Radius | number | string = 'md') =>
  typeof value === 'number' ? `${value}px` : (radiusMap[value as Radius] ?? value);

/** Resolve a padding prop: a token name, a number of pixels, or any CSS length. */
export const padOf = (value: Padding | number | string = 'md') =>
  typeof value === 'number' ? `${value}px` : (padMap[value as Padding] ?? value);

/** Resolve a gap prop: a token name, a number of pixels, or any CSS length. */
export const gapOf = (value: Gap | number | string = 'sm') =>
  typeof value === 'number' ? `${value}px` : (gapMap[value as Gap] ?? value);

/** Resolve an elevation prop to a shadow value. */
export const elevationOf = (value: Elevation | string = 'sm') =>
  elevationMap[value as Elevation] ?? value;

/** The CSS variable a tone name resolves to. */
export const toneVar = (value: Tone | string = 'neutral') =>
  `var(${toneMap[value as Tone] ?? value})`;
