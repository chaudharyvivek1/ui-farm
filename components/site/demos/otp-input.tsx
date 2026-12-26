'use client';

import * as React from 'react';

import { OtpInput, type OtpInputProps } from '@/components/ui/otp-input';

/** Docs demo: the SMS code step, a filled code with a dash and a masked PIN. */
export default function DemoOtpInput() {
  const [code, setCode] = React.useState('');
  const [verified, setVerified] = React.useState(false);

  return (
    <div className="max-w-md space-y-8">
      <div className="space-y-2">
        <p className="text-sm font-medium text-[var(--foreground)]">
          Enter the 6-digit code sent to +91 98765 43210
        </p>
        <OtpInput
          value={code}
          onValueChange={setCode}
          onComplete={() => setVerified(true)}
          separatorAfter={3}
          label="Verification code"
          autoFocus={false}
        />
        <p className="text-xs text-[var(--muted)]">
          {verified ? 'Code entered — verifying…' : 'Did not get it? Resend in 0:24'}
        </p>
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium text-[var(--foreground)]">Reference code (4 digits)</p>
        <OtpInput length={4} defaultValue="4821" size="sm" label="Reference code" autoFocus={false} />
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium text-[var(--foreground)]">UPI PIN</p>
        <OtpInput length={4} size="lg" mask invalid label="UPI PIN" autoFocus={false} />
        <p className="text-xs text-[var(--danger)]">The PIN you entered is incorrect.</p>
      </div>
    </div>
  );
}

/** Rendered by the Studio canvas with the props from the control panel. */
export function Preview(props: Record<string, unknown>) {
  return <OtpInput {...({ autoFocus: false, ...props } as unknown as OtpInputProps)} />;
}
