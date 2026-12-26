'use client';

import * as React from 'react';

import {
  FileUpload,
  type FileUploadProps,
  type UploadFile,
} from '@/components/ui/file-upload';

const uploaded: UploadFile[] = [
  { id: 'inv-2041', name: 'GST-invoice-INV-2041.pdf', size: 284000, type: 'application/pdf', progress: 100 },
  { id: 'pan', name: 'PAN-card-Meridian.png', size: 1120000, type: 'image/png', progress: 45 },
  { id: 'cheque', name: 'Cancelled-cheque.jpg', size: 890000, type: 'image/jpeg', error: 'Upload failed — try again.' },
];

/** Docs demo: a dropzone with limits, a compact single-file variant and a file list. */
export default function DemoFileUpload() {
  const [picked, setPicked] = React.useState<string[]>([]);

  return (
    <div className="max-w-lg space-y-8">
      <FileUpload
        label="Drop the signed agreement here or click to browse"
        hint="PDF or image, up to 5 MB each. Max 3 files."
        accept="application/pdf,image/*"
        maxSize={5 * 1024 * 1024}
        maxFiles={3}
        onFilesChange={(files) => setPicked(files.map((file) => file.name))}
      />

      {picked.length > 0 ? (
        <p className="text-xs text-[var(--muted)]">
          Chosen: {picked.join(', ')}
        </p>
      ) : null}

      <FileUpload
        variant="compact"
        label="Upload a profile photo"
        hint="JPG or PNG, up to 2 MB."
        accept="image/*"
        multiple={false}
        maxSize={2 * 1024 * 1024}
      />

      <div className="space-y-2">
        <p className="text-sm font-medium text-[var(--foreground)]">
          Attachments for claim #4821
        </p>
        <FileUpload files={uploaded} onRemove={(id) => console.log('remove', id)} />
      </div>
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel. */
export function Preview(props: Record<string, unknown>) {
  return <FileUpload {...(props as unknown as FileUploadProps)} />;
}
