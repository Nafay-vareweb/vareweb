import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { reorderIssues } from '@/lib/server/newsletter/handlers';

export const POST = withErrorHandling(async (req: NextRequest) => {
  const result = await reorderIssues(await req.json().catch(() => null));
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true, ...result.data });
});
