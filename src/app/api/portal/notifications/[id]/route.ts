import { NextRequest } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { requireActiveEmployeeSession } from '@/lib/server/employeeAccess';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';

type Ctx = { params: Promise<{ id: string }> };

const patchSchema = z.object({ isRead: z.boolean() });

// Ownership is enforced by including employeeId in every WHERE — an id
// belonging to someone else simply matches nothing and returns 404, without
// revealing whether it exists.
export const PATCH = withErrorHandling(async (req: NextRequest, { params }: Ctx) => {
  const session = await requireActiveEmployeeSession(req);
  if (!session) return noStoreJson({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const parsed = patchSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return noStoreJson({ ok: false, error: 'Invalid data.' }, { status: 400 });

  const { count } = await prisma.notification.updateMany({
    where: { id, employeeId: session.sub, deletedAt: null },
    data: { isRead: parsed.data.isRead, readAt: parsed.data.isRead ? new Date() : null },
  });
  if (count === 0) return noStoreJson({ ok: false, error: 'Notification not found.' }, { status: 404 });

  return noStoreJson({ ok: true });
});

export const DELETE = withErrorHandling(async (req: NextRequest, { params }: Ctx) => {
  const session = await requireActiveEmployeeSession(req);
  if (!session) return noStoreJson({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const { count } = await prisma.notification.updateMany({
    where: { id, employeeId: session.sub, deletedAt: null },
    data: { deletedAt: new Date() },
  });
  if (count === 0) {
    // Already deleted (e.g. a second tab, or a retried request) is success
    // from the caller's point of view; only a foreign/unknown id is a 404.
    const mine = await prisma.notification.findFirst({ where: { id, employeeId: session.sub }, select: { id: true } });
    if (!mine) return noStoreJson({ ok: false, error: 'Notification not found.' }, { status: 404 });
  }

  return noStoreJson({ ok: true });
});
