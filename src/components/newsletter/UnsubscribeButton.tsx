'use client';

import { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

// The button click (a real user gesture) is what actually mutates state —
// the page that renders this only ever did a read-only lookup, so a
// corporate link-scanner pre-visiting the emailed link can't unsubscribe
// anyone on its own.
export function UnsubscribeButton({ token, email }: { token: string; email: string }) {
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');

  const unsubscribe = async () => {
    setState('loading');
    try {
      const res = await fetch(`/api/newsletter/unsubscribe?token=${encodeURIComponent(token)}`, { method: 'POST' });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error();
      setState('done');
    } catch {
      setState('error');
    }
  };

  if (state === 'done') {
    return (
      <p className="flex items-center gap-2 text-sm font-medium text-foreground">
        <CheckCircle2 className="size-5 text-primary" aria-hidden /> {email} has been unsubscribed.
      </p>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <Button onClick={unsubscribe} disabled={state === 'loading'} variant="outline">
        {state === 'loading' && <Loader2 className="size-3.5 animate-spin" />} Unsubscribe {email}
      </Button>
      {state === 'error' && <p className="text-xs text-destructive">Something went wrong — please try again.</p>}
    </div>
  );
}
