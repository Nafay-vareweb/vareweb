import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { getAdminActor } from '@/lib/server/auditLog';
import { createIssue, listIssues } from '@/lib/server/newsletter/handlers';

export const GET = withErrorHandling(async (req: NextRequest) => {
  const url = new URL(req.url);
  return noStoreJson({ ok: true, issues: await listIssues({ includeSent: url.searchParams.get('includeSent') === 'true' }) });
});

export const POST = withErrorHandling(async (req: NextRequest) => {
  const actor = await getAdminActor(req);
  const result = await createIssue(await req.json().catch(() => null), { type: 'ADMIN', id: actor?.actorId ?? 'unknown', name: actor?.actorName ?? 'Admin' });
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true, ...result.data }, { status: result.status ?? 200 });
});
