import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { hashPassword } from '@/lib/auth/password';
import { generateEmployeeCode, generateRandomPassword } from '@/lib/server/employeeCode';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { employeeRoleSchema } from '@/lib/roles';
import { logActivity, getAdminActor } from '@/lib/server/auditLog';
import { emailField } from '@/lib/server/fields';

// The client parses the CSV into row objects and posts them here — simpler
// than parsing multipart CSV text on the server, and lets the import page
// show a validation preview before anything is sent.
const rowSchema = z.object({
  name: z.string().trim().min(1),
  email: emailField,
  department: z.string().trim().optional(),
  designation: z.string().trim().optional(),
  employmentType: z.enum(['FULL_TIME', 'PART_TIME', 'CONTRACT']).optional(),
  joiningDate: z.string().trim().min(1),
  hourlyRate: z.number().min(0).optional(),
  roles: z.array(employeeRoleSchema).optional(),
});

const schema = z.object({ rows: z.array(rowSchema).min(1).max(200) });

interface RowResult {
  email: string;
  ok: boolean;
  employeeCode?: string;
  password?: string;
  error?: string;
}

export const POST = withErrorHandling(async (req: NextRequest) => {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Invalid import payload.' }, { status: 400 });
  }

  const results: RowResult[] = [];

  // Sequential, not Promise.all — generateEmployeeCode()'s count-based
  // sequencing needs each create to land before the next row asks for a
  // code, and import batches are small (<=200 rows) so this isn't a
  // meaningful latency concern.
  for (const row of parsed.data.rows) {
    const existing = await prisma.employee.findUnique({ where: { email: row.email } });
    if (existing) {
      results.push({ email: row.email, ok: false, error: 'Email already exists.' });
      continue;
    }

    try {
      const password = generateRandomPassword();
      const [employeeCode, passwordHash] = await Promise.all([generateEmployeeCode(), hashPassword(password)]);
      const employee = await prisma.employee.create({
        data: {
          employeeCode,
          email: row.email,
          passwordHash,
          name: row.name,
          department: row.department || null,
          designation: row.designation || null,
          employmentType: row.employmentType || 'FULL_TIME',
          joiningDate: new Date(row.joiningDate),
          hourlyRate: row.hourlyRate ?? null,
          roles: row.roles ?? [],
        },
      });
      results.push({ email: row.email, ok: true, employeeCode: employee.employeeCode, password });
    } catch {
      results.push({ email: row.email, ok: false, error: 'Could not create this employee.' });
    }
  }

  const createdCount = results.filter((r) => r.ok).length;
  if (createdCount > 0) {
    const actor = await getAdminActor(req);
    if (actor) {
      await logActivity({
        actorType: 'ADMIN',
        ...actor,
        action: 'employee.bulk_imported',
        detail: { count: createdCount, total: results.length },
      });
    }
  }

  return NextResponse.json({ ok: true, results });
});
