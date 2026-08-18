import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireEmployeeSession } from '@/lib/auth/employee-session';
import { withErrorHandling } from '@/lib/server/apiHandler';

// Opening the notification panel marks everything read — simplest correct
// UX for this scope, no per-item read-state tracking needed in the UI.
export const POST = withErrorHandling(async (req: NextRequest) => {
  const session = await requireEmployeeSession(req);
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  await prisma.notification.updateMany({
    where: { employeeId: session.sub, isRead: false },
    data: { isRead: true },
  });

  return NextResponse.json({ ok: true });
});
