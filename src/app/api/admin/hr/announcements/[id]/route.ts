import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { logActivity, getAdminActor } from '@/lib/server/auditLog';
import { isRecordNotFound } from '@/lib/server/prismaErrors';

const schema = z.object({
  title: z.string().trim().min(1).optional(),
  body: z.string().trim().min(1).optional(),
});

export const PATCH = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    const parsed = schema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: 'Invalid data.' }, { status: 400 });
    }
    try {
      // Keep every employee's bell copy in step with the edited announcement
      // (it used to keep showing the original wording forever).
      const [announcement] = await prisma.$transaction([
        prisma.announcement.update({ where: { id }, data: parsed.data }),
        prisma.notification.updateMany({ where: { announcementId: id }, data: parsed.data }),
      ]);
      return NextResponse.json({ ok: true, announcement });
    } catch (err) {
      if (isRecordNotFound(err)) {
        return NextResponse.json({ ok: false, error: 'Announcement not found.' }, { status: 404 });
      }
      throw err;
    }
  }
);

export const DELETE = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    let deletedTitle: string;
    try {
      // The Notification.announcementId FK cascades on its own; deleting the
      // rows explicitly in the same transaction makes the guarantee
      // independent of the database's FK enforcement.
      const [, deleted] = await prisma.$transaction([
        prisma.notification.deleteMany({ where: { announcementId: id } }),
        prisma.announcement.delete({ where: { id } }),
      ]);
      deletedTitle = deleted.title;
    } catch (err) {
      if (isRecordNotFound(err)) {
        return NextResponse.json({ ok: false, error: 'Announcement not found.' }, { status: 404 });
      }
      throw err;
    }

    const actor = await getAdminActor(req);
    if (actor) {
      await logActivity({
        actorType: 'ADMIN',
        ...actor,
        action: 'announcement.deleted',
        targetType: 'Announcement',
        targetId: id,
        detail: { title: deletedTitle },
      });
    }
    return NextResponse.json({ ok: true });
  }
);
