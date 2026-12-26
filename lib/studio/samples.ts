/**
 * UI Farm — Studio sample data.
 *
 * The starting value for every `json` control, keyed `slug` then prop. The
 * docs examples and the Studio share this one source, so the data a visitor
 * sees in the panel is the same data the demo renders.
 */

export const samples: Record<string, Record<string, unknown>> = {
  select: {
    options: [
      { label: 'Starter', value: 'starter' },
      { label: 'Growth', value: 'growth' },
      { label: 'Enterprise', value: 'enterprise' },
    ],
  },
  'dropdown-menu': {
    items: [
      { label: 'View invoice', shortcut: '⌘V' },
      { label: 'Edit details', shortcut: '⌘E' },
      { label: 'Duplicate' },
      { label: 'Delete', danger: true, separatorBefore: true },
    ],
  },
  'data-table': {
    columns: [
      { key: 'id', header: 'Invoice', sortable: true },
      { key: 'client', header: 'Client', sortable: true },
      { key: 'amount', header: 'Amount', type: 'currency', align: 'right', sortable: true },
      { key: 'status', header: 'Status', type: 'badge', badgeTones: { Paid: 'success', Pending: 'warning', Overdue: 'danger' } },
    ],
    data: [
      { id: 'INV-2041', client: 'Meridian Retail', amount: 124000, status: 'Paid' },
      { id: 'INV-2042', client: 'Kavya Textiles', amount: 86500, status: 'Pending' },
      { id: 'INV-2043', client: 'Orbit Logistics', amount: 210000, status: 'Paid' },
      { id: 'INV-2044', client: 'Sunrise Foods', amount: 42000, status: 'Overdue' },
    ],
  },
};

export default samples;
