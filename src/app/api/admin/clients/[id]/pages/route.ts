import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { clientPageSchema } from '@/lib/clientProjectFields';

const PAGE_INCLUDE = {
  sections: {
    orderBy: { order: 'asc' as const },
    include: { files: { orderBy: { createdAt: 'desc' as const } } },
  },
  files: { orderBy: { createdAt: 'desc' as const } },
};

export const GET = withErrorHandling(
  async (_req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    const pages = await prisma.clientPage.findMany({
      where: { clientId: id },
      orderBy: { createdAt: 'asc' },
      include: PAGE_INCLUDE,
    });
    return NextResponse.json({ ok: true, pages });
  }
);

// Admin can add a page skeleton on the client's behalf (rare — pages are
// normally client-created), same shared schema as the client-portal route.
export const POST = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    const client = await prisma.client.findUnique({ where: { id }, select: { id: true } });
    if (!client) {
      return NextResponse.json({ ok: false, error: 'Client not found.' }, { status: 404 });
    }

    const parsed = clientPageSchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' },
        { status: 400 }
      );
    }

    const page = await prisma.clientPage.create({ data: { clientId: id, ...parsed.data }, include: PAGE_INCLUDE });
    return NextResponse.json({ ok: true, page }, { status: 201 });
  }
);
