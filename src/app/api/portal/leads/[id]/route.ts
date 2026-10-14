import { NextRequest } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { requireEmployeeLeadAccess } from '@/lib/server/employeeAccess';
import { getLeadById, leadUpdateSchema, serializeLead, toLeadUpdateData } from '@/lib/server/leadsQuery';

type Ctx = { params: Promise<{ id: string }> };

// Employees can update a lead that is unassigned or assigned to them, claim
// an unassigned lead, or release their own. Reassigning someone else's
// lead, and deleting, stay admin-only.
const portalUpdateSchema = leadUpdateSchema
  .omit({ assignedToId: true })
  .extend({ assign: z.enum(['me', 'none']).optional() });

type LeadAccessResult =
  | { ok: false; response: Response }
  | {
      ok: true;
      employeeId: string;
      lead: NonNullable<Awaited<ReturnType<typeof getLeadById>>>;
    };

async function loadAccessibleLead(req: NextRequest, id: string): Promise<LeadAccessResult> {
  const access = await requireEmployeeLeadAccess(req);
  if (!access.employee) return { ok: false, response: noStoreJson({ ok: false, error: access.error }, { status: access.status }) };
  const lead = await getLeadById(id);
  // Same 404 for "doesn't exist" and "not your lead type" — no probing.
  if (!lead || !(access.allowedTypes as string[]).includes(lead.type)) {
    return { ok: false, response: noStoreJson({ ok: false, error: 'Lead not found.' }, { status: 404 }) };
  }
  return { ok: true, employeeId: access.employee.id, lead };
}

export const GET = withErrorHandling(async (req: NextRequest, { params }: Ctx) => {
  const { id } = await params;
  const result = await loadAccessibleLead(req, id);
  if (!result.ok) return result.response;
  return noStoreJson({ ok: true, lead: serializeLead(result.lead, { forEmployee: true }) });
});

export const PATCH = withErrorHandling(async (req: NextRequest, { params }: Ctx) => {
  const { id } = await params;
  const result = await loadAccessibleLead(req, id);
  if (!result.ok) return result.response;
  const { lead } = result;
  const me = result.employeeId;

  const parsed = portalUpdateSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return noStoreJson({ ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' }, { status: 400 });
  }

  if (lead.assignedToId && lead.assignedToId !== me) {
    return noStoreJson(
      { ok: false, error: `This lead is assigned to ${lead.assignedTo?.name ?? 'someone else'}. Ask an admin to reassign it.` },
      { status: 403 }
    );
  }

  const { assign, ...fields } = parsed.data;
  const data = toLeadUpdateData(fields, lead);

  if (assign === 'me') {
    // Atomic claim: only succeeds while the lead is still unassigned (or
    // already mine), so two people claiming at once can't both "win".
    const claimed = await prisma.lead.updateMany({
      where: { id, OR: [{ assignedToId: null }, { assignedToId: me }] },
      data: { ...data, assignedToId: me },
    });
    if (claimed.count === 0) {
      return noStoreJson({ ok: false, error: 'Someone else just claimed this lead.' }, { status: 409 });
    }
  } else {
    if (assign === 'none') data.assignedToId = null;
    const updated = await prisma.lead.updateMany({
      where: { id, OR: [{ assignedToId: null }, { assignedToId: me }] },
      data,
    });
    if (updated.count === 0) {
      return noStoreJson({ ok: false, error: 'This lead was just assigned to someone else.' }, { status: 409 });
    }
  }

  const fresh = await getLeadById(id);
  return noStoreJson({ ok: true, lead: fresh ? serializeLead(fresh, { forEmployee: true }) : null });
});
