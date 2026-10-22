import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { sendTemplateTest } from '@/lib/server/email/templateHandlers';

// Sends the template (with sample data) to an address the admin enters.
export const POST = withErrorHandling(async (req: NextRequest) => {
  const body: unknown = await req.json().catch(() => null);
  const to = body && typeof body === 'object' && typeof (body as { to?: unknown }).to === 'string' ? (body as { to: string }).to : '';
  const result = await sendTemplateTest(body, to);
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true, ...result.data });
});
