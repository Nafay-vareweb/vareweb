import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { getAdminActor } from '@/lib/server/auditLog';
import { notifyClientOfUpdate } from '@/lib/server/clientNotify';

export const GET = withErrorHandling(
  async (_req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    const updates = await prisma.clientUpdate.findMany({
      where: { clientId: id },
      orderBy: { createdAt: 'desc' },
      include: { replies: { orderBy: { createdAt: 'asc' } } },
    });
    return NextResponse.json({ ok: true, updates });
  }
);

const schema = z.object({
  title: z.string().trim().min(1, 'Title is required.'),
  message: z.string().trim().min(1, 'Message is required.'),
});

export const POST = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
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

    const actor = await getAdminActor(req);
    if (!actor) {
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }

    const update = await prisma.clientUpdate.create({
      data: {
        clientId: id,
        actorType: 'ADMIN',
        actorId: actor.actorId,
        actorName: actor.actorName,
        title: parsed.data.title,
        message: parsed.data.message,
      },
    });

    await notifyClientOfUpdate(id, parsed.data.title, parsed.data.message, actor.actorName);

    return NextResponse.json({ ok: true, update }, { status: 201 });
  }
);
