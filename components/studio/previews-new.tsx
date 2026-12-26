'use client';

import * as React from 'react';

import { Preview as BreadcrumbsPreview } from '@/components/site/demos/breadcrumbs';
import { Preview as CarouselPreview } from '@/components/site/demos/carousel';
import { Preview as ChatBoxPreview } from '@/components/site/demos/chat-box';
import { Preview as ChatWidgetPreview } from '@/components/site/demos/chat-widget';
import { Preview as ComboboxPreview } from '@/components/site/demos/combobox';
import { Preview as CommandPalettePreview } from '@/components/site/demos/command-palette';
import { Preview as ContainerPreview } from '@/components/site/demos/container';
import { Preview as DatePickerPreview } from '@/components/site/demos/date-picker';
import { Preview as DescriptionListPreview } from '@/components/site/demos/description-list';
import { Preview as DrawerPreview } from '@/components/site/demos/drawer';
import { Preview as EmptyStatePreview } from '@/components/site/demos/empty-state';
import { Preview as FeatureGridPreview } from '@/components/site/demos/feature-grid';
import { Preview as FileUploadPreview } from '@/components/site/demos/file-upload';
import { Preview as FooterPreview } from '@/components/site/demos/footer';
import { Preview as HeroPreview } from '@/components/site/demos/hero';
import { Preview as LightboxPreview } from '@/components/site/demos/lightbox';
import { Preview as ListPreview } from '@/components/site/demos/list';
import { Preview as MessageBubblePreview } from '@/components/site/demos/message-bubble';
import { Preview as NavbarPreview } from '@/components/site/demos/navbar';
import { Preview as OtpInputPreview } from '@/components/site/demos/otp-input';
import { Preview as PageHeaderPreview } from '@/components/site/demos/page-header';
import { Preview as PaginationPreview } from '@/components/site/demos/pagination';
import { Preview as PopoverPreview } from '@/components/site/demos/popover';
import { Preview as PricingCardPreview } from '@/components/site/demos/pricing-card';
import { Preview as RadioGroupPreview } from '@/components/site/demos/radio-group';
import { Preview as RangeSliderPreview } from '@/components/site/demos/range-slider';
import { Preview as RatingPreview } from '@/components/site/demos/rating';
import { Preview as SidebarPreview } from '@/components/site/demos/sidebar';
import { Preview as SliderPreview } from '@/components/site/demos/slider';
import { Preview as SpinnerPreview } from '@/components/site/demos/spinner';
import { Preview as StatCardPreview } from '@/components/site/demos/stat-card';
import { Preview as StepperPreview } from '@/components/site/demos/stepper';
import { Preview as TagInputPreview } from '@/components/site/demos/tag-input';
import { Preview as TestimonialPreview } from '@/components/site/demos/testimonial';
import { Preview as TimelinePreview } from '@/components/site/demos/timeline';
import { Preview as ToastPreview } from '@/components/site/demos/toast';
import { Preview as TreeViewPreview } from '@/components/site/demos/tree-view';

import type { PreviewRender } from './previews';

/**
 * Studio previews for the 37 components added by the 63-component plan.
 * Each demo file exports `Preview(props)` beside its default `Demo`.
 */
export const newPreviews: Record<string, PreviewRender> = {
  'breadcrumbs': (p) => <BreadcrumbsPreview {...p} />,
  'carousel': (p) => <CarouselPreview {...p} />,
  'chat-box': (p) => <ChatBoxPreview {...p} />,
  'chat-widget': (p) => <ChatWidgetPreview {...p} />,
  'combobox': (p) => <ComboboxPreview {...p} />,
  'command-palette': (p) => <CommandPalettePreview {...p} />,
  'container': (p) => <ContainerPreview {...p} />,
  'date-picker': (p) => <DatePickerPreview {...p} />,
  'description-list': (p) => <DescriptionListPreview {...p} />,
  'drawer': (p) => <DrawerPreview {...p} />,
  'empty-state': (p) => <EmptyStatePreview {...p} />,
  'feature-grid': (p) => <FeatureGridPreview {...p} />,
  'file-upload': (p) => <FileUploadPreview {...p} />,
  'footer': (p) => <FooterPreview {...p} />,
  'hero': (p) => <HeroPreview {...p} />,
  'lightbox': (p) => <LightboxPreview {...p} />,
  'list': (p) => <ListPreview {...p} />,
  'message-bubble': (p) => <MessageBubblePreview {...p} />,
  'navbar': (p) => <NavbarPreview {...p} />,
  'otp-input': (p) => <OtpInputPreview {...p} />,
  'page-header': (p) => <PageHeaderPreview {...p} />,
  'pagination': (p) => <PaginationPreview {...p} />,
  'popover': (p) => <PopoverPreview {...p} />,
  'pricing-card': (p) => <PricingCardPreview {...p} />,
  'radio-group': (p) => <RadioGroupPreview {...p} />,
  'range-slider': (p) => <RangeSliderPreview {...p} />,
  'rating': (p) => <RatingPreview {...p} />,
  'sidebar': (p) => <SidebarPreview {...p} />,
  'slider': (p) => <SliderPreview {...p} />,
  'spinner': (p) => <SpinnerPreview {...p} />,
  'stat-card': (p) => <StatCardPreview {...p} />,
  'stepper': (p) => <StepperPreview {...p} />,
  'tag-input': (p) => <TagInputPreview {...p} />,
  'testimonial': (p) => <TestimonialPreview {...p} />,
  'timeline': (p) => <TimelinePreview {...p} />,
  'toast': (p) => <ToastPreview {...p} />,
  'tree-view': (p) => <TreeViewPreview {...p} />,
};
