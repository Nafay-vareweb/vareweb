'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

function initialsOf(name: string | null | undefined) {
  // Letters and digits only, so "[TEST] Jane" or "Jane (QA)" still give "TJ"/"JQ".
  const parts = (name ?? '')
    .trim()
    .split(/\s+/)
    .map((p) => p.replace(/[^\p{L}\p{N}]/gu, ''))
    .filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return (parts[0] ?? '?').slice(0, 2).toUpperCase();
}

/** Profile photo with an initials fallback — also used when the image URL is broken. */
export function PersonAvatar({ src, name, className }: { src?: string | null; name?: string | null; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (src && !failed) {
    return <img src={src} alt="" onError={() => setFailed(true)} className={cn('shrink-0 rounded-full border object-cover', className)} />;
  }
  return (
    <span className={cn('flex shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-semibold text-accent-foreground', className)} aria-hidden>
      {initialsOf(name)}
    </span>
  );
}
