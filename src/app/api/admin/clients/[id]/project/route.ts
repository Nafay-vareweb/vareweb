import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { clientProjectSchema } from '@/lib/clientProjectFields';
import { logActivity, getAdminActor } from '@/lib/server/auditLog';

// Unlike /api/client-portal/project, admin may also move the project through
// its lifecycle (`status`) — the full shared schema applies here, no field omitted.
export const PATCH = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    const parsed = clientProjectSchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' },
        { status: 400 }
      );
    }

    const client = await prisma.client.findUnique({ where: { id } });
    if (!client) {
      return NextResponse.json({ ok: false, error: 'Client not found.' }, { status: 404 });
    }

    const project = await prisma.clientProject.upsert({
      where: { clientId: id },
      create: { clientId: id, ...parsed.data },
      update: parsed.data,
    });

    if (parsed.data.status !== undefined) {
      const actor = await getAdminActor(req);
      if (actor) {
        await logActivity({
          actorType: 'ADMIN',
          ...actor,
          action: 'client.project_status_changed',
          targetType: 'Client',
          targetId: id,
          detail: { status: parsed.data.status },
        });
      }
    }

    return NextResponse.json({ ok: true, project });
  }
);
