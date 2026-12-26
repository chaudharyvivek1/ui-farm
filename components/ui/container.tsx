import * as React from 'react';

import { cx, toPx } from '@/lib/ui/props';

export type ContainerSize = 'prose' | 'content' | 'page' | 'wide' | 'full';

export type ContainerGutter = 'none' | 'sm' | 'md' | 'lg';

export type ContainerPaddingY = 'none' | 'sm' | 'md' | 'lg' | 'xl';

export type ContainerProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Max width from the scale. */
  size?: ContainerSize;
  /** Escape hatch: an exact max width. A number is pixels. */
  maxWidth?: number | string;
  /** Horizontal padding: 0, 16, 24, 40 px. */
  gutter?: ContainerGutter;
  /** Vertical padding. */
  paddingY?: ContainerPaddingY;
  /** Centres the column with mx-auto. */
  center?: boolean;
  /** Render as main, section, article, … */
  as?: React.ElementType;
};

const sizeMap: Record<ContainerSize, string> = {
  prose: 'max-w-2xl',
  content: 'max-w-4xl',
  page: 'max-w-6xl',
  wide: 'max-w-screen-2xl',
  full: 'max-w-none',
};

const gutterMap: Record<ContainerGutter, string> = {
  none: 'px-0',
  sm: 'px-4',
  md: 'px-6',
  lg: 'px-10',
};

const padYMap: Record<ContainerPaddingY, string> = {
  none: 'py-0',
  sm: 'py-4',
  md: 'py-8',
  lg: 'py-12',
  xl: 'py-20',
};

export function Container({
  size = 'page',
  maxWidth,
  gutter = 'md',
  paddingY = 'none',
  center = true,
  as: Tag = 'div',
  className = '',
  style,
  ...props
}: ContainerProps) {
  return (
    <Tag
      className={cx(
        'w-full',
        sizeMap[size],
        gutterMap[gutter],
        padYMap[paddingY],
        center && 'mx-auto',
        className,
      )}
      style={maxWidth === undefined ? style : { maxWidth: toPx(maxWidth), ...style }}
      {...props}
    />
  );
}

export default Container;
