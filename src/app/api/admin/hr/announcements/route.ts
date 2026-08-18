import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { logActivity, getAdminActor } from '@/lib/server/auditLog';
import { notifyAllEmployees } from '@/lib/server/notify';

export const GET = withErrorHandling(async () => {
  const announcements = await prisma.announcement.findMany({ orderBy: { createdAt: 'desc' } });
  return NextResponse.json({ ok: true, announcements });
});

const schema = z.object({
  title: z.string().trim().min(1, 'Title is required.'),
  body: z.string().trim().min(1, 'Body is required.'),
});

export const POST = withErrorHandling(async (req: NextRequest) => {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' },
      { status: 400 }
    );
  }

  const announcement = await prisma.announcement.create({ data: parsed.data });

  const actor = await getAdminActor(req);
  if (actor) {
    await logActivity({
      actorType: 'ADMIN',
      ...actor,
      action: 'announcement.created',
      targetType: 'Announcement',
      targetId: announcement.id,
      detail: { title: announcement.title },
    });
  }

  await notifyAllEmployees({
    type: 'ANNOUNCEMENT',
    title: announcement.title,
    body: announcement.body,
    link: '/portal/announcements',
  });

  return NextResponse.json({ ok: true, announcement }, { status: 201 });
});
