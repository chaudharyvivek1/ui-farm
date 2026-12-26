'use client';

import * as React from 'react';

import { TreeView, type TreeNode, type TreeViewProps } from '@/components/ui/tree-view';

function FolderIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
      <path d="M14 3v5h5" />
    </svg>
  );
}

const catalog: TreeNode[] = [
  {
    id: 'apparel',
    label: 'Apparel',
    icon: <FolderIcon />,
    children: [
      {
        id: 'apparel-men',
        label: 'Men',
        icon: <FolderIcon />,
        children: [
          { id: 'apparel-men-kurta', label: 'Kurta sets', icon: <FileIcon /> },
          { id: 'apparel-men-shirts', label: 'Formal shirts', icon: <FileIcon /> },
        ],
      },
      {
        id: 'apparel-women',
        label: 'Women',
        icon: <FolderIcon />,
        children: [
          { id: 'apparel-women-saree', label: 'Sarees', icon: <FileIcon /> },
          { id: 'apparel-women-kurti', label: 'Kurtis', icon: <FileIcon /> },
        ],
      },
      { id: 'apparel-archive', label: 'Archive (read only)', icon: <FolderIcon />, disabled: true },
    ],
  },
  {
    id: 'home',
    label: 'Home and kitchen',
    icon: <FolderIcon />,
    children: [
      { id: 'home-cookware', label: 'Cookware', icon: <FileIcon /> },
      { id: 'home-storage', label: 'Storage', icon: <FileIcon /> },
    ],
  },
  { id: 'electronics', label: 'Electronics', icon: <FolderIcon /> },
];

/** Shown on the docs page. */
export default function DemoTreeView() {
  const [selected, setSelected] = React.useState('apparel-women-saree');

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-3">
        <TreeView
          nodes={catalog}
          selectedId={selected}
          onSelect={(node) => setSelected(node.id)}
          defaultExpandedIds={['apparel', 'apparel-women']}
          label="Product categories"
        />
      </div>

      <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-3">
        <TreeView
          nodes={catalog}
          size="sm"
          guides={false}
          defaultExpandedIds={['home']}
          label="Product categories, compact"
        />
      </div>
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel. */
export function Preview(props: Record<string, unknown>) {
  return <TreeView {...(props as unknown as TreeViewProps)} />;
}
