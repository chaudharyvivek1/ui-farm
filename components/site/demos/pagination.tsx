'use client';

import * as React from 'react';

import { Pagination, type PaginationProps } from '@/components/ui/pagination';

const invoiceRow =
  'flex items-center justify-between gap-3 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm';

export default function DemoPagination() {
  const [page, setPage] = React.useState(3);
  const [pageSize, setPageSize] = React.useState(20);
  const totalItems = 312;

  const first = (page - 1) * pageSize + 1;
  const last = Math.min(page * pageSize, totalItems);
  const rows = Array.from({ length: Math.min(4, last - first + 1) }, (_, index) => first + index);

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        {rows.map((row) => (
          <div key={row} className={invoiceRow}>
            <span className="font-medium text-[var(--foreground)]">INV-{2000 + row}</span>
            <span className="text-[var(--muted)]">Meridian Retail</span>
          </div>
        ))}
      </div>

      <Pagination
        page={page}
        pageCount={Math.ceil(totalItems / pageSize)}
        onPageChange={setPage}
        totalItems={totalItems}
        pageSize={pageSize}
        pageSizeOptions={[10, 20, 50]}
        onPageSizeChange={(size) => {
          setPageSize(size);
          setPage(1);
        }}
        siblingCount={1}
        variant="outline"
      />

      <div className="space-y-3 rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] p-4">
        <p className="text-xs uppercase tracking-wider text-[var(--muted)]">
          Other variants
        </p>
        <Pagination
          page={page}
          pageCount={Math.ceil(totalItems / pageSize)}
          onPageChange={setPage}
          showRange={false}
          variant="ghost"
          size="sm"
          radius="full"
        />
        <Pagination
          page={page}
          pageCount={Math.ceil(totalItems / pageSize)}
          onPageChange={setPage}
          showRange={false}
          variant="solid"
          size="lg"
          radius="sm"
          siblingCount={0}
        />
        <Pagination
          page={1}
          pageCount={1}
          onPageChange={() => {}}
          showRange={false}
          disabled
        />
      </div>
    </div>
  );
}

/** Studio preview: the props straight into the component. */
export function Preview(props: Record<string, unknown>) {
  const { page: initialPage, ...rest } = props;
  const [page, setPage] = React.useState(Number(initialPage ?? 3));

  return (
    <Pagination
      totalItems={312}
      pageSize={20}
      {...(rest as unknown as PaginationProps)}
      page={page}
      onPageChange={(next) => {
        setPage(next);
        (props.onPageChange as PaginationProps['onPageChange'])?.(next);
      }}
    />
  );
}
