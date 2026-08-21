import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireClient } from '@/lib/server/clientAccess';
import { clientCredentialCreateSchema } from '@/lib/clientProjectFields';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { toCredentialResponse, encryptPasswordInput } from '@/lib/server/clientCredentials';
import { logClientActivity } from '@/lib/server/clientActivity';

// Client only ever sees items Admin marked as needed — enforced here at the
// query level, not just hidden in the UI (see ClientCredentialsManager.tsx).
export const GET = withErrorHandling(async (req: NextRequest) => {
  const { client, status, error } = await requireClient(req);
  if (!client) return NextResponse.json({ ok: false, error }, { status });

  const rows = await prisma.clientCredential.findMany({
    where: { clientId: client.id, isNeeded: true },
    orderBy: { createdAt: 'asc' },
  });
  return NextResponse.json({ ok: true, credentials: rows.map(toCredentialResponse) });
});

// Client adding a fully custom item — always isNeeded=true, addedBy='CLIENT',
// neither of which the client can override (not accepted fields here).
export const POST = withErrorHandling(async (req: NextRequest) => {
  const { client, status, error } = await requireClient(req);
  if (!client) return NextResponse.json({ ok: false, error }, { status });

  const parsed = clientCredentialCreateSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' },
      { status: 400 }
    );
  }
  const { label, username, password, notes } = parsed.data;

  const row = await prisma.clientCredential.create({
    data: {
      clientId: client.id,
      label,
      isNeeded: true,
      addedBy: 'CLIENT',
      username: username || null,
      notes: notes || null,
      ...encryptPasswordInput(password),
    },
  });

  // Detail is the label only — never the username/password, even though
  // this log entry is admin-only-visible; credentials stay out of free-text
  // logs on principle.
  await logClientActivity({
    clientId: client.id,
    actorType: 'CLIENT',
    actorId: client.id,
    actorName: client.name,
    action: 'credential.created',
    detail: label,
  });

  return NextResponse.json({ ok: true, credential: toCredentialResponse(row) }, { status: 201 });
});
