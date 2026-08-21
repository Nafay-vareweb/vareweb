import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { adminCredentialSchema } from '@/lib/clientProjectFields';
import { toCredentialResponse, encryptPasswordInput } from '@/lib/server/clientCredentials';

export const GET = withErrorHandling(
  async (_req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    const rows = await prisma.clientCredential.findMany({ where: { clientId: id }, orderBy: { createdAt: 'asc' } });
    return NextResponse.json({ ok: true, credentials: rows.map(toCredentialResponse) });
  }
);

export const POST = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    const client = await prisma.client.findUnique({ where: { id }, select: { id: true } });
    if (!client) {
      return NextResponse.json({ ok: false, error: 'Client not found.' }, { status: 404 });
    }

    const parsed = adminCredentialSchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' },
        { status: 400 }
      );
    }
    const { label, isNeeded, username, password, notes } = parsed.data;

    const row = await prisma.clientCredential.create({
      data: {
        clientId: id,
        label,
        isNeeded: isNeeded ?? true,
        addedBy: 'ADMIN',
        username: username || null,
        notes: notes || null,
        ...encryptPasswordInput(password),
      },
    });

    return NextResponse.json({ ok: true, credential: toCredentialResponse(row) }, { status: 201 });
  }
);
