import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { updateReplySchema } from '@/lib/clientProjectFields';
import { getAdminActor } from '@/lib/server/auditLog';
import { notifyClientOfReply } from '@/lib/server/clientNotify';

export const POST = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string; updateId: string }> }) => {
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

    const actor = await getAdminActor(req);
    if (!actor) {
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }

    const reply = await prisma.clientUpdateReply.create({
      data: {
        updateId,
        actorType: 'ADMIN',
        actorId: actor.actorId,
        actorName: actor.actorName,
        message: parsed.data.message,
      },
    });

    await notifyClientOfReply(id, update.title, parsed.data.message, actor.actorName);

    return NextResponse.json({ ok: true, reply }, { status: 201 });
  }
);
