'use client';

import * as React from 'react';

import { Accordion, AccordionItem, type AccordionProps } from '@/components/ui/accordion';
import {
  Alert,
  AlertDescription,
  AlertTitle,
  type AlertProps,
} from '@/components/ui/alert';
import { Avatar, type AvatarProps } from '@/components/ui/avatar';
import { Badge, type BadgeProps } from '@/components/ui/badge';
import { Button, buttonStyles, type ButtonProps } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  type CardProps,
} from '@/components/ui/card';
import { Checkbox, type CheckboxProps } from '@/components/ui/checkbox';
import { CurrencyInput, type CurrencyInputProps } from '@/components/ui/currency-input';
import { DataTable, type DataTableProps } from '@/components/ui/data-table';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  type DialogProps,
} from '@/components/ui/dialog';
import { DropdownMenu, type DropdownMenuProps } from '@/components/ui/dropdown-menu';
import { Input, type InputProps } from '@/components/ui/input';
import { Label, type LabelProps } from '@/components/ui/label';
import { NumberInput, type NumberInputProps } from '@/components/ui/number-input';
import { PasswordInput, type PasswordInputProps } from '@/components/ui/password-input';
import { PhoneInput, type PhoneInputProps } from '@/components/ui/phone-input';
import { Progress, type ProgressProps } from '@/components/ui/progress';
import { Select, type SelectProps } from '@/components/ui/select';
import { Separator, type SeparatorProps } from '@/components/ui/separator';
import { Skeleton, type SkeletonProps } from '@/components/ui/skeleton';
import { Switch, type SwitchProps } from '@/components/ui/switch';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger, type TabsProps } from '@/components/ui/tabs';
import { Textarea, type TextareaProps } from '@/components/ui/textarea';
import { TextInput, type TextInputProps } from '@/components/ui/text-input';
import { Tooltip, type TooltipProps } from '@/components/ui/tooltip';

import { newPreviews } from './previews-new';

export type PreviewRender = (props: Record<string, unknown>) => React.ReactNode;

const previews: Record<string, PreviewRender> = {
  button: (p) => <Button {...(p as ButtonProps)}>Button</Button>,

  badge: (p) => <Badge {...(p as BadgeProps)}>Active</Badge>,

  card: (p) => (
    <Card {...(p as CardProps)}>
      <CardHeader>
        <CardTitle>Orbit ERP</CardTitle>
        <CardDescription>Inventory, payroll and reporting in one place.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-[var(--muted-foreground)]">
          Every part is a prop, so the same file serves a tile and a panel.
        </p>
      </CardContent>
      <CardFooter>
        <Button size="sm">Open module</Button>
      </CardFooter>
    </Card>
  ),

  alert: (p) => (
    <Alert {...(p as AlertProps)}>
      <AlertTitle>Trial ends in 3 days</AlertTitle>
      <AlertDescription>Add a payment method to keep the workspace active.</AlertDescription>
    </Alert>
  ),

  avatar: (p) => <Avatar name="Vivek Chaudhary" {...(p as AvatarProps)} />,

  separator: (p) => <Separator {...(p as SeparatorProps)} />,

  input: (p) => <Input {...(p as InputProps)} placeholder="you@company.com" />,

  textarea: (p) => <Textarea {...(p as TextareaProps)} placeholder="Tell us about your team" />,

  select: (p) => <Select {...(p as SelectProps)} placeholder="Choose a plan" />,

  switch: (p) => <Switch {...(p as SwitchProps)} />,

  checkbox: (p) => <Checkbox {...(p as CheckboxProps)} />,

  label: (p) => <Label {...(p as LabelProps)}>Work email</Label>,

  accordion: (p) => (
    <Accordion {...(p as AccordionProps)}>
      <AccordionItem title="What is included?" value="included">
        Every component file, the tokens and the Studio.
      </AccordionItem>
      <AccordionItem title="Is there a package to install?" value="package">
        No — you copy the file and own it from that moment.
      </AccordionItem>
      <AccordionItem title="Does it work in Angular?" value="angular">
        Yes, the Angular variant ships beside the React one.
      </AccordionItem>
    </Accordion>
  ),

  tabs: (p) => (
    <Tabs {...({ defaultValue: 'overview', ...p } as unknown as TabsProps)}>
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <p className="text-sm text-[var(--muted-foreground)]">A short summary of the workspace.</p>
      </TabsContent>
      <TabsContent value="activity">
        <p className="text-sm text-[var(--muted-foreground)]">Recent changes by your team.</p>
      </TabsContent>
      <TabsContent value="settings">
        <p className="text-sm text-[var(--muted-foreground)]">Name, plan and access.</p>
      </TabsContent>
    </Tabs>
  ),

  dialog: (p) => (
    <Dialog {...(p as unknown as DialogProps)}>
      <DialogTrigger className={buttonStyles('danger', 'md')}>Delete workspace</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete this workspace?</DialogTitle>
          <DialogDescription>
            Invoices, customers and settings are removed for good. This cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose className={buttonStyles('outline', 'sm')}>Cancel</DialogClose>
          <DialogClose className={buttonStyles('danger', 'sm')}>Delete workspace</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),

  tooltip: (p) => (
    <Tooltip {...({ label: 'Copy the invite link', ...p } as unknown as TooltipProps)}>
      <Button variant="outline">Share</Button>
    </Tooltip>
  ),

  table: () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Client</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>INV-2041</TableCell>
          <TableCell>Meridian Retail</TableCell>
          <TableCell className="text-right">₹1,24,000</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>INV-2042</TableCell>
          <TableCell>Kavya Textiles</TableCell>
          <TableCell className="text-right">₹86,500</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),

  progress: (p) => <Progress {...({ value: 60, ...p } as unknown as ProgressProps)} />,

  skeleton: (p) => <Skeleton {...(p as SkeletonProps)} />,

  'text-input': (p) => <TextInput {...(p as TextInputProps)} />,

  'number-input': (p) => <NumberInput {...(p as NumberInputProps)} />,

  'currency-input': (p) => <CurrencyInput {...(p as CurrencyInputProps)} />,

  'phone-input': (p) => <PhoneInput {...(p as PhoneInputProps)} />,

  'password-input': (p) => <PasswordInput {...(p as PasswordInputProps)} />,

  'dropdown-menu': (p) => (
    <DropdownMenu
      {...({ trigger: <Button variant="outline">Actions</Button>, ...p } as unknown as DropdownMenuProps)}
    />
  ),

  'data-table': (p) => (
    <DataTable {...({ rowKey: 'id', ...p } as unknown as DataTableProps<Record<string, unknown>>)} />
  ),

  ...newPreviews,
};

export type PreviewProps = { slug: string; props: Record<string, unknown> };

export function Preview({ slug, props }: PreviewProps) {
  const render = previews[slug];
  if (!render) {
    return (
      <p className="text-sm text-[var(--muted)]">
        No live preview for this component yet — read the code tab for the full API.
      </p>
    );
  }
  return <>{render(props)}</>;
}

export default Preview;
