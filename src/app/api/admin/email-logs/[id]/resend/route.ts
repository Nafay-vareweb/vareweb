import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { resendEmail } from '@/lib/server/email/outbox';
import { prisma } from '@/lib/prisma';

type Ctx = { params: Promise<{ id: string }> };

// Deliberate, admin-initiated resend: a new outbox row with the same
// content (the original keeps its history). Never automatic.
export const POST = withErrorHandling(async (_req: NextRequest, { params }: Ctx) => {
  const { id } = await params;
  const exists = await prisma.emailLog.findUnique({ where: { id }, select: { id: true, html: true } });
  if (!exists) return noStoreJson({ ok: false, error: 'Email not found.' }, { status: 404 });
  if (!exists.html) return noStoreJson({ ok: false, error: 'This message is older than the 90-day retention window and can no longer be resent.' }, { status: 410 });
  const result = await resendEmail(id);
  if (result.status !== 'ACCEPTED') {
    return noStoreJson({ ok: false, error: result.error || `Not sent (${String(result.status).toLowerCase()}).` }, { status: 502 });
  }
  return noStoreJson({ ok: true, result });
});
