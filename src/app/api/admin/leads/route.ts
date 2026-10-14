import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { leadListQuerySchema, listLeads } from '@/lib/server/leadsQuery';

// Gated by src/proxy.ts (admin session). Server-side paging/filtering — the
// old version returned the newest 200 rows and filtered in the browser, so
// totals silently capped at 200.
export const GET = withErrorHandling(async (req: NextRequest) => {
  const parsed = leadListQuerySchema.safeParse(Object.fromEntries(req.nextUrl.searchParams));
  if (!parsed.success) {
    return noStoreJson({ ok: false, error: parsed.error.issues[0]?.message || 'Invalid filters.' }, { status: 400 });
  }
  const result = await listLeads(parsed.data, {}, { forEmployee: false });
  return noStoreJson({ ok: true, ...result });
});
