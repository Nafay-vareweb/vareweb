import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { getLeadById, leadUpdateSchema, serializeLead, toLeadUpdateData } from '@/lib/server/leadsQuery';
import { allowedLeadTypesForRoles } from '@/lib/roles';
import { isRecordNotFound } from '@/lib/server/prismaErrors';

type Ctx = { params: Promise<{ id: string }> };

export const GET = withErrorHandling(async (_req: NextRequest, { params }: Ctx) => {
  const { id } = await params;
  const lead = await getLeadById(id);
  if (!lead) return noStoreJson({ ok: false, error: 'Lead not found.' }, { status: 404 });
  return noStoreJson({ ok: true, lead: serializeLead(lead, { forEmployee: false }) });
});

export const PATCH = withErrorHandling(async (req: NextRequest, { params }: Ctx) => {
  const { id } = await params;
  const parsed = leadUpdateSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return noStoreJson({ ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' }, { status: 400 });
  }

  const current = await prisma.lead.findUnique({ where: { id }, select: { id: true, type: true, status: true } });
  if (!current) return noStoreJson({ ok: false, error: 'Lead not found.' }, { status: 404 });

  // An assignee must be an active employee whose roles actually let them
  // see this kind of lead — otherwise it'd vanish from their portal.
  if (parsed.data.assignedToId) {
    const assignee = await prisma.employee.findUnique({
      where: { id: parsed.data.assignedToId },
      select: { status: true, roles: true, name: true },
    });
    if (!assignee || assignee.status === 'TERMINATED') {
      return noStoreJson({ ok: false, error: 'That employee is not active.' }, { status: 400 });
    }
    if (!allowedLeadTypesForRoles(assignee.roles).includes(current.type)) {
      return noStoreJson(
        { ok: false, error: `${assignee.name} doesn't have a role that can work this kind of lead.` },
        { status: 400 }
      );
    }
  }

  await prisma.lead.update({ where: { id }, data: toLeadUpdateData(parsed.data, current) });
  const lead = await getLeadById(id);
  return noStoreJson({ ok: true, lead: lead ? serializeLead(lead, { forEmployee: false }) : null });
});

export const DELETE = withErrorHandling(async (_req: NextRequest, { params }: Ctx) => {
  const { id } = await params;
  try {
    await prisma.lead.delete({ where: { id } });
    return noStoreJson({ ok: true });
  } catch (err) {
    if (isRecordNotFound(err)) return noStoreJson({ ok: false, error: 'Lead not found.' }, { status: 404 });
    throw err;
  }
});
