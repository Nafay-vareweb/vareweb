import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireClient } from '@/lib/server/clientAccess';
import { updateReplySchema } from '@/lib/clientProjectFields';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { notifyAdminOfClientActivity } from '@/lib/server/clientNotify';
import { logClientActivity } from '@/lib/server/clientActivity';

// Where the client talks back — ClientUpdate itself stays admin/employee-
// authored (see /api/admin/.../updates), but anyone can reply in the thread
// underneath one, including the client.
export const POST = withErrorHandling(async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
  const { client, status, error } = await requireClient(req);
  if (!client) return NextResponse.json({ ok: false, error }, { status });

  const { id } = await params;
  const update = await prisma.clientUpdate.findUnique({ where: { id }, select: { clientId: true, title: true } });
  if (!update || update.clientId !== client.id) {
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
      updateId: id,
      actorType: 'CLIENT',
      actorId: client.id,
      actorName: client.name,
      message: parsed.data.message,
    },
  });

  await notifyAdminOfClientActivity(client.name, 'Replied to an update', `On "${update.title}": ${parsed.data.message}`);
  await logClientActivity({
    clientId: client.id,
    actorType: 'CLIENT',
    actorId: client.id,
    actorName: client.name,
    action: 'update.replied',
    detail: `On "${update.title}": ${parsed.data.message}`,
  });

  return NextResponse.json({ ok: true, reply }, { status: 201 });
});
