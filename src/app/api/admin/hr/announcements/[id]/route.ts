import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { logActivity, getAdminActor } from '@/lib/server/auditLog';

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
      const announcement = await prisma.announcement.update({ where: { id }, data: parsed.data });
      return NextResponse.json({ ok: true, announcement });
    } catch {
      return NextResponse.json({ ok: false, error: 'Announcement not found.' }, { status: 404 });
    }
  }
);

export const DELETE = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    try {
      const deleted = await prisma.announcement.delete({ where: { id } });
      const actor = await getAdminActor(req);
      if (actor) {
        await logActivity({
          actorType: 'ADMIN',
          ...actor,
          action: 'announcement.deleted',
          targetType: 'Announcement',
          targetId: id,
          detail: { title: deleted.title },
        });
      }
      return NextResponse.json({ ok: true });
    } catch {
      return NextResponse.json({ ok: false, error: 'Announcement not found.' }, { status: 404 });
    }
  }
);
