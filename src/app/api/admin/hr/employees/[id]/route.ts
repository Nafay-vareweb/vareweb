import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { hashPassword } from '@/lib/auth/password';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { employeeRoleSchema } from '@/lib/roles';
import { logActivity, getAdminActor } from '@/lib/server/auditLog';
import { emailField, optionalPhoneField } from '@/lib/server/fields';

export const GET = withErrorHandling(
  async (_req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    const employee = await prisma.employee.findUnique({ where: { id }, omit: { passwordHash: true } });
    if (!employee) {
      return NextResponse.json({ ok: false, error: 'Employee not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true, employee });
  }
);

const schema = z.object({
  name: z.string().trim().min(1).optional(),
  email: emailField.optional(),
  password: z.string().min(8, 'Password must be at least 8 characters.').max(200, 'Password must be at most 200 characters.').optional(),
  phone: optionalPhoneField('ANY'), // the team includes a Pakistan delivery hub
  dateOfBirth: z.string().trim().optional(),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']).optional(),
  address: z.string().trim().optional(),
  department: z.string().trim().optional(),
  designation: z.string().trim().optional(),
  employmentType: z.enum(['FULL_TIME', 'PART_TIME', 'CONTRACT']).optional(),
  status: z.enum(['ACTIVE', 'ON_LEAVE', 'TERMINATED']).optional(),
  joiningDate: z.string().trim().optional(),
  emergencyContactName: z.string().trim().optional(),
  emergencyContactPhone: optionalPhoneField('ANY'),
  profileImage: z.string().trim().optional(),
  hourlyRate: z.number().min(0).optional(),
  salaryType: z.enum(['HOURLY', 'FIXED']).optional(),
  fixedSalary: z.number().min(0).optional(),
  shiftStartHour: z.number().int().min(0).max(23).nullable().optional(),
  roles: z.array(employeeRoleSchema).optional(),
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
      const existing = await prisma.employee.findUnique({ where: { email: data.email } });
      if (existing && existing.id !== id) {
        return NextResponse.json({ ok: false, error: 'An employee with this email already exists.' }, { status: 409 });
      }
    }

    const passwordHash = data.password ? await hashPassword(data.password) : undefined;
    const before = await prisma.employee.findUnique({ where: { id }, select: { status: true, roles: true } });

    try {
      const employee = await prisma.employee.update({
        where: { id },
        data: {
          ...(data.name !== undefined ? { name: data.name } : {}),
          ...(data.email !== undefined ? { email: data.email } : {}),
          ...(passwordHash !== undefined ? { passwordHash } : {}),
          ...(data.phone !== undefined ? { phone: data.phone || null } : {}),
          ...(data.dateOfBirth !== undefined ? { dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : null } : {}),
          ...(data.gender !== undefined ? { gender: data.gender } : {}),
          ...(data.address !== undefined ? { address: data.address || null } : {}),
          ...(data.department !== undefined ? { department: data.department || null } : {}),
          ...(data.designation !== undefined ? { designation: data.designation || null } : {}),
          ...(data.employmentType !== undefined ? { employmentType: data.employmentType } : {}),
          ...(data.status !== undefined ? { status: data.status } : {}),
          ...(data.joiningDate !== undefined ? { joiningDate: new Date(data.joiningDate) } : {}),
          ...(data.emergencyContactName !== undefined ? { emergencyContactName: data.emergencyContactName || null } : {}),
          ...(data.emergencyContactPhone !== undefined ? { emergencyContactPhone: data.emergencyContactPhone || null } : {}),
          ...(data.profileImage !== undefined ? { profileImage: data.profileImage || null } : {}),
          ...(data.hourlyRate !== undefined ? { hourlyRate: data.hourlyRate } : {}),
          ...(data.salaryType !== undefined ? { salaryType: data.salaryType } : {}),
          ...(data.fixedSalary !== undefined ? { fixedSalary: data.fixedSalary } : {}),
          ...(data.shiftStartHour !== undefined ? { shiftStartHour: data.shiftStartHour } : {}),
          ...(data.roles !== undefined ? { roles: data.roles } : {}),
        },
        omit: { passwordHash: true },
      });

      const actor = await getAdminActor(req);
      if (actor) {
        const statusChanged = data.status !== undefined && before?.status !== data.status;
        const rolesChanged = data.roles !== undefined && JSON.stringify(before?.roles ?? []) !== JSON.stringify(data.roles);
        const action = statusChanged && data.status === 'TERMINATED' ? 'employee.terminated' : 'employee.updated';
        await logActivity({
          actorType: 'ADMIN',
          ...actor,
          action,
          targetType: 'Employee',
          targetId: id,
          detail: { name: employee.name },
        });
        if (rolesChanged) {
          await logActivity({
            actorType: 'ADMIN',
            ...actor,
            action: 'employee.roles_changed',
            targetType: 'Employee',
            targetId: id,
            detail: { roles: data.roles },
          });
        }
      }

      return NextResponse.json({ ok: true, employee });
    } catch {
      return NextResponse.json({ ok: false, error: 'Employee not found.' }, { status: 404 });
    }
  }
);

// Deletes the employee AND cascades their attendance/leave records (schema
// onDelete: Cascade) — intended for correcting a mistaken create, not real
// offboarding. Real offboarding is PATCH {status: 'TERMINATED'}, which keeps
// the historical record intact; the client-side confirm text says so.
export const DELETE = withErrorHandling(
  async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    try {
      const deleted = await prisma.employee.delete({ where: { id } });
      const actor = await getAdminActor(req);
      if (actor) {
        await logActivity({
          actorType: 'ADMIN',
          ...actor,
          action: 'employee.deleted',
          targetType: 'Employee',
          targetId: id,
          detail: { name: deleted.name, employeeCode: deleted.employeeCode },
        });
      }
      return NextResponse.json({ ok: true });
    } catch {
      return NextResponse.json({ ok: false, error: 'Employee not found.' }, { status: 404 });
    }
  }
);
