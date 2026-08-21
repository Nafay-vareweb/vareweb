import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireClient } from '@/lib/server/clientAccess';
import { processClientUpload } from '@/lib/server/clientFiles';
import { withErrorHandling } from '@/lib/server/apiHandler';

export const GET = withErrorHandling(async (req: NextRequest) => {
  const { client, status, error } = await requireClient(req);
  if (!client) return NextResponse.json({ ok: false, error }, { status });

  const files = await prisma.clientFile.findMany({
    where: { clientId: client.id },
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json({ ok: true, files });
});

export const POST = withErrorHandling(async (req: NextRequest) => {
  const { client, status, error } = await requireClient(req);
  if (!client) return NextResponse.json({ ok: false, error }, { status });

  return processClientUpload(req, {
    clientId: client.id,
    uploadedByType: 'CLIENT',
    uploadedById: client.id,
    uploadedByName: client.name,
  });
});
