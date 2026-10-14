import { NextRequest } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { requireActiveEmployeeSession } from '@/lib/server/employeeAccess';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';

// Large enough to undo a "Clear all" of an employee's entire history.
const schema = z.object({ ids: z.array(z.string().min(1).max(64)).min(1).max(5000) });

// "Undo" for a delete / clear-all. Only the caller's own soft-deleted rows
// can be restored, and only while they still exist (purged after 30 days).
export const POST = withErrorHandling(async (req: NextRequest) => {
  const session = await requireActiveEmployeeSession(req);
  if (!session) return noStoreJson({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return noStoreJson({ ok: false, error: 'Invalid data.' }, { status: 400 });

  const { count } = await prisma.notification.updateMany({
    where: { id: { in: parsed.data.ids }, employeeId: session.sub, deletedAt: { not: null } },
    data: { deletedAt: null },
  });

  return noStoreJson({ ok: true, restored: count });
});
