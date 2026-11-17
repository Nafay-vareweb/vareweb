import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { hashPassword } from '@/lib/auth/password';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { logActivity, getAdminActor } from '@/lib/server/auditLog';
import { emailField, optionalPhoneField } from '@/lib/server/fields';

export const GET = withErrorHandling(async (req: NextRequest) => {
  const status = req.nextUrl.searchParams.get('status');
  const clients = await prisma.client.findMany({
    where: status ? { status: status as 'ACTIVE' | 'INACTIVE' } : undefined,
    orderBy: { createdAt: 'desc' },
    omit: { passwordHash: true },
    include: { project: { select: { status: true } } },
  });
  return NextResponse.json({ ok: true, clients });
});

const schema = z.object({
  name: z.string().trim().min(1, 'Name is required.'),
  email: emailField,
  password: z.string().min(8, 'Password must be at least 8 characters.').max(200, 'Password must be at most 200 characters.'),
  companyName: z.string().trim().optional(),
  phone: optionalPhoneField('ANY'), // admin-entered: a client may be outside the US
  adminNote: z.string().trim().optional(),
});

// Creates the login AND a blank ClientProject together — the client fills in
// the actual Website Info themselves on first login (see
// /api/client-portal/project), this just makes sure the record always exists
// so that PATCH there can be a plain upsert-free update.
export const POST = withErrorHandling(async (req: NextRequest) => {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' },
      { status: 400 }
    );
  }

  const data = parsed.data;

  const existing = await prisma.client.findUnique({ where: { email: data.email } });
  if (existing) {
    return NextResponse.json({ ok: false, error: 'A client with this email already exists.' }, { status: 409 });
  }

  const passwordHash = await hashPassword(data.password);

  const client = await prisma.client.create({
    data: {
      email: data.email,
      passwordHash,
      name: data.name,
      companyName: data.companyName || null,
      phone: data.phone || null,
      adminNote: data.adminNote || null,
      project: { create: {} },
    },
    omit: { passwordHash: true },
    include: { project: true },
  });

  const actor = await getAdminActor(req);
  if (actor) {
    await logActivity({
      actorType: 'ADMIN',
      ...actor,
      action: 'client.created',
      targetType: 'Client',
      targetId: client.id,
      detail: { name: client.name, email: client.email },
    });
  }

  return NextResponse.json({ ok: true, client }, { status: 201 });
});
