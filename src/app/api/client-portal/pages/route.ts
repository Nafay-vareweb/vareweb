import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireClient } from '@/lib/server/clientAccess';
import { clientPageSchema } from '@/lib/clientProjectFields';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { logClientActivity } from '@/lib/server/clientActivity';

// Sections nested under each page, ordered; files nested under each section
// plus the page's own general/unsectioned files — this shape is shared by
// the admin and employee-portal equivalents (see clientRecords-style reuse
// note: kept inline per-route since the include is short and route-specific
// filtering differs slightly per caller).
const PAGE_INCLUDE = {
  sections: {
    orderBy: { order: 'asc' as const },
    include: { files: { orderBy: { createdAt: 'desc' as const } } },
  },
  files: { orderBy: { createdAt: 'desc' as const } },
};

export const GET = withErrorHandling(async (req: NextRequest) => {
  const { client, status, error } = await requireClient(req);
  if (!client) return NextResponse.json({ ok: false, error }, { status });

  const pages = await prisma.clientPage.findMany({
    where: { clientId: client.id },
    orderBy: { createdAt: 'asc' },
    include: PAGE_INCLUDE,
  });
  return NextResponse.json({ ok: true, pages });
});

export const POST = withErrorHandling(async (req: NextRequest) => {
  const { client, status, error } = await requireClient(req);
  if (!client) return NextResponse.json({ ok: false, error }, { status });

  const parsed = clientPageSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' },
      { status: 400 }
    );
  }

  const page = await prisma.clientPage.create({
    data: { clientId: client.id, ...parsed.data },
    include: PAGE_INCLUDE,
  });

  await logClientActivity({
    clientId: client.id,
    actorType: 'CLIENT',
    actorId: client.id,
    actorName: client.name,
    action: 'page.created',
    detail: page.name,
  });

  return NextResponse.json({ ok: true, page }, { status: 201 });
});
