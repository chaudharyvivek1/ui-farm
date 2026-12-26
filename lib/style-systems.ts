/**
 * The four styling systems, and the exact class or component each UI Farm
 * element becomes in them.
 *
 * Tailwind ships as full component files. Plain CSS, Bootstrap and MUI are
 * class/component mappings on top of the shipped stylesheet or theme — the
 * markup shape stays the same, only the class names change.
 */

export type StyleSystem = 'tailwind' | 'css' | 'bootstrap' | 'mui';

export type StyleRow = {
  /** The part of the component this row describes. */
  element: string;
  tailwind: string;
  css: string;
  bootstrap: string;
  mui: string;
};

export const styleSystems: { id: StyleSystem; label: string; short: string; copy: string }[] = [
  {
    id: 'tailwind',
    label: 'Tailwind CSS',
    short: 'Tailwind',
    copy: 'Full component files — React (TS and JS) and Angular. Utilities read the CSS variables, so no config and no dark: variants.',
  },
  {
    id: 'css',
    label: 'Plain CSS',
    short: 'CSS',
    copy: 'registry/css/ui-farm.css — semantic uif-* classes on the same tokens. No build step, works in any server-rendered page.',
  },
  {
    id: 'bootstrap',
    label: 'Bootstrap 5',
    short: 'Bootstrap',
    copy: 'Load Bootstrap, then ui-farm.css, then registry/bootstrap/ui-farm-bootstrap.css. The bridge points the tokens at --bs-* variables.',
  },
  {
    id: 'mui',
    label: 'Material UI',
    short: 'MUI',
    copy: 'registry/mui/theme.ts — a createTheme built from the same palette, radii and button shape.',
  },
];

