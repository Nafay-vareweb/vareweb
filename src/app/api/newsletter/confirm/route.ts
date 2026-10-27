import { NextRequest, NextResponse } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { confirmSubscriber } from '@/lib/server/newsletter/subscribers';

// GET-mutates on purpose: a confirm link low-risk enough that a corporate
// link-scanner pre-visiting it just confirms a real signup slightly early.
// The unsubscribe link is the one that needs a page + explicit click — see
// src/app/newsletter/unsubscribe/page.tsx.
export const GET = withErrorHandling(async (req: NextRequest) => {
  const token = req.nextUrl.searchParams.get('token') ?? '';
  const result = token ? await confirmSubscriber(token) : { ok: false as const, reason: 'not-found' as const };
  const url = new URL('/newsletter/confirmed', req.url);
  if (!result.ok) url.searchParams.set('ok', '0');
  return NextResponse.redirect(url);
});
