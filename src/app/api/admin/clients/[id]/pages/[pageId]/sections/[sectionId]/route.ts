import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { clientSectionPatchSchema } from '@/lib/clientProjectFields';

async function loadSection(clientId: string, pageId: string, sectionId: string) {
  const section = await prisma.clientPageSection.findUnique({
    where: { id: sectionId },
    include: { page: { select: { clientId: true } } },
  });
  if (!section || section.pageId !== pageId || section.page.clientId !== clientId) return null;
  return section;
}

export const PATCH = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string; pageId: string; sectionId: string }> }) => {
    const { id, pageId, sectionId } = await params;
    const existing = await loadSection(id, pageId, sectionId);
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

    const section = await prisma.clientPageSection.update({ where: { id: sectionId }, data: parsed.data, include: { files: true } });
    return NextResponse.json({ ok: true, section });
  }
);

export const DELETE = withErrorHandling(
  async (_req: NextRequest, { params }: { params: Promise<{ id: string; pageId: string; sectionId: string }> }) => {
    const { id, pageId, sectionId } = await params;
    const existing = await loadSection(id, pageId, sectionId);
    if (!existing) {
      return NextResponse.json({ ok: false, error: 'Section not found.' }, { status: 404 });
    }
    await prisma.clientPageSection.delete({ where: { id: sectionId } });
    return NextResponse.json({ ok: true });
  }
);
