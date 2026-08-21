import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { clientSectionSchema } from '@/lib/clientProjectFields';

export const POST = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string; pageId: string }> }) => {
    const { id, pageId } = await params;
    const page = await prisma.clientPage.findUnique({ where: { id: pageId }, select: { clientId: true } });
    if (!page || page.clientId !== id) {
      return NextResponse.json({ ok: false, error: 'Page not found.' }, { status: 404 });
    }

    const parsed = clientSectionSchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' },
        { status: 400 }
      );
    }

    const section = await prisma.clientPageSection.create({ data: { pageId, ...parsed.data }, include: { files: true } });
    return NextResponse.json({ ok: true, section }, { status: 201 });
  }
);
