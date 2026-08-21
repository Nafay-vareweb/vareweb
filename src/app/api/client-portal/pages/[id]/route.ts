import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireClient } from '@/lib/server/clientAccess';
import { clientPagePatchSchema } from '@/lib/clientProjectFields';
import { withErrorHandling } from '@/lib/server/apiHandler';

async function loadOwnPage(clientId: string, pageId: string) {
  const page = await prisma.clientPage.findUnique({ where: { id: pageId } });
  if (!page || page.clientId !== clientId) return null;
  return page;
}

export const PATCH = withErrorHandling(async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
  const { client, status, error } = await requireClient(req);
  if (!client) return NextResponse.json({ ok: false, error }, { status });

  const { id } = await params;
  const existing = await loadOwnPage(client.id, id);
  if (!existing) {
    return NextResponse.json({ ok: false, error: 'Page not found.' }, { status: 404 });
  }

  const parsed = clientPagePatchSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' },
      { status: 400 }
    );
  }

  const page = await prisma.clientPage.update({ where: { id }, data: parsed.data });
  return NextResponse.json({ ok: true, page });
});

export const DELETE = withErrorHandling(async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
  const { client, status, error } = await requireClient(req);
  if (!client) return NextResponse.json({ ok: false, error }, { status });

  const { id } = await params;
  const existing = await loadOwnPage(client.id, id);
  if (!existing) {
    return NextResponse.json({ ok: false, error: 'Page not found.' }, { status: 404 });
  }

  // Files uploaded under this page are unlinked, not deleted (schema
  // onDelete: SetNull) — they stay visible in the general Files list.
  await prisma.clientPage.delete({ where: { id } });
  return NextResponse.json({ ok: true });
});
