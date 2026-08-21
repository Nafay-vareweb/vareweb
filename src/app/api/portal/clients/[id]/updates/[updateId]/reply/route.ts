import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { CLIENTS_ROLES } from '@/lib/roles';
import { updateReplySchema } from '@/lib/clientProjectFields';
import { notifyClientOfReply } from '@/lib/server/clientNotify';
import { logClientActivity } from '@/lib/server/clientActivity';

export const POST = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string; updateId: string }> }) => {
    const access = await requireEmployeeWithRole(req, CLIENTS_ROLES);
    if (!access.employee) {
      return NextResponse.json({ ok: false, error: access.error }, { status: access.status });
    }

    const { id, updateId } = await params;
    const update = await prisma.clientUpdate.findUnique({ where: { id: updateId }, select: { clientId: true, title: true } });
    if (!update || update.clientId !== id) {
      return NextResponse.json({ ok: false, error: 'Update not found.' }, { status: 404 });
    }

    const parsed = updateReplySchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' },
        { status: 400 }
      );
    }

    const reply = await prisma.clientUpdateReply.create({
      data: {
        updateId,
        actorType: 'EMPLOYEE',
        actorId: access.employee.id,
        actorName: access.employee.name,
        message: parsed.data.message,
      },
    });

    await notifyClientOfReply(id, update.title, parsed.data.message, access.employee.name);
    await logClientActivity({
      clientId: id,
      actorType: 'EMPLOYEE',
      actorId: access.employee.id,
      actorName: access.employee.name,
      action: 'update.replied',
      detail: `On "${update.title}": ${parsed.data.message}`,
    });

    return NextResponse.json({ ok: true, reply }, { status: 201 });
  }
);
