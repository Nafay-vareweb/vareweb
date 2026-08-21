import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';

// Admin can delete any file on the client's record, from either side —
// unlike the client-portal DELETE route, which only allows deleting the
// client's own uploads.
export const DELETE = withErrorHandling(
  async (_req: NextRequest, { params }: { params: Promise<{ id: string; fileId: string }> }) => {
    const { id, fileId } = await params;
    const file = await prisma.clientFile.findUnique({ where: { id: fileId } });
    if (!file || file.clientId !== id) {
      return NextResponse.json({ ok: false, error: 'File not found.' }, { status: 404 });
    }
    await prisma.clientFile.delete({ where: { id: fileId } });
    return NextResponse.json({ ok: true });
  }
);
