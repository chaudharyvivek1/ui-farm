# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[semantic versioning](https://semver.org/).

## [Unreleased]

## [0.3.0] — 2026-12-26

### Fixed

- Rating: clicking a star set the value from the hover state, so every mouse click
  cleared the rating; arrow keys now move focus with the value.
- Popover: the flip-on-overflow effect fought itself and looped when the panel
  overflowed the viewport.
- TagInput: blur committed the half-typed text before a suggestion click landed; tags
  now submit as hidden inputs.
- Pagination: the backward ellipsis could not jump from the last page.
- Combobox: ArrowDown from the closed state skipped the first option; options leave
  the tab order; `aria-controls` only points at a rendered listbox; the value submits
  as a hidden input.
- List: a disabled link row still navigated; linked rows had no focus ring; the
  loading state now sets `aria-busy`.
- Hero and PageHeader: `headingLevel` prop instead of a hard-coded `<h1>`.
- OtpInput: one hidden input carries the code; the demo no longer steals focus.
- DatePicker: keyboard navigation skips disabled days and focus returns to the trigger.
- Carousel: RTL scroll maths and the track's role.
- FileUpload: dropped files are checked against `accept`.
- RangeSlider: the clamp stays inside min/max; both sliders ring in `--ring`.
- Toast: a new toast no longer restarts every visible timer.
- TreeView: clicking a row moves focus to it.
- RadioGroup: `aria-invalid` on the radios; DescriptionList gap and empty-state
  markup; Timeline `<time>` only with a machine-readable value; Breadcrumbs
  `maxItems` guard; PricingCard announces excluded features; MessageBubble failure
  copy; Navbar `aria-haspopup`; CommandPalette combobox semantics and Home/End.

### Added

- **63 components** (26 existing + 37 new): Layout (Sidebar, Navbar, Footer, Container,
  Page Header, Breadcrumbs), Forms (Slider, Range Slider, Combobox, Radio Group, File Upload,
  OTP Input, Date Picker, Tag Input, Rating), Feedback (Toast, Popover, Drawer, Empty State,
  Spinner), Navigation (Pagination, Stepper, Timeline, Command Palette), Data (Stat Card, List,
  Description List, Tree View), Media (Carousel, Lightbox), Chat (Chat Box, Message Bubble,
  Chat Widget) and Marketing (Hero, Pricing Card, Feature Grid, Testimonial).
- **The Studio** — `/studio` and `/studio/<slug>`: every prop as a control, a live preview with
  width, theme, RTL and background switches, and three outputs — usage JSX, source TSX with
  your values baked into the defaults, and a preset JSON. Configuration lives in the URL hash;
  named presets are saved to localStorage. See `docs/STUDIO.md`.
- **The props contract** — `lib/ui/tokens.ts` (radius, height, padding, gap, elevation and tone
  scales) and `lib/ui/props.ts` (`cx`, `vars`). Style, scale and shape props are bridged through
  CSS variables (`--<prefix>-*`), so the class string does not grow with the number of props.
- **New tokens** in `app/globals.css` and `registry/theme.css`: `--ring`, `--overlay`,
  `--surface-raised`, `--border-strong`, `--chart-1..5`, `--radius-xs`, `--density`,
  `--motion-fast`, `--motion-base`.
- **Registry entries as JSON** — `registry/components/<slug>.json`, built into `lib/registry.ts`
  by `npm run registry`. New fields: `status`, `since`, `dataShape`, `presets`, `childrenLabel`.
- **Studio control schema** — `scripts/gen-controls.mjs` derives a control per prop from the
  component's props type; corrections live in `lib/studio/overrides.ts`.
- **Checks** — `npm run check` (token contrast pairs, raw hex values, registry completeness)
  and `npm test` (Studio codegen and preset unit tests).
- Components added by the plan: the phase-1 props on the existing 26 (radius, size, tone,
  elevation, padding, density …), plus `docs/STUDIO.md` and the Studio guide page.

### Fixed

- Dialog: the panel no longer re-grabs focus on every parent render, which made a
  controlled input inside a dialog lose focus after one keystroke. Tab is now kept
  inside the panel, and focus returns to the trigger on close.
