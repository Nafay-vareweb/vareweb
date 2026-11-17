import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { hashPassword } from '@/lib/auth/password';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { logActivity, getAdminActor } from '@/lib/server/auditLog';
import { getClientWithDetails } from '@/lib/server/clientRecords';
import { emailField, optionalPhoneField } from '@/lib/server/fields';

export const GET = withErrorHandling(
  async (_req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    const client = await getClientWithDetails(id);
    if (!client) {
      return NextResponse.json({ ok: false, error: 'Client not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true, client });
  }
);

// Password is optional here (admin resets it inline via PATCH) — same
// convention as /api/admin/hr/employees/[id]'s PATCH, no separate
// reset-password endpoint.
const schema = z.object({
  name: z.string().trim().min(1).optional(),
  email: emailField.optional(),
  password: z.string().min(8, 'Password must be at least 8 characters.').max(200, 'Password must be at most 200 characters.').optional(),
  companyName: z.string().trim().optional(),
  phone: optionalPhoneField('ANY'), // admin-entered: a client may be outside the US
  status: z.enum(['ACTIVE', 'INACTIVE']).optional(),
  adminNote: z.string().trim().optional(),
});

export const PATCH = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    const parsed = schema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' },
        { status: 400 }
      );
    }

    const data = parsed.data;

    if (data.email !== undefined) {
      const existing = await prisma.client.findUnique({ where: { email: data.email } });
      if (existing && existing.id !== id) {
        return NextResponse.json({ ok: false, error: 'A client with this email already exists.' }, { status: 409 });
      }
    }

    const passwordHash = data.password ? await hashPassword(data.password) : undefined;

    try {
      const client = await prisma.client.update({
        where: { id },
        data: {
          ...(data.name !== undefined ? { name: data.name } : {}),
          ...(data.email !== undefined ? { email: data.email } : {}),
          ...(passwordHash !== undefined ? { passwordHash } : {}),
          ...(data.companyName !== undefined ? { companyName: data.companyName || null } : {}),
          ...(data.phone !== undefined ? { phone: data.phone || null } : {}),
          ...(data.status !== undefined ? { status: data.status } : {}),
          ...(data.adminNote !== undefined ? { adminNote: data.adminNote || null } : {}),
        },
        omit: { passwordHash: true },
      });

      const actor = await getAdminActor(req);
      if (actor) {
        await logActivity({
          actorType: 'ADMIN',
          ...actor,
          action: passwordHash !== undefined ? 'client.password_reset' : 'client.updated',
          targetType: 'Client',
          targetId: id,
          detail: { name: client.name },
        });
      }

      return NextResponse.json({ ok: true, client });
    } catch {
      return NextResponse.json({ ok: false, error: 'Client not found.' }, { status: 404 });
    }
  }
);

// Cascades project/updates/files (schema onDelete: Cascade) — for offboarding
// an ended engagement, use PATCH {status: 'INACTIVE'} instead to keep the
// history intact.
export const DELETE = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    try {
      const deleted = await prisma.client.delete({ where: { id } });
      const actor = await getAdminActor(req);
      if (actor) {
        await logActivity({
          actorType: 'ADMIN',
          ...actor,
          action: 'client.deleted',
          targetType: 'Client',
          targetId: id,
          detail: { name: deleted.name, email: deleted.email },
        });
      }
      return NextResponse.json({ ok: true });
    } catch {
      return NextResponse.json({ ok: false, error: 'Client not found.' }, { status: 404 });
    }
  }
);
