# EJS templates

Server-rendered partials for Express + EJS. Every template takes locals (props)
with sensible defaults, so you can include one with a single value or with a
full set.

## Setup

```js
// app.js
import express from 'express';
import path from 'node:path';

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(process.cwd(), 'views'));
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

app.get('/invoices', (req, res) => {
  res.render('invoices', {
    title: 'Invoices',
    rows: invoices,
  });
});
```

Copy `registry/css/ui-farm.css` to `public/css/ui-farm.css`, then copy the
partials you need into `views/partials/`.

## Layout

```ejs
<%- include('layout', {
  title: 'Invoices',
  content: '<h1>Invoices</h1>',
  nav: include('partials/nav', { brand: 'Acme', links: [
    { label: 'Invoices', href: '/invoices', active: true },
    { label: 'Clients', href: '/clients' },
  ]}),
}) %>
```

Because `content` is a string, the common pattern is to build the body in a
separate partial and pass it in, or to use the layout as a wrapper with
`<%- include('partials/page-header', {...}) %>` inside your own `views/page.ejs`.

## Partials and their locals

| Partial | Locals |
| --- | --- |
| `layout.ejs` | `title`, `description`, `theme` (dark/light), `stylesheet`, `nav`, `content`, `footer` |
| `partials/nav.ejs` | `brand`, `home`, `links[{label,href,active}]`, `actions` (html) |
| `partials/footer.ejs` | `brand`, `year` |
| `partials/page-header.ejs` | `title`, `subtitle`, `actions` (html) |
| `partials/breadcrumbs.ejs` | `items[{label,href}]` |
| `partials/button.ejs` | `label`, `href`, `variant`, `size`, `type`, `name`, `value`, `disabled`, `icon` |
| `partials/badge.ejs` | `label`, `tone`, `dot` |
| `partials/card.ejs` | `title`, `description`, `body` (html), `footer` (html), `interactive` |
| `partials/alert.ejs` | `tone` (info/success/warning/danger), `title`, `message` (html) |
| `partials/field.ejs` | `name`, `label`, `type`, `value`, `placeholder`, `hint`, `error`, `required`, `prefix`, `suffix`, `options`, `rows`, `step`, `min`, `max`, `maxlength`, `showCounter` |
| `partials/table.ejs` | `columns[{key,label,align,type}]`, `rows`, `caption`, `empty`, `actions[{label,href,danger}]`, `striped`, `dense` |
| `partials/pagination.ejs` | `page`, `pageCount`, `total`, `pageSize`, `baseUrl` |
| `partials/menu.ejs` | `label`, `items[{label,href,danger,disabled}]` |
| `partials/modal.ejs` | `id`, `title`, `body` (html), `confirmLabel`, `cancelLabel` |
| `partials/stats.ejs` | `items[{label,value}]` |
| `partials/empty-state.ejs` | `title`, `text`, `actionLabel`, `actionHref` |
| `partials/sidebar.ejs` | `label`, `header` (html), `footer` (html), `sticky`, `groups[{label,items[{label,href,icon,badge,badgeTone,active,disabled,children}]}]`, `items` |
| `partials/container.ejs` | `size` (prose/content/page/wide/full), `gutter` (none/sm/md/lg), `paddingY` (none/sm/md/lg/xl), `tag`, `body` (html), `class` |
| `partials/stepper.ejs` | `steps[{label,description,href,status}]`, `current` (1-based), `orientation` (horizontal/vertical), `label` |
| `partials/timeline.ejs` | `items[{date,datetime,title,text,meta,href,tone}]`, `label` |
| `partials/stat-card.ejs` | `label`, `value`, `delta`, `tone` (positive/negative/neutral), `hint` |
| `partials/list.ejs` | `items[{label,text,meta,href}]`, `ordered`, `plain`, `empty`, `label` |
| `partials/description-list.ejs` | `items[{label,value,hint}]`, `stacked` |
| `partials/spinner.ejs` | `size` (sm/md/lg), `tone` (primary/accent), `label` |
| `partials/toast.ejs` | `tone` (info/success/warning/danger), `title`, `message`, `action` (html) |
| `partials/hero.ejs` | `eyebrow`, `title`, `description`, `primaryAction` (html), `secondaryAction` (html), `media` (html), `proof` (html), `align` (left/center), `mediaPosition` (right/bottom/none), `tone` (background/surface/gradient), `size` (sm/md/lg) |
| `partials/pricing-card.ejs` | `name`, `price`, `period`, `originalPrice`, `description`, `features[{label,included,note}]`, `cta` (html), `footnote`, `featured`, `badge`, `current` |
| `partials/feature-grid.ejs` | `heading`, `subheading`, `features[{icon,title,description,href}]`, `columns` (2/3/4), `variant` (default/inline/bordered), `gap` (sm/md/lg), `align` (left/center) |
| `partials/testimonial.ejs` | `quote`, `author`, `role`, `company`, `avatar`, `rating` (0-5), `logo` (html), `href`, `variant` (card/quote/compact) |
| `partials/message-bubble.ejs` | `text`, `author`, `time`, `datetime`, `mine`, `avatar`, `showAvatar` |
| `partials/chat-box.ejs` | `title`, `subtitle`, `label`, `messages[{text,author,time,datetime,mine,avatar,showAvatar}]`, `empty`, `footer` (html) |

## Example: a table page

```ejs
<%- include('partials/page-header', {
  title: 'Invoices',
  subtitle: 'October 2026',
  actions: include('partials/button', { label: 'New invoice', href: '/invoices/new' }),
}) %>

<%- include('partials/table', {
  caption: 'Invoices raised in October 2026.',
  columns: [
    { key: 'id', label: 'Invoice', type: 'text' },
    { key: 'client', label: 'Client', type: 'text' },
    { key: 'amount', label: 'Amount', type: 'currency', align: 'right' },
    { key: 'due', label: 'Due', type: 'date' },
    { key: 'status', label: 'Status', type: 'badge' },
  ],
  rows: invoices,
  actions: [
    { label: 'View', href: '/invoices/:id' },
    { label: 'Delete', href: '/invoices/:id/delete', danger: true },
  ],
}) %>
```

`type` controls formatting: `currency` renders ₹ with Indian grouping, `date`
renders `12 Oct 2026`, `badge` renders a status pill. `:id` in an action href is
replaced with `row.id`.

## Notes

- No client JavaScript is required. The menu uses `<details>`, the modal uses
  native `<dialog>`, and the table is plain markup.
- Number and currency fields are plain inputs with `inputmode` set. For live
  formatting, add a small script using the same helpers as the React build
  (`components/ui/input-utils.ts` is dependency-free and can be imported by a
  bundler, or copied into `public/js`).
- Every partial escapes output with `<%= %>`; use `<%- %>` only for the locals
  documented as HTML.
- The stepper partial renders `.uif-steps` markup; `.uif-stepper` in the stylesheet
  belongs to the number input's spinner buttons and is a different component.
- `partials/chat-box.ejs` renders the message bubble markup itself, so it does not
  depend on `partials/message-bubble.ejs` being copied alongside it.