export const componentStyles: Record<string, StyleRow[]> = {
  button: [
    { element: 'Primary action', tailwind: 'bg-[var(--primary)] text-[var(--primary-foreground)] rounded-full px-6 py-3', css: 'uif-btn uif-btn--primary', bootstrap: 'btn btn-primary', mui: '<Button variant="contained">' },
    { element: 'Outline action', tailwind: 'border-2 border-[var(--border)] text-[var(--foreground)] rounded-full', css: 'uif-btn uif-btn--outline', bootstrap: 'btn btn-outline-secondary', mui: '<Button variant="outlined">' },
    { element: 'Small / large', tailwind: 'px-4 py-2 text-sm / px-8 py-4 text-lg', css: 'uif-btn--sm / uif-btn--lg', bootstrap: 'btn-sm / btn-lg', mui: 'size="small" / size="large"' },
    { element: 'Destructive', tailwind: 'bg-[var(--danger)] text-white rounded-full', css: 'uif-btn uif-btn--danger', bootstrap: 'btn btn-danger', mui: '<Button color="error" variant="contained">' },
  ],
  badge: [
    { element: 'Neutral badge', tailwind: 'border border-[var(--border)] bg-[var(--surface-muted)] rounded-full px-2.5', css: 'uif-badge', bootstrap: 'badge text-bg-secondary', mui: '<Chip size="small" />' },
    { element: 'Status tone', tailwind: 'bg-[var(--success)]/12 text-[var(--success)] border-[var(--success)]/25', css: 'uif-badge uif-badge--success', bootstrap: 'badge text-bg-success', mui: '<Chip color="success" size="small" />' },
    { element: 'Status dot', tailwind: 'size-1.5 rounded-full bg-current', css: 'uif-badge__dot', bootstrap: 'rounded-circle d-inline-block', mui: '<Chip avatar={<Avatar />} />' },
  ],
  card: [
    { element: 'Container', tailwind: 'rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6', css: 'uif-card', bootstrap: 'card p-3', mui: '<Paper variant="outlined" sx={{ p: 3 }}>' },
    { element: 'Title', tailwind: 'text-xl font-bold tracking-tight', css: 'uif-card__title', bootstrap: 'card-title', mui: '<Typography variant="h6">' },
    { element: 'Description', tailwind: 'text-sm text-[var(--muted)]', css: 'uif-card__desc', bootstrap: 'card-text text-secondary', mui: '<Typography variant="body2" color="text.secondary">' },
    { element: 'Footer', tailwind: 'mt-6 pt-4 border-t border-[var(--border)] flex gap-3', css: 'uif-card__footer', bootstrap: 'card-footer d-flex gap-2', mui: '<CardActions>' },
  ],
  alert: [
    { element: 'Container', tailwind: 'rounded-xl border p-4 flex gap-3', css: 'uif-alert', bootstrap: 'alert alert-info d-flex gap-2', mui: '<Alert severity="info">' },
    { element: 'Success / warning / danger', tailwind: 'border-[var(--success)]/25 bg-[var(--success)]/10', css: 'uif-alert--success', bootstrap: 'alert-success', mui: 'severity="success"' },
    { element: 'Title', tailwind: 'font-semibold text-[var(--foreground)]', css: 'uif-alert__title', bootstrap: 'alert-heading fw-semibold', mui: '<AlertTitle>' },
  ],
  avatar: [
    { element: 'Container', tailwind: 'rounded-full border border-[var(--border)] size-10 grid place-items-center', css: 'uif-avatar', bootstrap: 'rounded-circle border d-inline-flex align-items-center justify-content-center', mui: '<Avatar>' },
    { element: 'Image', tailwind: 'size-full object-cover', css: 'uif-avatar__img', bootstrap: 'w-100 h-100 object-fit-cover', mui: 'src="…"' },
    { element: 'Initials fallback', tailwind: 'bg-[var(--primary)]/15 text-[var(--primary)] text-sm font-semibold', css: 'uif-avatar--primary', bootstrap: 'bg-primary-subtle text-primary', mui: '<Avatar sx={{ bgcolor: "primary.main" }}>' },
  ],
  separator: [
    { element: 'Horizontal rule', tailwind: 'h-px w-full bg-[var(--border)]', css: 'uif-separator', bootstrap: 'border-top', mui: '<Divider />' },
    { element: 'Vertical rule', tailwind: 'h-full w-px bg-[var(--border)]', css: 'uif-separator--vertical', bootstrap: 'vr', mui: '<Divider orientation="vertical" flexItem />' },
    { element: 'With label', tailwind: 'flex items-center gap-3 text-xs uppercase', css: 'uif-separator--label', bootstrap: 'd-flex align-items-center gap-2 small text-uppercase', mui: '<Divider>or</Divider>' },
  ],
  input: [
    { element: 'Field', tailwind: 'w-full rounded-xl border bg-[var(--surface)] px-4 py-2.5 text-sm', css: 'uif-input', bootstrap: 'form-control', mui: '<TextField size="small" fullWidth />' },
    { element: 'Invalid', tailwind: 'border-[var(--danger)]/60 focus:ring-[var(--danger)]/30', css: 'uif-input uif-input--invalid', bootstrap: 'form-control is-invalid', mui: '<TextField error helperText="…" />' },
    { element: 'Label', tailwind: 'text-sm font-medium text-[var(--foreground)]', css: 'uif-label', bootstrap: 'form-label', mui: '<InputLabel> / label="…"' },
    { element: 'Hint / error', tailwind: 'text-xs text-[var(--muted)] / text-[var(--danger)]', css: 'uif-hint / uif-error', bootstrap: 'form-text / invalid-feedback', mui: 'helperText="…"' },
  ],
  'text-input': [
    { element: 'Field', tailwind: 'rounded-xl border bg-[var(--surface)] px-4 py-2.5', css: 'uif-input', bootstrap: 'form-control', mui: '<TextField size="small" />' },
    { element: 'Counter', tailwind: 'text-right text-[11px] tabular-nums text-[var(--muted)]', css: 'uif-counter', bootstrap: 'form-text text-end', mui: 'helperText={`${value.length} / ${max}`}' },
    { element: 'Clear button', tailwind: 'absolute right-3 size-5 rounded-full text-[var(--muted)]', css: 'uif-input__clear', bootstrap: 'btn btn-sm btn-link position-absolute end-0', mui: '<IconButton size="small">' },
  ],
  'number-input': [
    { element: 'Field', tailwind: 'rounded-xl border px-4 py-2.5 tabular-nums', css: 'uif-input uif-input--number', bootstrap: 'form-control text-end', mui: '<TextField type="number" />' },
    { element: 'Stepper buttons', tailwind: 'flex size-7 items-center justify-center rounded-md hover:bg-[var(--surface-muted)]', css: 'uif-stepper__btn', bootstrap: 'btn btn-sm btn-outline-secondary', mui: '<IconButton size="small">' },
    { element: 'Grouped thousands', tailwind: 'formatIndianNumber(value, decimals)', css: '— (format in JS)', bootstrap: '— (format in JS)', mui: 'InputProps={{ inputComponent: NumericFormat }}' },
  ],
  'currency-input': [
    { element: 'Group', tailwind: 'flex items-stretch', css: 'uif-input-group', bootstrap: 'input-group', mui: '<InputAdornment position="start">' },
    { element: 'Symbol', tailwind: 'absolute left-3 text-sm text-[var(--muted)]', css: 'uif-input-group__prefix', bootstrap: 'input-group-text', mui: 'startAdornment="₹"' },
    { element: 'Field', tailwind: 'rounded-xl border px-4 py-2.5 tabular-nums pl-8', css: 'uif-input uif-input--number', bootstrap: 'form-control', mui: '<TextField inputMode="decimal" />' },
  ],
  'phone-input': [
    { element: 'Group', tailwind: 'flex items-stretch', css: 'uif-input-group', bootstrap: 'input-group', mui: '<InputAdornment position="start">' },
    { element: 'Country code', tailwind: 'rounded-l-xl border border-r-0 bg-[var(--surface-muted)] px-3', css: 'uif-input-group__prefix', bootstrap: 'input-group-text', mui: 'startAdornment="+91"' },
    { element: 'Field', tailwind: 'rounded-l-none tabular-nums', css: 'uif-input uif-input--number', bootstrap: 'form-control', mui: '<TextField type="tel" />' },
  ],
  'password-input': [
    { element: 'Field', tailwind: 'rounded-xl border px-4 py-2.5 pr-11', css: 'uif-input', bootstrap: 'form-control', mui: '<TextField type="password" />' },
    { element: 'Toggle', tailwind: 'absolute right-3 size-6 rounded-md text-[var(--muted)]', css: 'uif-input__toggle', bootstrap: 'btn btn-sm btn-link position-absolute end-0', mui: '<IconButton size="small">' },
    { element: 'Strength bar', tailwind: 'h-1 rounded-full bg-[var(--surface-muted)]', css: 'uif-meter', bootstrap: 'progress', mui: '<LinearProgress variant="determinate" />' },
  ],
  textarea: [
    { element: 'Field', tailwind: 'rounded-xl border px-4 py-3 resize-y', css: 'uif-textarea', bootstrap: 'form-control', mui: '<TextField multiline rows={4} />' },
  ],
  select: [
    { element: 'Control', tailwind: 'appearance-none rounded-xl border px-4 py-2.5 pr-10', css: 'uif-select', bootstrap: 'form-select', mui: '<Select size="small" />' },
    { element: 'Chevron', tailwind: 'absolute right-3 size-4 text-[var(--muted)]', css: 'uif-select__chevron', bootstrap: 'form-select (built in)', mui: '(built in)' },
  ],
  switch: [
    { element: 'Track — on', tailwind: 'h-6 w-11 rounded-full bg-[var(--primary)]', css: 'uif-switch uif-switch--on', bootstrap: 'form-check form-switch', mui: '<Switch checked />' },
    { element: 'Track — off', tailwind: 'h-6 w-11 rounded-full bg-[var(--surface-muted)] border', css: 'uif-switch', bootstrap: 'form-check form-switch', mui: '<Switch />' },
    { element: 'Knob', tailwind: 'size-4.5 rounded-full bg-white shadow-sm', css: 'uif-switch__knob', bootstrap: 'form-check-input', mui: '(built in)' },
  ],
  checkbox: [
    { element: 'Box', tailwind: 'size-4.5 appearance-none rounded-md border', css: 'uif-checkbox', bootstrap: 'form-check-input', mui: '<Checkbox />' },
    { element: 'Checked', tailwind: 'checked:bg-[var(--primary)] checked:border-[var(--primary)]', css: 'uif-checkbox:checked', bootstrap: 'form-check-input:checked', mui: '<Checkbox defaultChecked />' },
    { element: 'Indeterminate', tailwind: 'indeterminate:bg-[var(--primary)]', css: 'uif-checkbox:indeterminate', bootstrap: 'indeterminate', mui: '<Checkbox indeterminate />' },
  ],
  label: [
    { element: 'Label', tailwind: 'flex justify-between text-sm font-medium', css: 'uif-label', bootstrap: 'form-label d-flex justify-content-between', mui: '<InputLabel>' },
    { element: 'Required marker', tailwind: 'text-[var(--danger)]', css: 'uif-required', bootstrap: 'text-danger', mui: 'required' },
    { element: 'Hint', tailwind: 'text-xs font-normal text-[var(--muted)]', css: 'uif-label__hint', bootstrap: 'form-text', mui: 'helperText' },
  ],
  accordion: [
    { element: 'Container', tailwind: 'divide-y rounded-2xl border bg-[var(--surface)]', css: 'uif-accordion', bootstrap: 'accordion', mui: '<Accordion>' },
    { element: 'Trigger', tailwind: 'flex w-full justify-between px-6 py-5 font-semibold', css: 'uif-accordion__trigger', bootstrap: 'accordion-button', mui: '<AccordionSummary expandIcon>', },
    { element: 'Panel', tailwind: 'border-t bg-[var(--surface-muted)]/30 px-6 py-5 text-sm', css: 'uif-accordion__panel', bootstrap: 'accordion-body', mui: '<AccordionDetails>' },
  ],
  tabs: [
    { element: 'List', tailwind: 'inline-flex gap-1 rounded-full border p-1', css: 'uif-tabs', bootstrap: 'nav nav-pills', mui: '<Tabs value={0}>' },
    { element: 'Active trigger', tailwind: 'rounded-full bg-[var(--primary)] text-white px-4 py-1.5', css: 'uif-tabs__tab--active', bootstrap: 'nav-link active', mui: '<Tab label="…" />' },
    { element: 'Panel', tailwind: 'pt-4', css: 'uif-tabs__panel', bootstrap: 'tab-pane active', mui: '<TabPanel>' },
  ],
  dialog: [
    { element: 'Backdrop', tailwind: 'fixed inset-0 bg-black/60 backdrop-blur-sm', css: 'uif-modal::backdrop', bootstrap: 'modal-backdrop fade show', mui: '<Backdrop />' },
    { element: 'Panel', tailwind: 'rounded-2xl border bg-[var(--surface)] p-6 max-w-lg', css: 'uif-modal__panel', bootstrap: 'modal-dialog modal-dialog-centered', mui: '<Dialog maxWidth="sm">' },
    { element: 'Title', tailwind: 'text-xl font-bold tracking-tight', css: 'uif-modal__title', bootstrap: 'modal-title', mui: '<DialogTitle>' },
    { element: 'Footer', tailwind: 'mt-6 flex justify-end gap-3', css: 'uif-modal__footer', bootstrap: 'modal-footer', mui: '<DialogActions>' },
  ],
  'dropdown-menu': [
    { element: 'Trigger', tailwind: 'inline-flex size-8 rounded-lg text-[var(--muted)]', css: 'uif-menu > summary', bootstrap: 'dropdown-toggle', mui: '<IconButton>' },
    { element: 'Panel', tailwind: 'absolute mt-2 rounded-xl border bg-[var(--surface)] p-1.5 shadow-lg', css: 'uif-menu__panel', bootstrap: 'dropdown-menu show', mui: '<Menu> / <MenuItem>' },
    { element: 'Item', tailwind: 'flex gap-2.5 rounded-lg px-3 py-2 text-sm hover:bg-[var(--surface-muted)]', css: 'uif-menu__item', bootstrap: 'dropdown-item', mui: '<MenuItem>' },
    { element: 'Destructive item', tailwind: 'text-[var(--danger)] hover:bg-[var(--danger)]/10', css: 'uif-menu__item--danger', bootstrap: 'dropdown-item text-danger', mui: '<MenuItem sx={{ color: "error.main" }}>' },
  ],
  tooltip: [
    { element: 'Bubble', tailwind: 'absolute rounded-lg border bg-[var(--surface-muted)] px-2.5 py-1.5 text-xs', css: 'uif-tooltip', bootstrap: 'tooltip-inner', mui: '<Tooltip title="…">' },
  ],
  table: [
    { element: 'Wrapper', tailwind: 'overflow-x-auto rounded-2xl border', css: 'uif-table-wrap', bootstrap: 'table-responsive', mui: '<TableContainer component={Paper}>' },
    { element: 'Table', tailwind: 'w-full border-collapse text-sm', css: 'uif-table', bootstrap: 'table table-hover', mui: '<Table size="small">' },
    { element: 'Header cell', tailwind: 'px-4 py-3 text-xs uppercase text-[var(--muted)]', css: 'uif-table th', bootstrap: 'table-light', mui: '<TableCell sx={{ textTransform: "uppercase" }}>' },
    { element: 'Numeric cell', tailwind: 'text-right tabular-nums', css: 'uif-align-right uif-num', bootstrap: 'text-end font-monospace', mui: '<TableCell align="right">' },
  ],
  'data-table': [
    { element: 'Table', tailwind: 'w-full border-collapse text-sm', css: 'uif-table', bootstrap: 'table table-hover align-middle', mui: '<Table size="small">' },
    { element: 'Status badge', tailwind: 'bg-[var(--success)]/12 text-[var(--success)] rounded-full', css: 'uif-badge uif-badge--success', bootstrap: 'badge text-bg-success', mui: '<Chip color="success" size="small">' },
    { element: 'Row actions', tailwind: 'inline-flex size-8 rounded-lg (kebab menu)', css: 'uif-menu > summary', bootstrap: 'dropdown', mui: '<IconButton> + <Menu>' },
    { element: 'Pagination', tailwind: 'flex justify-between text-xs text-[var(--muted)]', css: 'uif-pagination', bootstrap: 'pagination pagination-sm', mui: '<TablePagination>' },
  ],
  progress: [
    { element: 'Track', tailwind: 'h-2.5 w-full rounded-full bg-[var(--surface-muted)]', css: 'uif-progress', bootstrap: 'progress', mui: '<LinearProgress variant="determinate" />' },
    { element: 'Bar', tailwind: 'h-full rounded-full bg-[var(--primary)]', css: 'uif-progress__bar', bootstrap: 'progress-bar', mui: 'value={68}' },
    { element: 'Value label', tailwind: 'flex justify-between text-xs text-[var(--muted)]', css: 'uif-progress__label', bootstrap: 'd-flex justify-content-between small', mui: '<Typography variant="caption">' },
  ],
  skeleton: [
    { element: 'Block', tailwind: 'animate-pulse rounded-md bg-[var(--surface-muted)] h-4 w-full', css: 'uif-skeleton', bootstrap: 'placeholder col-12', mui: '<Skeleton variant="rectangular" />' },
    { element: 'Circle', tailwind: 'size-10 rounded-full', css: 'uif-skeleton uif-skeleton--circle', bootstrap: 'placeholder rounded-circle', mui: '<Skeleton variant="circular" />' },
    { element: 'Card', tailwind: 'h-40 w-full rounded-2xl', css: 'uif-skeleton uif-skeleton--card', bootstrap: 'placeholder col-12', mui: '<Skeleton variant="rounded" height={160} />' },
  ],
  sidebar: [
    { element: 'Rail', tailwind: 'flex shrink-0 flex-col gap-1 overflow-y-auto border border-[var(--border)] rounded-[var(--sb-radius)] bg-[var(--sb-bg)] p-[var(--sb-pad)]', css: 'uif-sidebar', bootstrap: 'card', mui: '<List component="nav">' },
    { element: 'Link', tailwind: 'relative flex w-full items-center gap-2.5 rounded-[var(--radius-sm)] px-2.5 h-[var(--sb-item-h)] text-[var(--muted-foreground)] hover:bg-[var(--surface-muted)]', css: 'uif-sidebar__link', bootstrap: 'nav-link', mui: '<ListItemButton>' },
    { element: 'Active link', tailwind: 'bg-[var(--primary)]/12 font-medium text-[var(--foreground)]', css: 'uif-sidebar__link--active', bootstrap: 'nav-link active', mui: '<ListItemButton selected>' },
    { element: 'Group label', tailwind: 'px-2.5 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]', css: 'uif-sidebar__group-label', bootstrap: 'text-uppercase small text-secondary', mui: '<ListSubheader>' },
  ],
  navbar: [
    { element: 'Bar', tailwind: 'z-40 flex w-full items-center gap-3 px-4 sm:px-6 h-[var(--nav-h)] rounded-[var(--nav-radius)] bg-[var(--nav-bg)] shadow-[var(--nav-shadow)] border-b border-[var(--border)]', css: 'uif-nav', bootstrap: 'navbar navbar-expand-md', mui: '<AppBar position="sticky">' },
    { element: 'Brand', tailwind: 'flex shrink-0 items-center gap-2', css: 'uif-nav__brand', bootstrap: 'navbar-brand', mui: '<Typography variant="h6" component="a">' },
    { element: 'Link / dropdown trigger', tailwind: 'rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--muted-foreground)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]', css: 'uif-nav__link / uif-nav__trigger', bootstrap: 'nav-link / dropdown-toggle', mui: '<Button color="inherit"> / <IconButton>' },
    { element: 'Dropdown + mobile panel', tailwind: 'invisible absolute start-0 top-full z-50 min-w-48 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-1 shadow-[var(--shadow-md)]', css: 'uif-nav__submenu / uif-nav__mobile', bootstrap: 'dropdown-menu / collapse navbar-collapse', mui: '<Menu> / <Drawer>' },
  ],
  footer: [
    { element: 'Container', tailwind: 'w-full border-t border-[var(--border)] px-6 py-12 bg-[var(--ft-bg)] text-[var(--muted)]', css: 'uif-footer', bootstrap: 'border-top py-5', mui: '<Box component="footer">' },
    { element: 'Columns', tailwind: 'grid grid-cols-1 md:grid-cols-4 gap-8 mx-auto max-w-6xl', css: 'uif-footer__cols', bootstrap: 'row row-cols-1 row-cols-md-4 g-4', mui: '<Grid container spacing={4}>' },
    { element: 'Column heading + link', tailwind: 'text-xs font-semibold uppercase tracking-wider text-[var(--foreground)] / text-sm hover:text-[var(--foreground)]', css: 'uif-footer__heading / uif-footer__link', bootstrap: 'h6 text-uppercase small / link-secondary', mui: '<Typography variant="overline"> / <Link underline="hover">' },
    { element: 'Bottom bar', tailwind: 'flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:justify-between border-t border-[var(--border)]', css: 'uif-footer__bottom', bootstrap: 'd-flex flex-column flex-sm-row justify-content-sm-between border-top pt-4', mui: '<Divider /> + <Stack direction="row">' },
  ],
  container: [
    { element: 'Wrapper', tailwind: 'w-full mx-auto', css: 'uif-container', bootstrap: 'container', mui: '<Container maxWidth="lg">' },
    { element: 'Width', tailwind: 'max-w-6xl (prose max-w-2xl → full max-w-none)', css: 'uif-container--page', bootstrap: 'container-lg', mui: 'maxWidth="lg"' },
    { element: 'Gutter', tailwind: 'px-6 (none px-0 → lg px-10)', css: 'uif-container--gutter-md', bootstrap: 'px-3', mui: 'sx={{ px: 3 }}' },
    { element: 'Vertical padding', tailwind: 'py-12 (none py-0 → xl py-20)', css: 'uif-container--py-lg', bootstrap: 'py-5', mui: 'sx={{ py: 6 }}' },
  ],
  'page-header': [
    { element: 'Header', tailwind: 'flex flex-col gap-4 pb-6 border-b border-[var(--border)]', css: 'uif-page-header', bootstrap: 'd-flex flex-column gap-3 pb-3 border-bottom', mui: '<Stack spacing={2}>' },
    { element: 'Title', tailwind: 'text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl', css: 'uif-page-header__title', bootstrap: 'h2 fw-bold', mui: '<Typography variant="h4">' },
    { element: 'Description', tailwind: 'max-w-2xl text-sm leading-relaxed text-[var(--muted)]', css: 'uif-page-header__sub', bootstrap: 'text-muted', mui: '<Typography variant="body2" color="text.secondary">' },
    { element: 'Actions', tailwind: 'flex shrink-0 flex-wrap items-center gap-2', css: 'uif-page-header__actions', bootstrap: 'd-flex flex-wrap align-items-center gap-2', mui: '<Stack direction="row" spacing={1}>' },
  ],
  breadcrumbs: [
    { element: 'Nav', tailwind: 'flex flex-wrap items-center gap-1.5 text-[var(--muted)]', css: 'uif-breadcrumbs', bootstrap: 'breadcrumb', mui: '<Breadcrumbs>' },
    { element: 'Item', tailwind: 'flex min-w-0 items-center gap-1.5', css: 'uif-breadcrumbs__item', bootstrap: 'breadcrumb-item', mui: '<Breadcrumbs> child' },
    { element: 'Link', tailwind: 'max-w-[16rem] truncate rounded-sm hover:text-[var(--foreground)]', css: 'uif-breadcrumbs__link', bootstrap: 'breadcrumb-item a', mui: '<Link underline="hover" color="inherit">' },
    { element: 'Separator + current page', tailwind: 'flex shrink-0 items-center text-[var(--border-strong)] / max-w-[16rem] truncate font-medium text-[var(--foreground)]', css: 'uif-breadcrumbs__sep / uif-breadcrumbs__current', bootstrap: 'breadcrumb-item active', mui: 'separator="/" + aria-current="page"' },
  ],
  slider: [
    { element: 'Root', tailwind: 'relative w-full py-2', css: 'uif-slider', bootstrap: 'form-range', mui: '<Slider>' },
    { element: 'Track', tailwind: 'h-[var(--sld-track)] w-full overflow-hidden rounded-[var(--sld-radius)] bg-[var(--surface-muted)]', css: 'uif-slider__track', bootstrap: 'progress', mui: '<Slider> rail' },
    { element: 'Fill', tailwind: 'block h-full rounded-[var(--sld-radius)] bg-[var(--sld-fill)]', css: 'uif-slider__fill', bootstrap: 'progress-bar', mui: '<Slider> track' },
    { element: 'Thumb + value bubble', tailwind: '[&::-webkit-slider-thumb]:size-[var(--sld-thumb)] [&::-webkit-slider-thumb]:rounded-[var(--sld-radius)] [&::-webkit-slider-thumb]:bg-[var(--surface)] ring-2 ring-[var(--sld-fill)]', css: 'uif-slider__input / uif-slider__value', bootstrap: 'form-range (thumb built in)', mui: '<Slider> thumb + <Tooltip valueLabelDisplay>' },
  ],
  'range-slider': [
    { element: 'Root', tailwind: 'relative w-full py-2', css: 'uif-range', bootstrap: '—', mui: '<Slider value={[min, max]}>' },
    { element: 'Value labels', tailwind: 'mb-1 flex justify-between gap-2 text-xs text-[var(--muted)]', css: 'uif-range__labels', bootstrap: 'd-flex justify-content-between small text-muted', mui: '<Typography variant="caption">' },
    { element: 'Track + fill', tailwind: 'relative h-[var(--rsl-track)] w-full overflow-hidden rounded-[var(--rsl-radius)] bg-[var(--surface-muted)] / absolute inset-y-0 rounded-[var(--rsl-radius)] bg-[var(--rsl-fill)]', css: 'uif-range__track / uif-range__fill', bootstrap: 'progress / progress-bar', mui: '<Slider> rail + track' },
    { element: 'Two thumbs', tailwind: '[&::-webkit-slider-thumb]:size-[var(--rsl-thumb)] [&::-webkit-slider-thumb]:rounded-[var(--rsl-radius)] [&::-webkit-slider-thumb]:ring-2 [&::-webkit-slider-thumb]:ring-[var(--rsl-fill)]', css: 'uif-range__input', bootstrap: '— (two overlapping form-range)', mui: '<Slider> thumb ×2' },
  ],
  combobox: [
    { element: 'Field', tailwind: 'relative w-full', css: 'uif-combobox', bootstrap: 'position-relative', mui: '<Autocomplete>' },
    { element: 'Control + search input', tailwind: 'flex min-h-[var(--cb-h)] flex-wrap items-center gap-1.5 rounded-[var(--cb-radius)] border bg-[var(--surface)] px-3 py-1.5 focus-within:ring-2 focus-within:ring-[var(--ring)]/30', css: 'uif-combobox__control / uif-combobox__input', bootstrap: 'form-select (built in)', mui: '<Autocomplete renderInput={<TextField />}>' },
    { element: 'Selected chip', tailwind: 'inline-flex max-w-full items-center gap-1 rounded-[var(--radius-xs)] bg-[var(--primary)]/12 px-2 py-0.5 text-xs', css: 'uif-combobox__chip', bootstrap: 'badge text-bg-light d-inline-flex gap-1', mui: '<Chip size="small" onDelete>' },
    { element: 'Panel + option', tailwind: 'absolute inset-x-0 top-full z-20 mt-1 overflow-hidden rounded-[var(--cb-radius)] border border-[var(--border)] bg-[var(--surface-raised)] shadow-[var(--shadow-md)] / flex w-full items-center gap-2 px-3 py-2 text-start text-sm hover:bg-[var(--surface-muted)]', css: 'uif-combobox__panel / uif-combobox__option', bootstrap: 'dropdown-menu show / dropdown-item', mui: '<Autocomplete> options / <MenuItem>' },
  ],
  'radio-group': [
    { element: 'Group', tailwind: 'flex flex-col gap-2 (or grid grid-cols-1 sm:grid-cols-2)', css: 'uif-radio-group', bootstrap: 'd-flex flex-column gap-2', mui: '<RadioGroup>' },
    { element: 'Legend', tailwind: 'text-sm font-medium text-[var(--foreground)]', css: 'uif-radio-group__legend', bootstrap: 'form-label fw-medium', mui: '<FormLabel>' },
    { element: 'Option card', tailwind: 'relative flex cursor-pointer items-start gap-3 rounded-[var(--rg-radius)] border p-3 border-[var(--border)] hover:bg-[var(--surface-muted)]', css: 'uif-radio', bootstrap: 'form-check', mui: '<FormControlLabel control={<Radio />}>' },
    { element: 'Dot + label + description', tailwind: 'mt-0.5 size-4 shrink-0 appearance-none rounded-full border border-[var(--border-strong)] checked:border-[var(--primary)] checked:bg-[var(--primary)]', css: 'uif-radio__input / uif-radio__label / uif-radio__desc', bootstrap: 'form-check-input / form-check-label', mui: '<Radio />' },
  ],
  'file-upload': [
    { element: 'Root', tailwind: 'flex flex-col gap-2', css: 'uif-upload', bootstrap: '—', mui: '<Box>' },
    { element: 'Dropzone', tailwind: 'rounded-[var(--fu-radius)] border border-dashed flex flex-col items-center justify-center gap-1.5 px-4 py-8 text-center border-[var(--border-strong)] bg-[var(--surface)]', css: 'uif-upload__dropzone', bootstrap: 'border border-dashed rounded-4 p-5 text-center', mui: '<Box sx={{ border: "1px dashed", p: 4 }}>' },
    { element: 'File row', tailwind: 'flex items-start gap-3 rounded-[var(--fu-radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2', css: 'uif-upload__file', bootstrap: 'list-group-item d-flex gap-3', mui: '<ListItem>' },
    { element: 'Progress', tailwind: 'mt-1.5 flex items-center gap-2 h-1 flex-1 overflow-hidden rounded-full bg-[var(--surface-muted)] / block h-full rounded-full bg-[var(--primary)]', css: 'uif-upload__progress / uif-upload__bar', bootstrap: 'progress / progress-bar', mui: '<LinearProgress variant="determinate">' },
  ],
  'otp-input': [
    { element: 'Group', tailwind: 'flex items-center gap-2', css: 'uif-otp', bootstrap: 'd-flex gap-2', mui: '<Stack direction="row" spacing={1}>' },
    { element: 'Box', tailwind: 'size-[var(--otp-box)] shrink-0 rounded-[var(--otp-radius)] border bg-[var(--surface)] text-center font-semibold text-[var(--foreground)]', css: 'uif-otp__input', bootstrap: 'form-control text-center', mui: '<TextField inputProps={{ maxLength: 1 }}>' },
    { element: 'Group separator', tailwind: '— (plain dash between groups)', css: 'uif-otp__separator', bootstrap: '—', mui: '—' },
  ],
  'date-picker': [
    { element: 'Field', tailwind: 'relative w-full', css: 'uif-datepicker', bootstrap: 'position-relative', mui: '<LocalizationProvider><DatePicker>' },
    { element: 'Control', tailwind: 'flex h-[var(--dp-h)] w-full items-center gap-2 rounded-[var(--dp-radius)] border bg-[var(--surface)] px-3 text-start text-sm border-[var(--border-strong)]', css: 'uif-datepicker__control', bootstrap: 'form-control d-flex align-items-center gap-2', mui: '<TextField InputProps={{ startAdornment }}>' },
    { element: 'Calendar panel', tailwind: 'absolute z-20 mt-1 w-80 max-w-full rounded-[var(--dp-radius)] border border-[var(--border)] bg-[var(--surface-raised)] p-3 shadow-[var(--shadow-lg)]', css: 'uif-datepicker__panel', bootstrap: 'dropdown-menu show p-3', mui: '<PickersPopper>' },
    { element: 'Day cell', tailwind: 'flex size-9 items-center justify-center rounded-[var(--radius-xs)] text-sm tabular-nums bg-[var(--primary)] text-[var(--primary-foreground)]', css: 'uif-datepicker__day / uif-datepicker__day--selected', bootstrap: 'btn btn-sm btn-primary', mui: '<PickersDay selected>' },
  ],
  'tag-input': [
    { element: 'Field', tailwind: 'relative w-full', css: 'uif-tags', bootstrap: 'position-relative', mui: '<Autocomplete multiple freeSolo>' },
    { element: 'Control + input', tailwind: 'flex min-h-[var(--tag-h)] flex-wrap items-center gap-1.5 rounded-[var(--tag-radius)] border bg-[var(--surface)] px-3 py-1.5 focus-within:ring-2 focus-within:ring-[var(--ring)]/30', css: 'uif-tags__control / uif-tags__input', bootstrap: 'form-control d-flex flex-wrap gap-1', mui: '<Autocomplete renderInput={<TextField />}>' },
    { element: 'Tag', tailwind: 'inline-flex max-w-full items-center gap-1 rounded-[var(--radius-xs)] bg-[var(--surface-muted)] px-2 py-0.5 text-xs', css: 'uif-tags__tag', bootstrap: 'badge text-bg-secondary d-inline-flex gap-1', mui: '<Chip size="small" onDelete>' },
    { element: 'Suggestion panel + option', tailwind: 'absolute inset-x-0 top-full z-20 mt-1 overflow-hidden rounded-[var(--tag-radius)] border border-[var(--border)] bg-[var(--surface-raised)] py-1 shadow-[var(--shadow-md)]', css: 'uif-tags__panel / uif-tags__option', bootstrap: 'dropdown-menu show / dropdown-item', mui: '<Autocomplete> options / <MenuItem>' },
  ],
  rating: [
    { element: 'Root', tailwind: 'flex flex-wrap items-center gap-2', css: 'uif-rating', bootstrap: 'd-inline-flex align-items-center gap-2', mui: '<Rating>' },
    { element: 'Stars', tailwind: 'flex items-center gap-0.5', css: 'uif-rating__stars', bootstrap: 'd-inline-flex gap-1', mui: '<Rating size="large">' },
    { element: 'Star', tailwind: 'relative inline-flex rounded-[var(--radius-xs)] text-[var(--border-strong)] transition-transform active:scale-95', css: 'uif-rating__star', bootstrap: 'btn btn-link p-0 text-warning', mui: '<Rating> icon' },
    { element: 'Partial fill (precision 0.5)', tailwind: 'pointer-events-none absolute inset-y-0 start-0 overflow-hidden text-[var(--rt-fill)]', css: 'uif-rating__fill', bootstrap: 'progress (overlay)', mui: '<Rating precision={0.5}>' },
  ],
  toast: [
    { element: 'Toast', tailwind: 'pointer-events-auto relative flex w-[var(--toast-width)] max-w-full items-start gap-3 overflow-hidden rounded-[var(--toast-radius)] border bg-[var(--surface-raised)] p-3 shadow-[var(--toast-shadow)]', css: 'uif-toast', bootstrap: 'toast show', mui: '<Snackbar> / <Alert>' },
    { element: 'Icon', tailwind: 'mt-0.5 grid size-5 shrink-0 place-items-center rounded-full', css: 'uif-toast__icon', bootstrap: 'rounded-circle d-inline-flex align-items-center justify-content-center', mui: '<Alert icon> / <Alert severity="success">' },
    { element: 'Body', tailwind: 'min-w-0 flex-1 space-y-0.5 break-words text-sm font-medium text-[var(--foreground)]', css: 'uif-toast__body / uif-toast__title / uif-toast__message', bootstrap: 'toast-body', mui: '<AlertTitle> + <AlertDescription>' },
    { element: 'Close + timer bar', tailwind: '-me-1 -mt-1 shrink-0 rounded-md p-1 text-[var(--muted)] / absolute inset-x-0 bottom-0 h-0.5 bg-[var(--toast-color)]', css: 'uif-toast__close / uif-toast__timer', bootstrap: 'btn-close / progress', mui: '<IconButton size="small">' },
  ],
  popover: [
    { element: 'Anchor wrapper', tailwind: 'relative inline-flex', css: 'uif-popover', bootstrap: 'd-inline-block position-relative', mui: '<Popover anchorEl>' },
    { element: 'Panel', tailwind: 'absolute z-50 flex flex-col rounded-[var(--pop-radius)] border border-[var(--border)] bg-[var(--surface-raised)] p-[var(--pop-pad)] shadow-[var(--pop-shadow)]', css: 'uif-popover__panel', bootstrap: 'popover show', mui: '<Popover>' },
    { element: 'Arrow', tailwind: 'absolute size-2 rotate-45 border-[var(--border)] bg-[var(--surface-raised)]', css: 'uif-popover__arrow', bootstrap: 'popover-arrow', mui: '<Popover> arrow' },
    { element: 'Backdrop', tailwind: 'fixed inset-0 z-40 bg-[var(--overlay)]', css: 'uif-popover__backdrop', bootstrap: 'modal-backdrop', mui: '<Backdrop>' },
  ],
  drawer: [
    { element: 'Dialog', tailwind: 'fixed inset-0 z-50 size-full max-h-none max-w-none border-0 bg-transparent p-0 backdrop:bg-[var(--overlay)] backdrop:backdrop-blur-sm', css: 'uif-drawer', bootstrap: 'offcanvas', mui: '<Drawer>' },
    { element: 'Panel + scroll body', tailwind: 'fixed flex flex-col border-[var(--border)] bg-[var(--surface)] shadow-[var(--drw-shadow)] rounded-[var(--drw-radius)] / min-h-0 flex-1 overflow-y-auto p-[var(--drw-pad)]', css: 'uif-drawer__panel / uif-drawer__body', bootstrap: 'offcanvas-body', mui: '<Drawer PaperProps>' },
    { element: 'Header', tailwind: 'flex shrink-0 items-start justify-between gap-3 border-b border-[var(--border)] p-4 / break-words text-base font-semibold text-[var(--foreground)]', css: 'uif-drawer__header / uif-drawer__title', bootstrap: 'offcanvas-header / offcanvas-title', mui: '<Box sx={{ p: 2 }}> + <Typography variant="h6">' },
    { element: 'Footer', tailwind: 'flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-[var(--border)] p-4', css: 'uif-drawer__footer', bootstrap: 'd-flex justify-content-end gap-2 border-top p-3', mui: '<DialogActions>' },
  ],
  'empty-state': [
    { element: 'Root', tailwind: 'flex flex-col items-center justify-center gap-3 px-6 py-14 text-center rounded-[var(--es-radius)] border border-dashed border-[var(--border)]', css: 'uif-empty', bootstrap: 'text-center border border-dashed rounded-4 py-5', mui: '<Box sx={{ textAlign: "center", py: 6 }}>' },
    { element: 'Icon', tailwind: 'grid shrink-0 place-items-center [&_svg]:size-full text-[var(--muted)]', css: 'uif-empty__icon', bootstrap: 'd-grid place-items-center text-secondary', mui: '<Typography color="text.secondary"> icon' },
    { element: 'Title + description', tailwind: 'max-w-sm space-y-1 break-words text-base font-semibold text-[var(--foreground)] / text-sm leading-relaxed text-[var(--muted)]', css: 'uif-empty__title / uif-empty__text', bootstrap: 'h6 fw-semibold / text-muted small', mui: '<Typography variant="h6"> + <Typography variant="body2">' },
    { element: 'Actions', tailwind: 'mt-1 flex flex-wrap items-center justify-center gap-2', css: 'uif-empty__actions', bootstrap: 'd-flex justify-content-center gap-2', mui: '<Stack direction="row" spacing={1}>' },
  ],
  spinner: [
    { element: 'Spinner', tailwind: 'shrink-0 animate-spin rounded-full border-t-transparent border-[var(--sp-color)]', css: 'uif-spinner', bootstrap: 'spinner-border', mui: '<CircularProgress size={24}>' },
    { element: 'Sizes', tailwind: 'size-3 border / size-8 border-[3px]', css: 'uif-spinner--sm / uif-spinner--lg', bootstrap: 'spinner-border-sm / spinner-border (larger)', mui: 'size={16} / size={40}' },
    { element: 'Label', tailwind: 'text-sm text-[var(--muted)]', css: 'uif-spinner__label', bootstrap: 'small text-muted', mui: '<Typography variant="caption">' },
  ],
  pagination: [
    { element: 'Nav', tailwind: 'flex flex-wrap items-center gap-3', css: 'uif-pagination uif-pagination--pages', bootstrap: 'pagination', mui: '<Pagination>' },
    { element: 'Info + rows-per-page', tailwind: 'text-sm text-[var(--muted)] / h-[var(--pg-h)] rounded-[var(--pg-radius)] border border-[var(--border-strong)] bg-[var(--surface)] px-2', css: 'uif-pagination__info / uif-pagination__size', bootstrap: 'd-flex align-items-center gap-2 small text-muted / form-select form-select-sm', mui: '<TablePagination rowsPerPage>' },
    { element: 'Page button', tailwind: 'grid h-[var(--pg-h)] min-w-9 place-items-center border px-2 text-sm border-[var(--border)] bg-transparent text-[var(--foreground)]', css: 'uif-pagination__page / uif-pagination__ellipsis', bootstrap: 'page-link', mui: '<Pagination> item' },
    { element: 'Current page', tailwind: 'border-[var(--primary)] bg-[var(--primary)] font-semibold text-[var(--primary-foreground)]', css: 'uif-pagination__page--active', bootstrap: 'page-link active', mui: '<Pagination> selected' },
  ],
  stepper: [
    { element: 'Root', tailwind: 'w-full', css: 'uif-steps', bootstrap: '—', mui: '<Stepper activeStep={1}>' },
    { element: 'List', tailwind: 'flex-row gap-4 (vertical: flex-col)', css: 'uif-steps__list', bootstrap: 'nav nav-pills flex-row gap-3', mui: 'orientation="horizontal"' },
    { element: 'Marker + label', tailwind: 'grid shrink-0 place-items-center rounded-full border-2 font-semibold / break-words text-sm font-medium', css: 'uif-steps__marker / uif-steps__label', bootstrap: 'rounded-circle border d-grid / fw-medium', mui: '<StepIcon> / <StepLabel>' },
    { element: 'Current / complete state', tailwind: 'border-[var(--st-tone)] bg-[var(--st-tone)] text-[var(--st-tone-fg)]', css: 'uif-steps__item--current / uif-steps__item--complete', bootstrap: 'active / text-success', mui: '<Step active> / <Step completed>' },
  ],
  timeline: [
    { element: 'List', tailwind: 'relative', css: 'uif-timeline', bootstrap: 'list-unstyled position-relative', mui: '<Timeline> (@mui/lab)' },
    { element: 'Item', tailwind: 'relative flex gap-3', css: 'uif-timeline__item', bootstrap: 'position-relative ps-4 pb-4', mui: '<TimelineItem>' },
    { element: 'Dot', tailwind: 'mt-1 grid shrink-0 place-items-center rounded-full border-2', css: 'uif-timeline__dot', bootstrap: 'rounded-circle border', mui: '<TimelineDot color="primary">' },
    { element: 'Date, title, text', tailwind: 'break-words font-medium text-[var(--foreground)] / break-words leading-relaxed text-[var(--muted)]', css: 'uif-timeline__date / uif-timeline__title / uif-timeline__text', bootstrap: 'small text-uppercase text-muted / fw-medium', mui: '<TimelineContent>' },
  ],
  'command-palette': [
    { element: 'Dialog', tailwind: 'max-w-xl overflow-hidden p-0', css: 'uif-command', bootstrap: 'modal-dialog modal-dialog-centered', mui: '<Dialog maxWidth="sm">' },
    { element: 'Search row', tailwind: 'flex items-center gap-2 border-b border-[var(--border)] ps-4 pe-10 / h-12 w-full bg-transparent text-sm text-[var(--foreground)] outline-none', css: 'uif-command__search / uif-command__input', bootstrap: 'input-group border-bottom / form-control border-0', mui: '<TextField autoFocus fullWidth>' },
    { element: 'List, group label, item', tailwind: 'max-h-80 overflow-y-auto overscroll-contain p-2 / flex w-full items-center gap-3 rounded-[var(--radius-sm)] px-2 py-2 text-start text-sm', css: 'uif-command__list / uif-command__group-label / uif-command__item', bootstrap: 'list-group list-group-flush / list-group-item list-group-item-action', mui: '<List> / <ListSubheader> / <ListItemButton>' },
    { element: 'Footer + key hint', tailwind: 'flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[var(--border)] px-4 py-2 text-[11px] text-[var(--muted)]', css: 'uif-command__footer / uif-command__kbd', bootstrap: 'd-flex gap-3 border-top small text-muted / kbd', mui: '<DialogActions> / <Typography variant="caption">' },
  ],
  'stat-card': [
    { element: 'Card', tailwind: 'rounded-[var(--sc-radius)] border border-[var(--border)] bg-[var(--sc-bg)] p-[var(--sc-pad)] shadow-[var(--sc-shadow)]', css: 'uif-stat-card', bootstrap: 'card', mui: '<Paper variant="outlined" sx={{ p: 3 }}>' },
    { element: 'Label + icon', tailwind: 'truncate text-xs font-medium uppercase tracking-wide text-[var(--muted)] / grid size-8 shrink-0 place-items-center rounded-[var(--radius-sm)] bg-[var(--primary)]/10 text-[var(--primary)]', css: 'uif-stat-card__label / uif-stat-card__icon', bootstrap: 'text-uppercase small text-muted', mui: '<Typography variant="overline"> / <Avatar variant="rounded">' },
    { element: 'Value', tailwind: 'mt-2 truncate font-bold tabular-nums text-[var(--foreground)]', css: 'uif-stat-card__value', bootstrap: 'fs-3 fw-bold font-monospace', mui: '<Typography variant="h4">' },
    { element: 'Delta', tailwind: 'inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 font-medium tabular-nums', css: 'uif-stat-card__delta', bootstrap: 'badge text-bg-success', mui: '<Chip size="small" color="success">' },
  ],
  list: [
    { element: 'List', tailwind: 'space-y-[var(--ls-gap)] divide-y divide-[var(--border)] rounded-[var(--ls-radius)] border border-[var(--border)] bg-[var(--surface)]', css: 'uif-list', bootstrap: 'list-group', mui: '<List>' },
    { element: 'Row', tailwind: 'flex w-full items-center gap-[var(--ls-gap)] text-left transition-colors duration-150 hover:bg-[var(--surface-muted)]', css: 'uif-list__row', bootstrap: 'list-group-item list-group-item-action', mui: '<ListItemButton>' },
    { element: 'Body', tailwind: 'min-w-0 flex-1 space-y-0.5 / block truncate text-sm font-medium text-[var(--foreground)] / block truncate text-xs text-[var(--muted)]', css: 'uif-list__body / uif-list__label / uif-list__text', bootstrap: 'd-block text-truncate', mui: '<ListItemText primary secondary>' },
    { element: 'Meta', tailwind: 'shrink-0 text-xs text-[var(--muted)]', css: 'uif-list__meta', bootstrap: 'small text-muted ms-auto', mui: '<ListItem secondaryAction>' },
  ],
  'description-list': [
    { element: 'List', tailwind: 'grid gap-x-8 sm:grid-cols-2', css: 'uif-dl', bootstrap: 'row row-cols-1 row-cols-sm-2 gx-4', mui: '<Grid container spacing={2}>' },
    { element: 'Label', tailwind: 'shrink-0 text-xs font-medium uppercase tracking-wide text-[var(--muted)]', css: 'uif-dl__label', bootstrap: 'text-uppercase small text-muted', mui: '<Typography variant="overline">' },
    { element: 'Value', tailwind: 'flex min-w-0 flex-1 items-center gap-2 text-sm text-[var(--foreground)]', css: 'uif-dl__value', bootstrap: 'mb-0', mui: '<Typography variant="body2">' },
    { element: 'Row + edit action', tailwind: 'flex gap-3 py-2 border-b border-[var(--border)] last:border-0', css: 'uif-dl__row / uif-dl__action', bootstrap: 'd-flex gap-3 py-2 border-bottom', mui: '<ListItem secondaryAction>' },
  ],
  'tree-view': [
    { element: 'Tree', tailwind: 'group relative block', css: 'uif-tree', bootstrap: 'list-unstyled', mui: '<SimpleTreeView> (@mui/x-tree-view)' },
    { element: 'Row + label', tailwind: 'relative flex h-[var(--tv-row-h)] cursor-pointer select-none items-center gap-1.5 rounded-[var(--radius-sm)] pe-2 text-sm text-[var(--foreground)] hover:bg-[var(--surface-muted)]', css: 'uif-tree__row / uif-tree__label', bootstrap: 'list-group-item list-group-item-action', mui: '<TreeItem>' },
    { element: 'Selected row', tailwind: 'bg-[var(--primary)]/10 font-medium', css: 'uif-tree__row--selected', bootstrap: 'list-group-item active', mui: '<TreeItem selected>' },
    { element: 'Expand toggle', tailwind: 'size-3.5 shrink-0 text-[var(--muted)] transition-transform', css: 'uif-tree__toggle', bootstrap: 'btn btn-sm btn-link p-0', mui: '<TreeItem> expandIcon' },
  ],
  carousel: [
    { element: 'Root', tailwind: 'relative w-full', css: 'uif-carousel', bootstrap: 'carousel slide', mui: '<Box sx={{ position: "relative" }}>' },
    { element: 'Track', tailwind: 'flex snap-x snap-mandatory gap-[var(--cr-gap)] overflow-x-auto focus-visible:ring-2', css: 'uif-carousel__track', bootstrap: 'carousel-inner d-flex', mui: '<Stack direction="row">' },
    { element: 'Slide', tailwind: 'shrink-0 snap-start overflow-hidden rounded-[var(--cr-radius)]', css: 'uif-carousel__slide', bootstrap: 'carousel-item', mui: '<Box flex="0 0 auto">' },
    { element: 'Arrow + dot', tailwind: 'absolute top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface-raised)]/90 / h-2 rounded-full bg-[var(--primary)]', css: 'uif-carousel__btn / uif-carousel__dot', bootstrap: 'carousel-control-prev / carousel-indicators', mui: '<IconButton> + <MobileStepper>' },
  ],
  lightbox: [
    { element: 'Dialog', tailwind: 'fixed inset-0 m-0 h-full max-h-none w-full max-w-none border-0 bg-transparent backdrop:bg-[var(--overlay)] backdrop:backdrop-blur-sm', css: 'uif-lightbox', bootstrap: 'modal modal-fullscreen', mui: '<Dialog fullScreen>' },
    { element: 'Stage', tailwind: 'relative flex min-h-0 flex-1 touch-none items-center justify-center overflow-hidden p-4', css: 'uif-lightbox__stage', bootstrap: 'carousel-inner d-flex align-items-center justify-content-center', mui: '<DialogContent>' },
    { element: 'Image', tailwind: 'max-h-full max-w-full select-none object-contain transition-transform', css: 'uif-lightbox__img', bootstrap: 'img-fluid', mui: '<Box component="img">' },
    { element: 'Toolbar + thumbnail strip', tailwind: 'flex shrink-0 items-center gap-3 border-b border-[var(--border)] px-3 py-2 text-sm / flex shrink-0 gap-2 overflow-x-auto border-t border-[var(--border)] p-3', css: 'uif-lightbox__bar / uif-lightbox__btn / uif-lightbox__thumbs', bootstrap: 'd-flex align-items-center gap-3 border-bottom p-2 / btn btn-link', mui: '<AppBar position="sticky"> + <IconButton>' },
  ],
  'chat-box': [
    { element: 'Root', tailwind: 'flex h-[var(--cb-height)] flex-col overflow-hidden rounded-[var(--cb-radius)] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-sm)]', css: 'uif-chat', bootstrap: 'card', mui: '<Paper variant="outlined">' },
    { element: 'Header', tailwind: 'flex shrink-0 items-center gap-3 border-b border-[var(--border)] px-4 py-3', css: 'uif-chat__header / uif-chat__title', bootstrap: 'card-header d-flex align-items-center gap-3', mui: '<CardHeader>' },
    { element: 'Messages + typing + jump', tailwind: 'relative min-h-0 flex-1 space-y-3 overflow-y-auto p-4 / flex items-center gap-1.5 text-xs text-[var(--muted)]', css: 'uif-chat__messages / uif-chat__typing / uif-chat__jump', bootstrap: 'card-body overflow-auto', mui: '<Box sx={{ overflowY: "auto" }}>' },
    { element: 'Composer', tailwind: 'flex items-end gap-2 border-t border-[var(--border)] p-3 / max-h-32 min-h-9 flex-1 resize-none rounded-[var(--radius-lg)] border', css: 'uif-chat__composer / uif-chat__input / uif-chat__send', bootstrap: 'card-footer d-flex align-items-end gap-2 / form-control', mui: '<TextField multiline> + <IconButton>' },
  ],
  'message-bubble': [
    { element: 'Row + avatar', tailwind: 'flex items-end gap-2 / size-7 shrink-0 rounded-full object-cover', css: 'uif-bubble / uif-bubble__avatar', bootstrap: 'd-flex align-items-end gap-2', mui: '<Box sx={{ display: "flex" }}> + <Avatar>' },
    { element: 'Mine', tailwind: 'flex-row-reverse bg-[var(--primary)] text-[var(--primary-foreground)]', css: 'uif-bubble--mine', bootstrap: 'justify-content-end', mui: '<Box sx={{ justifyContent: "flex-end" }}>' },
    { element: 'Text', tailwind: 'inline-block break-words rounded-2xl px-3 py-2 text-start text-sm leading-relaxed', css: 'uif-bubble__text', bootstrap: 'p-2 rounded-4', mui: '<Paper sx={{ px: 1.5, py: 1 }}>' },
    { element: 'Meta + status', tailwind: 'flex items-center gap-1.5 text-[10px] text-[var(--muted)]', css: 'uif-bubble__meta / uif-bubble__status', bootstrap: 'small text-muted', mui: '<Typography variant="caption">' },
  ],
  'chat-widget': [
    { element: 'Wrapper', tailwind: 'fixed bottom-4 z-50 flex flex-col gap-3', css: 'uif-chat-widget', bootstrap: 'position-fixed bottom-0 end-0 p-3', mui: '<Box sx={{ position: "fixed", bottom: 16, right: 16 }}>' },
    { element: 'Launcher + unread badge', tailwind: 'relative inline-flex items-center gap-2 bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[var(--shadow-lg)] h-12 rounded-full px-4 text-sm font-medium / absolute -top-1 -end-1 grid min-w-5 place-items-center rounded-full bg-[var(--danger)]', css: 'uif-chat-widget__launcher / uif-chat-widget__badge', bootstrap: 'btn btn-primary rounded-pill / badge text-bg-danger', mui: '<Fab color="primary"> + <Badge>' },
    { element: 'Panel', tailwind: 'flex h-[520px] max-h-[calc(100dvh-2rem)] w-[var(--cw-width)] flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-lg)]', css: 'uif-chat-widget__panel', bootstrap: 'card shadow-lg', mui: '<Paper elevation={8}>' },
    { element: 'Header + close', tailwind: 'flex shrink-0 items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3', css: 'uif-chat-widget__header / uif-chat-widget__close', bootstrap: 'card-header d-flex justify-content-between align-items-center', mui: '<CardHeader action={<IconButton>}>' },
  ],
  hero: [
    { element: 'Section', tailwind: 'relative w-full overflow-hidden py-[var(--hero-pad)]', css: 'uif-hero', bootstrap: 'py-5', mui: '<Box component="section">' },
    { element: 'Inner', tailwind: 'mx-auto grid w-full max-w-6xl items-center gap-10 px-6 grid-cols-1 lg:grid-cols-2', css: 'uif-hero__inner', bootstrap: 'container row align-items-center g-5', mui: '<Container><Grid container spacing={4}>' },
    { element: 'Eyebrow, title, description', tailwind: 'inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs / text-[length:var(--hero-title)] font-bold leading-[1.05] tracking-tight text-[var(--foreground)]', css: 'uif-hero__eyebrow / uif-hero__title / uif-hero__desc', bootstrap: 'badge text-bg-light / display-4 fw-bold', mui: '<Chip> / <Typography variant="h2">' },
    { element: 'Actions', tailwind: 'flex flex-wrap items-center gap-3 pt-1', css: 'uif-hero__actions', bootstrap: 'd-flex flex-wrap gap-3', mui: '<Stack direction="row" spacing={1.5}>' },
  ],
  'pricing-card': [
    { element: 'Card', tailwind: 'relative flex min-w-0 flex-col gap-4 border bg-[var(--surface)] p-6 rounded-[var(--pc-radius)] shadow-[var(--pc-shadow)]', css: 'uif-pricing', bootstrap: 'card h-100 p-4', mui: '<Card variant="outlined">' },
    { element: 'Featured', tailwind: 'border-[var(--primary)] ring-1 ring-[var(--primary)]', css: 'uif-pricing--featured', bootstrap: 'border border-primary shadow', mui: '<Card sx={{ borderColor: "primary.main" }}>' },
    { element: 'Price', tailwind: 'flex flex-wrap items-baseline gap-1.5 text-3xl font-bold tabular-nums text-[var(--foreground)]', css: 'uif-pricing__price / uif-pricing__amount', bootstrap: 'fs-2 fw-bold', mui: '<Typography variant="h3">' },
    { element: 'Feature list', tailwind: 'space-y-2 border-t border-[var(--border)] pt-4 flex items-start gap-2 text-sm', css: 'uif-pricing__features / uif-pricing__feature', bootstrap: 'list-unstyled border-top pt-3', mui: '<List dense>' },
  ],
  'feature-grid': [
    { element: 'Grid', tailwind: 'grid grid-cols-1 gap-[var(--fg-gap)] sm:grid-cols-2 lg:grid-cols-3', css: 'uif-features__grid', bootstrap: 'row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4', mui: '<Grid container spacing={3}>' },
    { element: 'Item', tailwind: 'flex min-w-0 gap-3 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5', css: 'uif-features__item / uif-features__block', bootstrap: 'col', mui: '<Grid item>' },
    { element: 'Icon', tailwind: 'grid size-10 shrink-0 place-items-center rounded-[var(--radius-md)] bg-[var(--primary)]/10 text-[var(--primary)]', css: 'uif-features__icon', bootstrap: 'd-grid place-items-center rounded-3 bg-primary-subtle text-primary', mui: '<Avatar variant="rounded" sx={{ bgcolor: "primary.main" }}>' },
    { element: 'Title + description', tailwind: 'text-sm font-semibold text-[var(--foreground)] / line-clamp-2 text-sm leading-relaxed text-[var(--muted)]', css: 'uif-features__title / uif-features__desc', bootstrap: 'fw-semibold / text-muted small', mui: '<Typography variant="subtitle2"> + <Typography variant="body2">' },
  ],
  testimonial: [
    { element: 'Card', tailwind: 'relative flex min-w-0 flex-col gap-4 rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-sm)]', css: 'uif-testimonial', bootstrap: 'card h-100 p-4', mui: '<Card variant="outlined">' },
    { element: 'Quote', tailwind: 'text-sm leading-relaxed text-[var(--foreground)] sm:text-base', css: 'uif-testimonial__quote', bootstrap: 'blockquote mb-0', mui: '<Typography variant="body1">' },
    { element: 'Stars', tailwind: 'inline-flex items-center gap-0.5 fill-[var(--warning)] text-[var(--warning)]', css: 'uif-testimonial__stars / uif-testimonial__star--off', bootstrap: 'text-warning', mui: '<Rating readOnly>' },
    { element: 'Byline', tailwind: 'mt-auto flex items-center gap-3 / truncate text-sm font-semibold / truncate text-xs text-[var(--muted)]', css: 'uif-testimonial__byline / uif-testimonial__name / uif-testimonial__role', bootstrap: 'd-flex align-items-center gap-3 mt-auto', mui: '<Stack direction="row" spacing={1.5}> + <Avatar>' },
  ],
};

export function getComponentStyles(slug: string): StyleRow[] {
  return componentStyles[slug] ?? [];
}
