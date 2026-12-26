import { Component, input } from '@angular/core';

const SIZE: Record<string, string> = {
  prose: 'max-w-2xl',
  content: 'max-w-4xl',
  page: 'max-w-6xl',
  wide: 'max-w-screen-2xl',
  full: 'max-w-none',
};
const GUTTER: Record<string, string> = { none: 'px-0', sm: 'px-4', md: 'px-6', lg: 'px-10' };
const PAD_Y: Record<string, string> = {
  none: 'py-0',
  sm: 'py-4',
  md: 'py-8',
  lg: 'py-12',
  xl: 'py-20',
};

/**
 * Width-constrained page column. Use `as` for the element: pass 'main',
 * 'section' or 'article'. The class string is computed from the scale props.
 */
@Component({
  selector: 'uif-container',
  standalone: true,
  template: `
    <div [class]="classes()" [style.max-width]="maxWidthValue()">
      <ng-content />
    </div>
  `,
})
export class ContainerComponent {
  readonly size = input<'prose' | 'content' | 'page' | 'wide' | 'full'>('page');
  /** Escape hatch: an exact max width. A number is pixels. */
  readonly maxWidth = input<number | string | undefined>(undefined);
  readonly gutter = input<'none' | 'sm' | 'md' | 'lg'>('md');
  readonly paddingY = input<'none' | 'sm' | 'md' | 'lg' | 'xl'>('none');
  readonly center = input(true);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  maxWidthValue(): string | null {
    const value = this.maxWidth();
    if (value === undefined) return null;
    return typeof value === 'number' ? `${value}px` : value;
  }

  classes(): string {
    return [
      'w-full',
      SIZE[this.size()],
      GUTTER[this.gutter()],
      PAD_Y[this.paddingY()],
      this.center() ? 'mx-auto' : '',
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' ');
  }
}
