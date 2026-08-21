import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireClient } from '@/lib/server/clientAccess';
import { clientSectionSchema } from '@/lib/clientProjectFields';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { logClientActivity } from '@/lib/server/clientActivity';

export const POST = withErrorHandling(async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
  const { client, status, error } = await requireClient(req);
  if (!client) return NextResponse.json({ ok: false, error }, { status });

  const { id } = await params;
  const page = await prisma.clientPage.findUnique({ where: { id }, select: { clientId: true, name: true } });
  if (!page || page.clientId !== client.id) {
    return NextResponse.json({ ok: false, error: 'Page not found.' }, { status: 404 });
  }

  const parsed = clientSectionSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' },
      { status: 400 }
    );
  }

  const section = await prisma.clientPageSection.create({
    data: { pageId: id, ...parsed.data },
    include: { files: true },
  });

  await logClientActivity({
    clientId: client.id,
    actorType: 'CLIENT',
    actorId: client.id,
    actorName: client.name,
    action: 'section.created',
    detail: `"${section.label}" on ${page.name}`,
  });

  return NextResponse.json({ ok: true, section }, { status: 201 });
});
