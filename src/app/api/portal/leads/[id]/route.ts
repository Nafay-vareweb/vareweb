import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { LEADS_ROLES } from '@/lib/roles';

const schema = z.object({ status: z.string().trim().min(1) });

// Status only — no DELETE from the portal, that stays admin-only (destructive).
export const PATCH = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const access = await requireEmployeeWithRole(req, LEADS_ROLES);
    if (!access.employee) {
      return NextResponse.json({ ok: false, error: access.error }, { status: access.status });
    }

    const { id } = await params;
    const parsed = schema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: 'Invalid data.' }, { status: 400 });
    }
    try {
      const lead = await prisma.lead.update({ where: { id }, data: { status: parsed.data.status } });
      return NextResponse.json({ ok: true, lead });
    } catch {
      return NextResponse.json({ ok: false, error: 'Lead not found.' }, { status: 404 });
    }
  }
);
