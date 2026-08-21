import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireClient } from '@/lib/server/clientAccess';
import { clientCredentialValueSchema } from '@/lib/clientProjectFields';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { toCredentialResponse, encryptPasswordInput } from '@/lib/server/clientCredentials';
import { logClientActivity } from '@/lib/server/clientActivity';

async function loadOwnNeededItem(clientId: string, id: string) {
  const row = await prisma.clientCredential.findUnique({ where: { id } });
  if (!row || row.clientId !== clientId || !row.isNeeded) return null;
  return row;
}

// Client can only fill in username/password/notes — never the label or
// isNeeded, even on an item they created themselves (their own custom items
// are already isNeeded=true and stay that way; see /api/client-portal/credentials POST).
export const PATCH = withErrorHandling(async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
  const { client, status, error } = await requireClient(req);
  if (!client) return NextResponse.json({ ok: false, error }, { status });

  const { id } = await params;
  const existing = await loadOwnNeededItem(client.id, id);
  if (!existing) {
    return NextResponse.json({ ok: false, error: 'Item not found.' }, { status: 404 });
  }

  const parsed = clientCredentialValueSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' },
      { status: 400 }
    );
  }
  const { username, password, notes } = parsed.data;

  const row = await prisma.clientCredential.update({
    where: { id },
    data: {
      ...(username !== undefined ? { username: username || null } : {}),
      ...(notes !== undefined ? { notes: notes || null } : {}),
      ...encryptPasswordInput(password),
    },
  });

  if (username !== undefined || password !== undefined || notes !== undefined) {
    // Label only — never the credential values themselves in a free-text log.
    await logClientActivity({
      clientId: client.id,
      actorType: 'CLIENT',
      actorId: client.id,
      actorName: client.name,
      action: 'credential.filled',
      detail: existing.label,
    });
  }

  return NextResponse.json({ ok: true, credential: toCredentialResponse(row) });
});

// Client may only delete items they added themselves — items Admin created
// (even if currently unfilled) are Admin's to remove.
export const DELETE = withErrorHandling(async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
  const { client, status, error } = await requireClient(req);
  if (!client) return NextResponse.json({ ok: false, error }, { status });

  const { id } = await params;
  const existing = await prisma.clientCredential.findUnique({ where: { id } });
  if (!existing || existing.clientId !== client.id || existing.addedBy !== 'CLIENT') {
    return NextResponse.json({ ok: false, error: 'Item not found.' }, { status: 404 });
  }

  await prisma.clientCredential.delete({ where: { id } });
  return NextResponse.json({ ok: true });
});
