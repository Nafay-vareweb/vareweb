import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { adminCredentialPatchSchema } from '@/lib/clientProjectFields';
import { toCredentialResponse, encryptPasswordInput } from '@/lib/server/clientCredentials';

export const PATCH = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string; credId: string }> }) => {
    const { id, credId } = await params;
    const existing = await prisma.clientCredential.findUnique({ where: { id: credId } });
    if (!existing || existing.clientId !== id) {
      return NextResponse.json({ ok: false, error: 'Item not found.' }, { status: 404 });
    }

    const parsed = adminCredentialPatchSchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' },
        { status: 400 }
      );
    }
    const { label, isNeeded, username, password, notes } = parsed.data;

    const row = await prisma.clientCredential.update({
      where: { id: credId },
      data: {
        ...(label !== undefined ? { label } : {}),
        ...(isNeeded !== undefined ? { isNeeded } : {}),
        ...(username !== undefined ? { username: username || null } : {}),
        ...(notes !== undefined ? { notes: notes || null } : {}),
        ...encryptPasswordInput(password),
      },
    });

    return NextResponse.json({ ok: true, credential: toCredentialResponse(row) });
  }
);

export const DELETE = withErrorHandling(
  async (_req: NextRequest, { params }: { params: Promise<{ id: string; credId: string }> }) => {
    const { id, credId } = await params;
    const existing = await prisma.clientCredential.findUnique({ where: { id: credId } });
    if (!existing || existing.clientId !== id) {
      return NextResponse.json({ ok: false, error: 'Item not found.' }, { status: 404 });
    }
    await prisma.clientCredential.delete({ where: { id: credId } });
    return NextResponse.json({ ok: true });
  }
);
