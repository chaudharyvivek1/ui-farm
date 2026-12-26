import * as React from 'react';

import { MessageBubble, type MessageBubbleProps } from '@/components/ui/message-bubble';

/** Shown on the docs page. */
export default function DemoMessageBubble() {
  return (
    <div className="mx-auto max-w-md space-y-4 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4">
      <MessageBubble
        side="incoming"
        author="Priya Nair"
        showAuthor
        avatar="/team/priya.jpg"
        time="10:42"
        content="Rohit, the Meridian Retail invoice INV-2041 is ready for review — ₹1,24,500 with GST."
      />

      <MessageBubble
        side="outgoing"
        time="10:43"
        status="sent"
        content="Perfect. Send it across and I will clear it before the 18th."
      />

      <MessageBubble
        side="outgoing"
        time="10:44"
        status="failed"
        content="Attaching the signed PO for their records."
        attachments={[
          { name: 'PO-2041-meridian.pdf', url: '/files/po-2041.pdf', size: 248320 },
          { name: 'GST-return-nov.pdf', url: '/files/gst-nov.pdf', size: 91136 },
        ]}
      />

      <MessageBubble side="system" content="Ananya Iyer joined the thread" />

      <MessageBubble
        side="incoming"
        author="Ananya Iyer"
        showAuthor
        tail={false}
        time="10:51"
        content="GST filing for November is done, so the PO can go out today."
      />
      <MessageBubble
        side="incoming"
        time="10:51"
        status="sending"
        content="I will copy the accounts team on it."
      />
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel. */
export function Preview(props: Record<string, unknown>) {
  return <MessageBubble {...(props as unknown as MessageBubbleProps)} />;
}
