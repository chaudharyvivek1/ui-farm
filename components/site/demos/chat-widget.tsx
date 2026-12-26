'use client';

import * as React from 'react';

import { ChatWidget, type ChatWidgetProps } from '@/components/ui/chat-widget';

/** A tiny stand-in thread, so the demo needs no other component. */
function Thread() {
  return (
    <div className="flex h-full flex-col justify-between gap-3 p-4">
      <div className="space-y-3">
        <p className="max-w-[85%] rounded-2xl rounded-bl-sm bg-[var(--surface-muted)] px-3 py-2 text-sm text-[var(--foreground)]">
          Hi! I need help with invoice INV-2041 for Meridian Retail.
        </p>
        <p className="ms-auto max-w-[85%] rounded-2xl rounded-br-sm bg-[var(--primary)] px-3 py-2 text-sm text-[var(--primary-foreground)]">
          Sure — it is ready for review, ₹1,24,500 with GST.
        </p>
      </div>
      <p className="text-xs text-[var(--muted)]">
        Priya replies within a few minutes, 9:00–21:00 IST.
      </p>
    </div>
  );
}

/** Shown on the docs page. */
export default function DemoChatWidget() {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="relative min-h-[420px] rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] p-6">
      <p className="text-sm text-[var(--muted)]">
        The widget pins itself to the bottom-right corner of the viewport, so it floats over this
        page — use the launcher to open it, Escape to close.
      </p>

      <ChatWidget
        open={open}
        onOpenChange={setOpen}
        title="Chat with us"
        subtitle="Sales support · replies in a few minutes"
        unread={3}
        teaser="Priya from support can help with your invoice in about two minutes."
        teaserDelay={2500}
        size="md"
        position="bottom-right"
      >
        <Thread />
      </ChatWidget>
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel. */
export function Preview(props: Record<string, unknown>) {
  return (
    <ChatWidget {...(props as unknown as ChatWidgetProps)}>
      <div className="grid h-full place-items-center p-4 text-sm text-[var(--muted)]">
        Your conversation goes here.
      </div>
    </ChatWidget>
  );
}
