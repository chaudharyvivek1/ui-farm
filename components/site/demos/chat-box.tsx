'use client';

import * as React from 'react';

import { ChatBox, type ChatMessage, type ChatBoxProps } from '@/components/ui/chat-box';

const seed: ChatMessage[] = [
  {
    id: 'm-1',
    authorId: 'priya',
    authorName: 'Priya Nair',
    time: '10:42',
    content: 'Rohit, the Meridian Retail invoice INV-2041 is ready for review — ₹1,24,500 with GST.',
  },
  {
    id: 'm-2',
    authorId: 'me',
    time: '10:43',
    status: 'sent',
    content: 'Perfect. Send it across and I will clear it before the 18th.',
  },
  {
    id: 'm-3',
    authorId: 'priya',
    authorName: 'Priya Nair',
    time: '10:44',
    status: 'sent',
    content: 'Sent, with the signed PO attached.',
    attachments: [{ name: 'PO-2041-meridian.pdf', url: 'https://example.com/po-2041.pdf', size: 248320 }],
  },
];

/** Shown on the docs page. */
export default function DemoChatBox() {
  const [messages, setMessages] = React.useState<ChatMessage[]>(seed);

  const send = (text: string) => {
    setMessages((current) => [
      ...current,
      {
        id: `m-${current.length + 1}`,
        authorId: 'me',
        time: '10:52',
        status: 'sent',
        content: text,
      },
    ]);
  };

  return (
    <div className="mx-auto max-w-md">
      <ChatBox
        messages={messages}
        onSend={send}
        onAttach={(files) =>
          setMessages((current) => [
            ...current,
            {
              id: `m-${current.length + 1}`,
              authorId: 'me',
              status: 'sending',
              content: `Attached ${files.length} file${files.length === 1 ? '' : 's'}.`,
            },
          ])
        }
        height={440}
        radius="lg"
        typing
        typingLabel="Priya is typing..."
        header={
          <>
            <span
              aria-hidden="true"
              className="grid size-9 place-items-center rounded-full bg-[var(--primary)]/12 text-xs font-semibold text-[var(--primary)]"
            >
              PN
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-[var(--foreground)]">
                Priya Nair
              </span>
              <span className="block text-xs text-[var(--muted)]">Accounts · online</span>
            </span>
          </>
        }
      />
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel. */
export function Preview(props: Record<string, unknown>) {
  return <ChatBox {...(props as unknown as ChatBoxProps)} />;
}
