import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { CLIENTS_ROLES } from '@/lib/roles';
import { notifyClientOfUpdate } from '@/lib/server/clientNotify';
import { logClientActivity } from '@/lib/server/clientActivity';

const schema = z.object({
  title: z.string().trim().min(1, 'Title is required.'),
  message: z.string().trim().min(1, 'Message is required.'),
});

export const POST = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const access = await requireEmployeeWithRole(req, CLIENTS_ROLES);
    if (!access.employee) {
      return NextResponse.json({ ok: false, error: access.error }, { status: access.status });
    }

    const { id } = await params;
    const parsed = schema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' },
        { status: 400 }
      );
    }

    const client = await prisma.client.findUnique({ where: { id }, select: { id: true } });
    if (!client) {
      return NextResponse.json({ ok: false, error: 'Client not found.' }, { status: 404 });
    }

    const update = await prisma.clientUpdate.create({
      data: {
        clientId: id,
        actorType: 'EMPLOYEE',
        actorId: access.employee.id,
        actorName: access.employee.name,
        title: parsed.data.title,
        message: parsed.data.message,
      },
    });

    await notifyClientOfUpdate(id, parsed.data.title, parsed.data.message, access.employee.name);
    await logClientActivity({
      clientId: id,
      actorType: 'EMPLOYEE',
      actorId: access.employee.id,
      actorName: access.employee.name,
      action: 'update.posted',
      detail: parsed.data.title,
    });

    return NextResponse.json({ ok: true, update }, { status: 201 });
  }
);