- Command palette: the `ui-farm:search` listener was added on every render and never
  removed; it is now registered once and cleaned up. Focus also returns to whatever
  opened the palette.
- TextInput, NumberInput, CurrencyInput, PhoneInput and PasswordInput: the error line
  has an id and `aria-describedby` points at it. TextInput used to reference an id that
  did not exist.
- Switch: a visible `label` is now the switch's accessible name via `aria-labelledby`;
  before, it was dropped and the control announced as an unnamed switch.
- PhoneInput: the caret stays where you type instead of jumping to the end, and
  backspace over the formatting space deletes the digit next to it instead of appearing
  to do nothing.
- PhoneInput and NumberInput: `name` now travels on a hidden input holding the raw digits
  or number, so a native form submit no longer posts `98765 43210` or `12,34,000`.
- Field components: `required` is passed to the label, so the asterisk appears.
- DataTable: row actions no longer also fire `onRowClick`; a clickable row is reachable
  by keyboard and activates on Enter or Space; number columns use Indian grouping like
  currency columns; sorting compares numbers numerically and strings case-insensitively,
  and keeps empty cells at the bottom.
- Tabs, CodeTabs and StylePanel: arrow keys (plus Home and End) move between tabs, so
  the inactive tabs are reachable by keyboard.
- DropdownMenu: ArrowUp from the trigger opens at the last item instead of the
  second-to-last, and Escape returns focus to the trigger.
- `onlyAlpha`, `onlyAlphaNumeric` and `addressSafe` keep letters and digits in any
  script, so names typed in Devanagari, Tamil or Bengali are no longer stripped.

## [0.2.0] — 2026-11-09

### Added

- Field components: TextInput (character filtering, casing transforms, counter,
  clear button), NumberInput (integer and float, min/max, decimals, steppers,
  grouped thousands), CurrencyInput, PhoneInput and PasswordInput, all sharing a
  Field wrapper for label, hint and error.
- `input-utils.ts`: onlyDigits, onlyAlpha, onlyAlphaNumeric, capitalizeWords,
  capitalizeFirst, sanitizeNumber, toNumber, toInt, toFloat, clampNumber,
  formatIndianNumber, formatNumber, formatCurrency, parseCurrency, formatPhoneIN
  and validators for email, GSTIN, PAN and Indian mobile numbers.
- DropdownMenu: sections, shortcuts, destructive items, keyboard navigation.
- DataTable: columns and data as props, per-column formatting, click-to-sort,
  client-side paging, skeleton rows, empty state, and an actions column that
  switches between inline buttons and a menu.
- Angular versions of all seven new components.
- Sixteen EJS partials for Express with a locals reference and a runnable example.
- Plain-CSS build (`registry/css/ui-farm.css`), a Bootstrap 5 bridge and a Material UI
  theme, all on the same tokens.
- Command palette (⌘K) for the docs site, and guides for templates and styling.
- Per-component styling switch: Tailwind, plain CSS, Bootstrap 5 and Material UI, with
  the exact class or component for each element and a copy button per row.

## [0.1.0] — 2026-11-09

### Added

- 19 components across five categories: Button, Badge, Card, Avatar, Separator,
  Input, Textarea, Select, Switch, Checkbox, Label, Alert, Dialog, Tooltip,
  Progress, Skeleton, Accordion, Tabs, Table.
- Three source variants per component: React + TypeScript, React + JavaScript
  and Angular + TypeScript.
- Documentation site built with Next.js App Router and Tailwind CSS v4, with a live
  preview, code tabs, copy buttons, props tables and accessibility notes per
  component.
- Design token file (`registry/theme.css`) with dark and light themes.
- Guides for installation, theming, architecture and adding a component.
- `npm run sync` — generates the JavaScript variants from the TypeScript source with
  esbuild, so the two can never drift.

[0.1.0]: https://github.com/chaudharyvivek1/ui-farm/releases/tag/v0.1.0
[0.3.0]: https://github.com/chaudharyvivek1/ui-farm/releases/tag/v0.3.0
