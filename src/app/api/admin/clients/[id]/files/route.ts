import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { processClientUpload } from '@/lib/server/clientFiles';
import { getAdminActor } from '@/lib/server/auditLog';

export const GET = withErrorHandling(
  async (_req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    const files = await prisma.clientFile.findMany({ where: { clientId: id }, orderBy: { createdAt: 'desc' } });
    return NextResponse.json({ ok: true, files });
  }
);

export const POST = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    const client = await prisma.client.findUnique({ where: { id }, select: { id: true } });
    if (!client) {
      return NextResponse.json({ ok: false, error: 'Client not found.' }, { status: 404 });
    }

    const actor = await getAdminActor(req);
    if (!actor) {
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }

    return processClientUpload(req, {
      clientId: id,
      uploadedByType: 'ADMIN',
      uploadedById: actor.actorId,
      uploadedByName: actor.actorName,
    });
  }
);
