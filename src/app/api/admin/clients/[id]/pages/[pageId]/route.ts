import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { clientPagePatchSchema } from '@/lib/clientProjectFields';

export const PATCH = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string; pageId: string }> }) => {
    const { id, pageId } = await params;
    const existing = await prisma.clientPage.findUnique({ where: { id: pageId } });
    if (!existing || existing.clientId !== id) {
      return NextResponse.json({ ok: false, error: 'Page not found.' }, { status: 404 });
    }

    const parsed = clientPagePatchSchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' },
        { status: 400 }
      );
    }

    const page = await prisma.clientPage.update({ where: { id: pageId }, data: parsed.data });
    return NextResponse.json({ ok: true, page });
  }
);

export const DELETE = withErrorHandling(
  async (_req: NextRequest, { params }: { params: Promise<{ id: string; pageId: string }> }) => {
    const { id, pageId } = await params;
    const existing = await prisma.clientPage.findUnique({ where: { id: pageId } });
    if (!existing || existing.clientId !== id) {
      return NextResponse.json({ ok: false, error: 'Page not found.' }, { status: 404 });
    }
    await prisma.clientPage.delete({ where: { id: pageId } });
    return NextResponse.json({ ok: true });
  }
);
