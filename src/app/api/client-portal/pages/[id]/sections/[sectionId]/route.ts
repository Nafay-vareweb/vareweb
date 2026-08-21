import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireClient } from '@/lib/server/clientAccess';
import { clientSectionPatchSchema } from '@/lib/clientProjectFields';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { logClientActivity } from '@/lib/server/clientActivity';

async function loadOwnSection(clientId: string, pageId: string, sectionId: string) {
  const section = await prisma.clientPageSection.findUnique({
    where: { id: sectionId },
    include: { page: { select: { clientId: true } } },
  });
  if (!section || section.pageId !== pageId || section.page.clientId !== clientId) return null;
  return section;
}

export const PATCH = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string; sectionId: string }> }) => {
    const { client, status, error } = await requireClient(req);
    if (!client) return NextResponse.json({ ok: false, error }, { status });

    const { id, sectionId } = await params;
    const existing = await loadOwnSection(client.id, id, sectionId);
    if (!existing) {
      return NextResponse.json({ ok: false, error: 'Section not found.' }, { status: 404 });
    }

    const parsed = clientSectionPatchSchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' },
        { status: 400 }
      );
    }

    const section = await prisma.clientPageSection.update({
      where: { id: sectionId },
      data: parsed.data,
      include: { files: true },
    });

    if (parsed.data.content !== undefined) {
      await logClientActivity({
        clientId: client.id,
        actorType: 'CLIENT',
        actorId: client.id,
        actorName: client.name,
        action: 'section.updated',
        detail: `"${section.label}"`,
      });
    }

    return NextResponse.json({ ok: true, section });
  }
);

export const DELETE = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string; sectionId: string }> }) => {
    const { client, status, error } = await requireClient(req);
    if (!client) return NextResponse.json({ ok: false, error }, { status });

    const { id, sectionId } = await params;
    const existing = await loadOwnSection(client.id, id, sectionId);
    if (!existing) {
      return NextResponse.json({ ok: false, error: 'Section not found.' }, { status: 404 });
    }

    // Files attached to this section are unlinked, not deleted (schema
    // onDelete: SetNull) — they stay visible in the general Files list.
    await prisma.clientPageSection.delete({ where: { id: sectionId } });
    return NextResponse.json({ ok: true });
  }
);
