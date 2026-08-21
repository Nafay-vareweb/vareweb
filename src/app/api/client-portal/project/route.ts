import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireClient } from '@/lib/server/clientAccess';
import { clientEditableProjectSchema } from '@/lib/clientProjectFields';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { logClientActivity } from '@/lib/server/clientActivity';

export const GET = withErrorHandling(async (req: NextRequest) => {
  const { client, status, error } = await requireClient(req);
  if (!client) return NextResponse.json({ ok: false, error }, { status });

  const project = await prisma.clientProject.findUnique({ where: { clientId: client.id } });
  return NextResponse.json({ ok: true, project });
});

// The client can only ever write the operational fields — Website Form
// fields (business description, website purpose, etc.) and `status` are
// structurally excluded by clientEditableProjectSchema itself (a .pick() of
// just the client-writable keys), not merely hidden in the UI. See
// /api/admin/clients/[id]/project for the full-schema admin equivalent.
export const PATCH = withErrorHandling(async (req: NextRequest) => {
  const { client, status, error } = await requireClient(req);
  if (!client) return NextResponse.json({ ok: false, error }, { status });

  const parsed = clientEditableProjectSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' },
      { status: 400 }
    );
  }

  const project = await prisma.clientProject.upsert({
    where: { clientId: client.id },
    create: { clientId: client.id, ...parsed.data },
    update: parsed.data,
  });

  await logClientActivity({
    clientId: client.id,
    actorType: 'CLIENT',
    actorId: client.id,
    actorName: client.name,
    action: 'project.updated',
    detail: `Updated: ${Object.keys(parsed.data).join(', ')}`,
  });

  return NextResponse.json({ ok: true, project });
});
