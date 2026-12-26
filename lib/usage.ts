/** Short, copy-ready usage example for each component page. */
export const usage: Record<string, string> = {
  button: `import { Button } from '@/components/ui/button';

export function Actions() {
  return (
    <>
      <Button onClick={() => save()}>Save changes</Button>
      <Button variant="outline" size="sm">Cancel</Button>
      <Button variant="danger" loading={deleting}>Delete</Button>
    </>
  );
}`,

  badge: `import { Badge } from '@/components/ui/badge';

<Badge variant="success" dot>Active</Badge>
<Badge variant="warning">Pending</Badge>
<Badge variant="outline">Draft</Badge>`,

  card: `import {
  Card, CardHeader, CardTitle, CardDescription,
  CardContent, CardFooter,
} from '@/components/ui/card';

<Card interactive>
  <CardHeader>
    <CardTitle>Orbit ERP</CardTitle>
    <CardDescription>Inventory, payroll and reporting.</CardDescription>
  </CardHeader>
  <CardContent>{/* body */}</CardContent>
  <CardFooter>
    <Button size="sm">Open module</Button>
  </CardFooter>
</Card>`,

  alert: `import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

<Alert variant="warning">
  <AlertTitle>Trial ends in 3 days</AlertTitle>
  <AlertDescription>Add a payment method to keep the workspace active.</AlertDescription>
</Alert>`,

  avatar: `import { Avatar } from '@/components/ui/avatar';

<Avatar name="Vivek Chaudhary" status="online" />
<Avatar src="/team/priya.jpg" name="Priya Nair" size="lg" tone="accent" />`,

  separator: `import { Separator } from '@/components/ui/separator';

<Separator />
<Separator label="or" />
<Separator orientation="vertical" className="h-6" />`,

  input: `import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

<div className="space-y-2">
  <Label htmlFor="email" required>Work email</Label>
  <Input id="email" type="email" placeholder="you@company.com" />
  <p className="text-xs text-[var(--muted)]">We reply within a day.</p>
</div>`,

  textarea: `import { Textarea } from '@/components/ui/textarea';

<Textarea
  rows={5}
  placeholder="Tell us about the project…"
  onChange={(event) => setMessage(event.target.value)}
/>`,

  select: `import { Select } from '@/components/ui/select';

<Select
  placeholder="Choose a plan"
  options={[
    { label: 'Starter', value: 'starter' },
    { label: 'Growth', value: 'growth' },
    { label: 'Enterprise', value: 'enterprise' },
  ]}
  onChange={(event) => setPlan(event.target.value)}
/>`,

  switch: `import { Switch } from '@/components/ui/switch';

const [notify, setNotify] = useState(true);

<Switch
  checked={notify}
  onCheckedChange={setNotify}
  label="Email notifications"
  description="Daily digest at 09:00 IST."
/>`,

  checkbox: `import { Checkbox } from '@/components/ui/checkbox';

<Checkbox
  defaultChecked
  label="Include archived records"
  description="Adds rows hidden more than 90 days ago."
/>

// "select all" header
<Checkbox indeterminate label="Select all" />`,

  label: `import { Label } from '@/components/ui/label';

<Label htmlFor="gstin" required hint="15 characters">
  GSTIN
</Label>`,

  accordion: `import { Accordion, AccordionItem } from '@/components/ui/accordion';

<Accordion type="single" defaultValue="pricing">
  <AccordionItem value="pricing" title="How is pricing calculated?" subtitle="Per seat, per month">
    Plans are billed per active user, with volume pricing above 50 seats.
  </AccordionItem>
  <AccordionItem value="security" title="Where is data stored?">
    Data stays in the region you choose at sign-up.
  </AccordionItem>
</Accordion>`,

  tabs: `import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="billing">Billing</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
  <TabsContent value="billing">…</TabsContent>
</Tabs>`,

  dialog: `import {
  Dialog, DialogTrigger, DialogContent, DialogHeader,
  DialogTitle, DialogDescription, DialogFooter, DialogClose,
} from '@/components/ui/dialog';
import { buttonStyles } from '@/components/ui/button';

<Dialog>
  <DialogTrigger className={buttonStyles('danger')}>Delete workspace</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Delete this workspace?</DialogTitle>
      <DialogDescription>This cannot be undone.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose className={buttonStyles('outline', 'sm')}>Cancel</DialogClose>
      <DialogClose className={buttonStyles('danger', 'sm')}>Delete</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>`,

  tooltip: `import { Tooltip } from '@/components/ui/tooltip';

<Tooltip label="Delete project" side="top">
  <button type="button" aria-label="Delete project">…</button>
</Tooltip>`,

  table: `import {
  Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableCaption,
} from '@/components/ui/table';

<Table>
  <TableCaption>Invoices raised in October 2026.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Invoice</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {rows.map((row) => (
      <TableRow key={row.id}>
        <TableCell>{row.id}</TableCell>
        <TableCell className="text-right">{row.amount}</TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>`,

  progress: `import { Progress } from '@/components/ui/progress';

<Progress value={68} label="Storage used" showValue tone="accent" />`,

  skeleton: `import { Skeleton, SkeletonText } from '@/components/ui/skeleton';

<Skeleton variant="circle" />
<Skeleton variant="card" />
<SkeletonText lines={3} />`,

  'text-input': `import { TextInput } from '@/components/ui/text-input';

// letters only, first letter of each word capitalised
<TextInput
  label="Full name"
  allowed="alpha"
  transform="capitalize-words"
  onValueChange={setName}
  placeholder="vivek chaudhary"
/>

// digits only, capped at six, with a counter
<TextInput label="OTP" allowed="digits" maxLength={6} showCount />`,

  'number-input': `import { NumberInput } from '@/components/ui/number-input';

// integer field with steppers and bounds
<NumberInput label="Quantity" min={1} max={99} stepper onValueChange={setQty} />

// float field, two decimals, unit shown inside
<NumberInput label="Weight" decimals={2} suffix="kg" thousandSeparator />

// 1,24,000 while blurred, raw digits while typing
<NumberInput label="Units sold" thousandSeparator />`,

  'currency-input': `import { CurrencyInput } from '@/components/ui/currency-input';

<CurrencyInput label="Invoice amount" onValueChange={setAmount} />

// refunds can go negative
<CurrencyInput label="Adjustment" allowNegative />`,

  'phone-input': `import { PhoneInput } from '@/components/ui/phone-input';

<PhoneInput label="Mobile number" onValueChange={setPhone} />
// onValueChange receives "9876543210"`,

  'password-input': `import { PasswordInput } from '@/components/ui/password-input';

<PasswordInput
  label="Password"
  showStrength
  autoComplete="new-password"
  onValueChange={setPassword}
/>`,

  'dropdown-menu': `import { DropdownMenu } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

<DropdownMenu
  trigger={<Button variant="outline" size="sm">Options</Button>}
  sections={[
    {
      heading: 'Document',
      items: [
        { label: 'View', onClick: () => view() },
        { label: 'Duplicate', onClick: () => duplicate(), shortcut: '⌘D' },
      ],
    },
    {
      items: [
        { label: 'Archive', onClick: () => archive() },
        { label: 'Delete', onClick: () => remove(), danger: true, separatorBefore: true },
      ],
    },
  ]}
/>`,

  'data-table': `import { DataTable, type DataTableColumn } from '@/components/ui/data-table';

const columns: DataTableColumn<Invoice>[] = [
  { key: 'id', header: 'Invoice', sortable: true },
  { key: 'client', header: 'Client', sortable: true },
  { key: 'amount', header: 'Amount', type: 'currency', align: 'right', sortable: true },
  { key: 'due', header: 'Due', type: 'date', hideBelow: 'md' },
  { key: 'status', header: 'Status', type: 'badge', badgeTones: {
      Paid: 'success', Pending: 'warning', Overdue: 'danger',
  } },
];

<DataTable
  columns={columns}
  data={invoices}
  rowKey="id"
  caption="Invoices raised in October 2026."
  sortable
  pageSize={10}
  loading={isLoading}
  empty="No invoices yet."
  actions={[
    { label: 'View', onClick: (row) => open(row.id) },
    { label: 'Edit', onClick: (row) => edit(row.id) },
    { label: 'Delete', onClick: (row) => remove(row.id), danger: true },
  ]}
/>`,
  "feature-grid": "import { FeatureGrid } from '@/components/ui/feature-grid';\n\n<FeatureGrid\n  heading=\"Built for how Indian shops actually bill\"\n  subheading=\"Everything here is there because a retailer asked for it.\"\n  columns={3}\n  variant=\"default\"\n  gap=\"md\"\n  align=\"left\"\n  features={[\n    {\n      icon: <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" />,\n      title: 'GST invoices in seconds',\n      description: 'Pick a saved item, choose a rate and print.',\n      href: '/features/invoicing',\n    },\n    { title: 'UPI and card payments', description: 'Send a payment link on WhatsApp.' },\n    { title: 'Reports for your CA', description: 'GSTR-1 and TDS as one workbook.' },\n  ]}\n/>",
  "hero": "import { Hero } from '@/components/ui/hero';\nimport { Button } from '@/components/ui/button';\n\n<Hero\n  eyebrow=\"New \u00b7 GST-ready invoicing\"\n  title=\"Bill, collect and reconcile in one place\"\n  description=\"Send invoices on WhatsApp, take UPI payments, and close the month early.\"\n  primaryAction={<Button>Start a free trial</Button>}\n  secondaryAction={<Button variant=\"outline\">See how it works</Button>}\n  media={<img src=\"/hero-orbit.png\" alt=\"The Orbit Books dashboard\" />}\n  proof={<p className=\"text-sm text-[var(--muted)]\">Trusted by 4,200+ Indian retailers</p>}\n  align=\"left\"\n  mediaPosition=\"right\"\n  tone=\"gradient\"\n  size=\"md\"\n/>\n\n{/* Centred, text only */}\n<Hero title=\"One workspace for every client filing\" align=\"center\" mediaPosition=\"none\" size=\"lg\" />",
  "breadcrumbs": "import { Breadcrumbs } from '@/components/ui/breadcrumbs';\n\n<Breadcrumbs\n  items={[\n    { label: 'Dashboard', href: '/dashboard' },\n    { label: 'Clients', href: '/clients' },\n    { label: 'Meridian Retail', href: '/clients/meridian-retail' },\n    { label: 'INV-2041' },\n  ]}\n/>\n\n{/* A long trail collapses its middle to an ellipsis button */}\n<Breadcrumbs\n  maxItems={3}\n  separator=\"slash\"\n  size=\"md\"\n  items={[\n    { label: 'Dashboard', href: '/dashboard' },\n    { label: 'Clients', href: '/clients' },\n    { label: 'Meridian Retail', href: '/clients/meridian-retail' },\n    { label: 'Invoices', href: '/clients/meridian-retail/invoices' },\n    { label: 'INV-2041' },\n  ]}\n/>",
  "container": "import { Container } from '@/components/ui/container';\n\n<Container as=\"main\" size=\"page\" gutter=\"md\" paddingY=\"lg\">\n  <PageHeader title=\"Invoices\" description=\"Every bill raised this financial year.\" />\n  {/* page content */}\n</Container>\n\n{/* Long-form copy stops at the reading width */}\n<Container size=\"prose\" gutter=\"sm\">\n  <p>GSTR-1 is due on the 11th of the month after the return period.</p>\n</Container>\n\n{/* Escape hatch: an exact width beats the size scale */}\n<Container size=\"full\" maxWidth={960} gutter=\"lg\" paddingY=\"md\">\n  {/* dashboard */}\n</Container>",
  "footer": "import { Footer } from '@/components/ui/footer';\n\n<Footer\n  brand={\n    <div className=\"space-y-2\">\n      <p className=\"font-semibold text-[var(--foreground)]\">Orbit Books</p>\n      <p className=\"text-sm\">GST-ready billing for Indian retailers.</p>\n    </div>\n  }\n  columns={[\n    { heading: 'Product', links: [\n        { label: 'Invoicing', href: '/features/invoicing' },\n        { label: 'Payments', href: '/features/payments' },\n    ] },\n    { heading: 'Company', links: [\n        { label: 'About', href: '/about' },\n    ] },\n  ]}\n  columnCount={4}\n  gap=\"lg\"\n  bottom=\"\u00a9 2026 Meridian Retail Pvt Ltd\"\n  legal={[{ label: 'Privacy', href: '/privacy' }, { label: 'Terms', href: '/terms' }]}\n>\n  <NewsletterSignup />\n</Footer>",
  "navbar": "import { Navbar } from '@/components/ui/navbar';\nimport { Button } from '@/components/ui/button';\n\n<Navbar\n  brand={<span className=\"font-semibold\">Orbit Books</span>}\n  links={[\n    { label: 'Product', href: '/product' },\n    { label: 'Pricing', href: '/pricing' },\n    { label: 'Solutions', href: '/solutions', children: [\n        { label: 'Retail', href: '/solutions/retail' },\n        { label: 'Distributors', href: '/solutions/distributors' },\n    ] },\n    { label: 'Docs', href: '/docs' },\n  ]}\n  actions={<Button size=\"sm\">Start a free trial</Button>}\n  activeHref=\"/pricing\"\n  height={72}\n  blur\n  bordered={false}\n  elevation=\"sm\"\n  align=\"center\"\n  onNavigate={(link) => router.push(link.href)}\n/>",
  "page-header": "import { PageHeader } from '@/components/ui/page-header';\nimport { Button } from '@/components/ui/button';\n\n<PageHeader\n  title=\"Invoices\"\n  description=\"Every bill raised this financial year, newest first.\"\n  breadcrumbs={[\n    { label: 'Dashboard', href: '/dashboard' },\n    { label: 'Billing', href: '/billing' },\n    { label: 'Invoices' },\n  ]}\n  actions={\n    <>\n      <Button variant=\"outline\" size=\"sm\">Export</Button>\n      <Button size=\"sm\">New invoice</Button>\n    </>\n  }\n  divider\n  sticky\n>\n  <InvoiceFilters />\n</PageHeader>",
  "pricing-card": "import { PricingCard } from '@/components/ui/pricing-card';\nimport { Button } from '@/components/ui/button';\n\n<PricingCard\n  name=\"Growth\"\n  price=\"\u20b91,499\"\n  period=\"/month\"\n  originalPrice=\"\u20b91,999\"\n  description=\"For shops billing up to 500 invoices a month.\"\n  featured\n  badge=\"Most popular\"\n  features={[\n    { label: 'GST invoices and e-way bills', note: 'up to 500 a month' },\n    { label: 'UPI and card payment links' },\n    { label: 'Tally Prime sync' },\n    { label: 'Multi-branch reports', included: false },\n  ]}\n  cta={<Button>Start a 14-day trial</Button>}\n  footnote=\"Prices exclude GST.\"\n/>",
  "sidebar": "import { Sidebar } from '@/components/ui/sidebar';\n\n<Sidebar\n  collapsible\n  activeHref=\"/invoices\"\n  onNavigate={(item) => router.push(item.href ?? '/')}\n  header={<span className=\"font-semibold\">Meridian Retail</span>}\n  groups={[\n    {\n      label: 'Billing',\n      items: [\n        { id: 'invoices', label: 'Invoices', href: '/invoices', badge: 12 },\n        { id: 'payments', label: 'Payments', href: '/payments', badge: '3 new', badgeTone: 'accent' },\n      ],\n    },\n    {\n      label: 'Setup',\n      items: [\n        { id: 'gst', label: 'GST profile', href: '/settings/gst' },\n        { id: 'team', label: 'Team', href: '/settings/team', disabled: true },\n      ],\n    },\n  ]}\n  footer={<p className=\"px-2 text-xs text-[var(--muted)]\">v0.2.0</p>}\n/>",
  "testimonial": "import { Testimonial } from '@/components/ui/testimonial';\n\n<Testimonial\n  quote=\"We closed October's books on the 2nd instead of the 9th. The GST summary is ready before our CA asks for it.\"\n  author=\"Priya Nair\"\n  role=\"Finance Head\"\n  company=\"Meridian Retail\"\n  rating={5}\n  variant=\"card\"\n/>\n\n{/* Large centred quote, no card */}\n<Testimonial\n  quote=\"Moving 14 billing counters over took one afternoon, and every bill since has carried the right HSN code.\"\n  author=\"Rohit Sharma\"\n  role=\"Owner\"\n  company=\"Sharma Kirana Mart\"\n  variant=\"quote\"\n/>",
  "carousel": "import { Carousel } from '@/components/ui/carousel';\n\n<Carousel\n  label=\"Store highlights\"\n  aspect=\"video\"\n  showCounter\n  slides={[\n    { id: 'store-1', label: 'Meridian Retail, Indiranagar',\n      content: <img src=\"/stores/meridian-indiranagar.jpg\" alt=\"\" /> },\n    { id: 'store-2', label: 'Sharma Supermart, Baner',\n      content: <img src=\"/stores/sharma-baner.jpg\" alt=\"\" /> },\n    { id: 'store-3', label: 'Iyer Textiles, T. Nagar',\n      content: <img src=\"/stores/iyer-t-nagar.jpg\" alt=\"\" /> },\n  ]}\n/>\n\n<Carousel slides={slides} slidesPerView={1.5} gap=\"sm\" arrows={false} />",
  "chat-box": "import { ChatBox } from '@/components/ui/chat-box';\n\n<ChatBox\n  height={440}\n  radius=\"lg\"\n  me=\"me\"\n  typing\n  typingLabel=\"Priya is typing...\"\n  placeholder=\"Write a message\u2026\"\n  header={\n    <>\n      <Avatar name=\"Priya Nair\" size=\"sm\" />\n      <span className=\"min-w-0 flex-1\">\n        <span className=\"block truncate text-sm font-semibold\">Priya Nair</span>\n        <span className=\"block text-xs text-[var(--muted)]\">Accounts \u00b7 online</span>\n      </span>\n    </>\n  }\n  messages={messages}\n  onSend={(text) => setMessages((current) => [...current, {\n    id: `m-${current.length + 1}`, authorId: 'me', status: 'sent', time: '10:52', content: text,\n  }])}\n  onAttach={(files) => upload(files)}\n/>",
  "chat-widget": "import { ChatWidget } from '@/components/ui/chat-widget';\nimport { ChatBox } from '@/components/ui/chat-box';\n\n<ChatWidget\n  title=\"Chat with us\"\n  subtitle=\"Sales support \u00b7 replies in a few minutes\"\n  position=\"bottom-right\"\n  size=\"md\"\n  variant=\"bubble\"\n  unread={3}\n  teaser=\"Priya from support can help with your invoice in about two minutes.\"\n  teaserDelay={2500}\n  open={open}\n  onOpenChange={setOpen}\n>\n  <ChatBox\n    height=\"100%\"\n    me=\"me\"\n    messages={messages}\n    onSend={(text) => send(text)}\n  />\n</ChatWidget>",
  "description-list": "import { DescriptionList } from '@/components/ui/description-list';\n\n<DescriptionList\n  copyable\n  dividers\n  items={[\n    { term: 'Invoice number', value: 'INV-2041', copyValue: 'INV-2041' },\n    { term: 'Client', value: 'Meridian Retail' },\n    { term: 'GSTIN', value: '29ABCDE1234F1Z5', copyValue: '29ABCDE1234F1Z5' },\n    { term: 'Issued', value: '18/11/2026' },\n    { term: 'Amount', value: '\u20b91,24,500.00' },\n    { term: 'Notes', value: null },\n  ]}\n/>\n\n<DescriptionList\n  columns={2}\n  dividers\n  layout=\"stacked\"\n  items={[\n    { term: 'Plan', value: 'Growth \u2014 25 seats' },\n    { term: 'Next charge', value: '\u20b938,400 on 01/01/2027' },\n  ]}\n/>",
  "lightbox": "'use client';\n\nimport * as React from 'react';\n\nimport { Lightbox, type LightboxImage } from '@/components/ui/lightbox';\n\nconst photos: LightboxImage[] = [\n  { id: 'store-1', src: '/stores/meridian.jpg', alt: 'Meridian Retail flagship store', caption: 'Meridian Retail \u2014 Indiranagar, Bengaluru' },\n  { id: 'store-2', src: '/stores/sharma.jpg', alt: 'Sharma Supermart aisle', caption: 'Sharma Supermart \u2014 Baner, Pune' },\n];\n\nexport function StoreGallery() {\n  const [open, setOpen] = React.useState(false);\n\n  return (\n    <>\n      <button type=\"button\" onClick={() => setOpen(true)}>View photos</button>\n      <Lightbox images={photos} open={open} onOpenChange={setOpen} thumbnails caption />\n    </>\n  );\n}",
  "list": "import { List } from '@/components/ui/list';\n\nconst invoices = [\n  { id: 'INV-2041', title: 'INV-2041', subtitle: 'Meridian Retail \u00b7 \u20b91,24,000', href: '/invoices/2041' },\n  { id: 'INV-2042', title: 'INV-2042', subtitle: 'Kavya Textiles \u00b7 \u20b986,500', href: '/invoices/2042' },\n  { id: 'INV-2043', title: 'INV-2043', subtitle: 'Orbit Logistics \u00b7 \u20b92,10,000', href: '/invoices/2043' },\n];\n\n<List\n  items={invoices}\n  dividers\n  selectable\n  selectedId={selectedId}\n  onSelect={(item) => setSelectedId(item.id)}\n  empty=\"No invoices yet.\"\n/>",
  "message-bubble": "import { MessageBubble } from '@/components/ui/message-bubble';\n\n<MessageBubble author=\"Priya Nair\" time=\"10:42\" side=\"incoming\">\n  Order #4471 is packed and leaves the Baner warehouse today.\n</MessageBubble>\n\n<MessageBubble side=\"outgoing\" time=\"10:44\" status=\"sent\">\n  Thanks \u2014 please share the tracking link.\n</MessageBubble>\n\n<MessageBubble\n  side=\"incoming\"\n  author=\"Rohit Sharma\"\n  attachments={[{ name: 'tracking-slip.pdf', url: '/files/tracking-slip.pdf', size: 48200 }]}\n>\n  Slip attached.\n</MessageBubble>",
  "stat-card": "import { StatCard } from '@/components/ui/stat-card';\n\n<StatCard\n  label=\"Revenue this month\"\n  value=\"\u20b918.4L\"\n  delta={12.4}\n  deltaLabel=\"vs last month\"\n  hint=\"Net of refunds and GST\"\n/>\n\n<StatCard\n  label=\"Overdue invoices\"\n  value=\"14\"\n  delta={-3.1}\n  deltaLabel=\"vs last month\"\n  upIsGood\n  tone=\"warning\"\n  size=\"sm\"\n/>",
  "tree-view": "import { TreeView, type TreeNode } from '@/components/ui/tree-view';\n\nconst nodes: TreeNode[] = [\n  {\n    id: 'inventory',\n    label: 'Inventory',\n    children: [\n      { id: 'stock', label: 'Stock levels' },\n      { id: 'purchase-orders', label: 'Purchase orders' },\n    ],\n  },\n  { id: 'invoices', label: 'Invoices' },\n  { id: 'customers', label: 'Customers', disabled: true },\n];\n\n<TreeView\n  nodes={nodes}\n  defaultExpandedIds={['inventory']}\n  onSelect={(node) => navigate(`/reports/${node.id}`)}\n  label=\"Reports\"\n/>",
  "combobox": "import { Combobox, type ComboboxOption } from '@/components/ui/combobox';\n\nconst assignees: ComboboxOption[] = [\n  { value: 'priya', label: 'Priya Nair', description: 'Finance lead' },\n  { value: 'rohit', label: 'Rohit Sharma', description: 'Accounts' },\n  { value: 'meera', label: 'Meera Krishnan', disabled: true },\n];\n\nconst [owner, setOwner] = useState<string>('priya');\n\n<Combobox\n  label=\"Invoice owner\"\n  options={assignees}\n  value={owner}\n  onValueChange={(value) => setOwner(value as string)}\n  placeholder=\"Search a teammate\u2026\"\n  clearable\n/>",
  "command-palette": "import { CommandPalette, type Command } from '@/components/ui/command-palette';\n\nconst commands: Command[] = [\n  { id: 'new-invoice', label: 'Raise a new invoice', group: 'Actions', hint: 'Invoices', shortcut: ['Ctrl', 'N'] },\n  { id: 'export', label: 'Export the October ledger', group: 'Actions', hint: 'CSV' },\n  { id: 'go-payroll', label: 'Go to payroll', group: 'Go to', disabled: true },\n];\n\nconst [open, setOpen] = useState(false);\n\n<CommandPalette\n  open={open}\n  onOpenChange={setOpen}\n  commands={commands}\n  recent={['new-invoice']}\n  placeholder=\"Type a command or search\u2026\"\n  onSelect={(command) => run(command.id)}\n/>",
  "date-picker": "import { DatePicker, type DatePickerValue } from '@/components/ui/date-picker';\n\nconst [invoiceDate, setInvoiceDate] = useState<DatePickerValue>(new Date(2026, 11, 18));\nconst [period, setPeriod] = useState<DatePickerValue>([\n  new Date(2026, 10, 1),\n  new Date(2026, 10, 30),\n]);\n\n<DatePicker\n  label=\"Invoice date\"\n  value={invoiceDate}\n  onValueChange={setInvoiceDate}\n  locale=\"en-IN\"\n  weekStartsOn={1}\n  clearable\n/>\n\n<DatePicker\n  label=\"Reporting period\"\n  mode=\"range\"\n  value={period}\n  onValueChange={setPeriod}\n  locale=\"en-IN\"\n  min={new Date(2026, 0, 1)}\n/>",
  "drawer": "import { Drawer } from '@/components/ui/drawer';\n\nconst [open, setOpen] = useState(false);\n\n<Drawer\n  open={open}\n  onOpenChange={setOpen}\n  side=\"right\"\n  size=\"md\"\n  title=\"Filter invoices\"\n  description=\"Narrow the list by client, status and date.\"\n  footer={\n    <button type=\"button\" onClick={() => setOpen(false)}>\n      Apply filters\n    </button>\n  }\n>\n  <p className=\"text-sm text-[var(--muted)]\">\n    Showing invoices for Priya Nair \u00b7 \u20b91,24,000 outstanding\n  </p>\n</Drawer>",
  "empty-state": "import { EmptyState } from '@/components/ui/empty-state';\n\n<EmptyState\n  title=\"No invoices yet\"\n  description=\"Raise your first invoice for Priya Nair and it will show up here.\"\n  action={\n    <button type=\"button\" onClick={() => raiseInvoice()}>\n      Raise an invoice\n    </button>\n  }\n  secondaryAction={\n    <button type=\"button\" onClick={() => importFromTally()}>\n      Import from Tally\n    </button>\n  }\n  bordered\n/>\n\n<EmptyState\n  tone=\"danger\"\n  size=\"sm\"\n  title=\"Could not load the ledger\"\n  description=\"The server did not respond in time. Your data is safe.\"\n/>",
  "file-upload": "import { FileUpload } from '@/components/ui/file-upload';\n\nconst [files, setFiles] = useState<string[]>([]);\n\n<FileUpload\n  label=\"Drop the signed agreement here or click to browse\"\n  hint=\"PDF or image, up to 5 MB each. Max 3 files.\"\n  accept=\"application/pdf,image/*\"\n  maxSize={5 * 1024 * 1024}\n  maxFiles={3}\n  onFilesChange={(picked) => setFiles(picked.map((file) => file.name))}\n/>\n\n<FileUpload\n  variant=\"compact\"\n  label=\"Upload a profile photo\"\n  hint=\"JPG or PNG, up to 2 MB.\"\n  accept=\"image/*\"\n  multiple={false}\n  onRemove={(id) => remove(id)}\n/>",
  "otp-input": "import { OtpInput } from '@/components/ui/otp-input';\n\nconst [code, setCode] = useState('');\nconst [verified, setVerified] = useState(false);\n\n<OtpInput\n  value={code}\n  onValueChange={setCode}\n  onComplete={() => setVerified(true)}\n  separatorAfter={3}\n  label=\"Verification code\"\n/>\n\n<p className=\"text-xs text-[var(--muted)]\">\n  {verified ? 'Code entered \u2014 verifying\u2026' : 'Code sent to +91 98765 43210'}\n</p>\n\n<OtpInput length={4} mask size=\"lg\" label=\"UPI PIN\" invalid />",
  "pagination": "import { Pagination } from '@/components/ui/pagination';\n\nconst [page, setPage] = useState(3);\nconst [pageSize, setPageSize] = useState(20);\n\n<Pagination\n  page={page}\n  pageCount={Math.ceil(312 / pageSize)}\n  onPageChange={setPage}\n  totalItems={312}\n  pageSize={pageSize}\n  pageSizeOptions={[10, 20, 50]}\n  onPageSizeChange={(size) => {\n    setPageSize(size);\n    setPage(1);\n  }}\n  siblingCount={1}\n  variant=\"outline\"\n  radius=\"full\"\n/>",
  "popover": "import { Popover } from '@/components/ui/popover';\n\n<Popover\n  side=\"bottom\"\n  align=\"start\"\n  arrow\n  width={280}\n  label=\"Filter invoices\"\n  trigger={\n    <button type=\"button\" className=\"rounded-full border px-4 py-1.5 text-sm\">\n      Filters\n    </button>\n  }\n>\n  <div className=\"space-y-3\">\n    <p className=\"text-sm font-semibold\">Filter invoices</p>\n    <input defaultValue=\"Meridian Retail\" aria-label=\"Client\" />\n  </div>\n</Popover>",
  "radio-group": "import { RadioGroup } from '@/components/ui/radio-group';\n\nconst [plan, setPlan] = useState('growth');\n\n<RadioGroup\n  label=\"Choose a plan\"\n  hint=\"Switch or cancel any time from the billing page.\"\n  variant=\"cards\"\n  columns={3}\n  value={plan}\n  onValueChange={setPlan}\n  name=\"plan\"\n  options={[\n    { value: 'starter', label: 'Starter', description: '\u20b9499 per month' },\n    { value: 'growth', label: 'Growth', description: '\u20b91,499 per month' },\n    { value: 'enterprise', label: 'Enterprise', description: 'Custom pricing' },\n  ]}\n/>",
  "range-slider": "import { RangeSlider } from '@/components/ui/range-slider';\n\nconst [price, setPrice] = useState<[number, number]>([1200, 6800]);\n\n<RangeSlider\n  value={price}\n  onValueChange={setPrice}\n  min={0}\n  max={10000}\n  step={100}\n  minGap={500}\n  label=\"Order value\"\n  format={(value) => `\u20b9${value.toLocaleString('en-IN')}`}\n  marks={[\n    { value: 0, label: '\u20b90' },\n    { value: 5000, label: '\u20b95k' },\n    { value: 10000, label: '\u20b910k' },\n  ]}\n/>",
  "rating": "import { Rating } from '@/components/ui/rating';\n\nconst [score, setScore] = useState(4);\n\n<Rating\n  value={score}\n  onValueChange={setScore}\n  label=\"How was the onboarding call with Priya Nair?\"\n/>\n\n<Rating\n  value={4.5}\n  step={0.5}\n  readOnly\n  count={1284}\n  tone=\"warning\"\n  label=\"Meridian Retail average review\"\n/>\n\n<Rating value={3} readOnly showValue={false} size=\"sm\" tone=\"primary\" label=\"Warehouse rating\" />",
  "slider": "import { Slider } from '@/components/ui/slider';\n\nconst [budget, setBudget] = useState(4500);\n\n<Slider\n  value={budget}\n  onValueChange={setBudget}\n  min={0}\n  max={20000}\n  step={500}\n  tone=\"success\"\n  tooltip=\"drag\"\n  label=\"Monthly ad budget\"\n  format={(value) => `\u20b9${value.toLocaleString('en-IN')}`}\n  marks={[\n    { value: 0, label: '\u20b90' },\n    { value: 10000, label: '\u20b910k' },\n    { value: 20000, label: '\u20b920k' },\n  ]}\n/>",
  "spinner": "import { Spinner } from '@/components/ui/spinner';\n\n<Spinner size=\"sm\" />\n\n<Spinner\n  showLabel\n  tone=\"accent\"\n  variant=\"dots\"\n  label=\"Syncing invoices with Tally\u2026\"\n/>\n\n<Spinner variant=\"bar\" className=\"w-full max-w-sm\" label=\"Loading the ledger\" />\n\n<Spinner delay={400} centered label=\"Loading purchase orders\u2026\" />",
  "stepper": "import { Stepper } from '@/components/ui/stepper';\n\nconst [current, setCurrent] = useState(1);\n\n<Stepper\n  current={current}\n  clickable\n  onStepClick={(index) => setCurrent(index)}\n  steps={[\n    { id: 'kyc', label: 'KYC documents', description: 'PAN and GSTIN verified', status: 'complete' },\n    { id: 'bank', label: 'Bank account', description: 'HDFC \u2022\u2022\u2022\u20224412', status: 'current' },\n    { id: 'gst', label: 'GST filing', description: 'File the first return' },\n    { id: 'live', label: 'Go live', description: 'Publish your storefront' },\n  ]}\n/>\n\n<Stepper orientation=\"vertical\" size=\"sm\" tone=\"accent\" current={2} steps={steps} />",
  "tag-input": "import { TagInput } from '@/components/ui/tag-input';\n\nconst [skills, setSkills] = useState(['GST filing', 'Payroll']);\n\n<TagInput\n  label=\"Skills required\"\n  value={skills}\n  onValueChange={setSkills}\n  suggestions={['GST filing', 'TDS returns', 'Payroll', 'Audit', 'ROC compliance']}\n  max={6}\n  maxLength={24}\n  placeholder=\"Add a skill...\"\n  hint=\"Press Enter or comma to add. Backspace removes the last one.\"\n/>\n\n<TagInput\n  label=\"Client labels\"\n  defaultValue={['priority-client', 'north-zone']}\n  size=\"sm\"\n  max={8}\n  placeholder=\"Add a label...\"\n/>",
  "timeline": "import { Timeline } from '@/components/ui/timeline';\n\n<Timeline\n  items={[\n    { id: 'paid', title: 'Payment received \u00b7 \u20b91,24,000', time: '12 Dec 2026, 4:20 pm',\n      description: 'UPI transfer from Meridian Retail', tone: 'success' },\n    { id: 'raised', title: 'Invoice INV-2041 raised', time: '10 Dec 2026, 11:05 am',\n      description: 'Sent to Priya Nair' },\n    { id: 'draft', title: 'Draft created', time: '09 Dec 2026, 6:40 pm', tone: 'warning' },\n  ]}\n  size=\"md\"\n  line=\"solid\"\n/>",
  "toast": "import { ToastProvider, useToast } from '@/components/ui/toast';\n\nfunction InvoiceActions() {\n  const toast = useToast();\n\n  return (\n    <button\n      type=\"button\"\n      onClick={() =>\n        toast({\n          tone: 'success',\n          title: 'Invoice INV-2041 marked paid',\n          description: '\u20b91,24,000 received from Meridian Retail.',\n        })\n      }\n    >\n      Mark paid\n    </button>\n  );\n}\n\n<ToastProvider position=\"bottom-right\">\n  <InvoiceActions />\n</ToastProvider>",
};

export function getUsage(slug: string) {
  return usage[slug] ?? '';
}
