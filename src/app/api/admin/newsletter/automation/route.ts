import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { getAdminActor } from '@/lib/server/auditLog';
import { getNewsletterAutomationOverview, updateNewsletterAutomation } from '@/lib/server/newsletter/handlers';

export const GET = withErrorHandling(async () => {
  return noStoreJson({ ok: true, ...(await getNewsletterAutomationOverview()) });
});

export const PATCH = withErrorHandling(async (req: NextRequest) => {
  const actor = await getAdminActor(req);
  const result = await updateNewsletterAutomation(await req.json().catch(() => null), actor?.actorName ?? 'Admin');
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true, ...result.data });
});
