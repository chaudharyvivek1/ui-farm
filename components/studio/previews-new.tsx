'use client';

import * as React from 'react';

import { Preview as BreadcrumbsPreview } from '@/components/site/demos/breadcrumbs';
import { Preview as ContainerPreview } from '@/components/site/demos/container';
import { Preview as FeatureGridPreview } from '@/components/site/demos/feature-grid';
import { Preview as FooterPreview } from '@/components/site/demos/footer';
import { Preview as HeroPreview } from '@/components/site/demos/hero';
import { Preview as NavbarPreview } from '@/components/site/demos/navbar';
import { Preview as PageHeaderPreview } from '@/components/site/demos/page-header';
import { Preview as PricingCardPreview } from '@/components/site/demos/pricing-card';
import { Preview as SidebarPreview } from '@/components/site/demos/sidebar';
import { Preview as TestimonialPreview } from '@/components/site/demos/testimonial';

import type { PreviewRender } from './previews';

/**
 * Studio previews for the 37 components added by the 63-component plan.
 * Each demo file exports `Preview(props)` beside its default `Demo`.
 */
export const newPreviews: Record<string, PreviewRender> = {
  'breadcrumbs': (p) => <BreadcrumbsPreview {...p} />,
  'container': (p) => <ContainerPreview {...p} />,
  'feature-grid': (p) => <FeatureGridPreview {...p} />,
  'footer': (p) => <FooterPreview {...p} />,
  'hero': (p) => <HeroPreview {...p} />,
  'navbar': (p) => <NavbarPreview {...p} />,
  'page-header': (p) => <PageHeaderPreview {...p} />,
  'pricing-card': (p) => <PricingCardPreview {...p} />,
  'sidebar': (p) => <SidebarPreview {...p} />,
  'testimonial': (p) => <TestimonialPreview {...p} />,
};
