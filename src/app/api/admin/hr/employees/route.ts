import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { hashPassword } from '@/lib/auth/password';
import { generateEmployeeCode } from '@/lib/server/employeeCode';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { employeeRoleSchema } from '@/lib/roles';
import { logActivity, getAdminActor } from '@/lib/server/auditLog';
import { emailField, optionalPhoneField } from '@/lib/server/fields';

export const GET = withErrorHandling(async (req: NextRequest) => {
  const status = req.nextUrl.searchParams.get('status');
  const employees = await prisma.employee.findMany({
    where: status ? { status: status as 'ACTIVE' | 'ON_LEAVE' | 'TERMINATED' } : undefined,
    orderBy: { employeeCode: 'asc' },
    omit: { passwordHash: true },
  });
  return NextResponse.json({ ok: true, employees });
});

const schema = z.object({
  name: z.string().trim().min(1, 'Name is required.'),
  email: emailField,
  password: z.string().min(8, 'Password must be at least 8 characters.').max(200, 'Password must be at most 200 characters.'),
  phone: optionalPhoneField('ANY'), // the team includes a Pakistan delivery hub
  dateOfBirth: z.string().trim().optional(),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']).optional(),
  address: z.string().trim().optional(),
  department: z.string().trim().optional(),
  designation: z.string().trim().optional(),
  employmentType: z.enum(['FULL_TIME', 'PART_TIME', 'CONTRACT']).optional(),
  joiningDate: z.string().trim().min(1, 'Joining date is required.'),
  emergencyContactName: z.string().trim().optional(),
  emergencyContactPhone: optionalPhoneField('ANY'),
  profileImage: z.string().trim().optional(),
  hourlyRate: z.number().min(0).optional(),
  salaryType: z.enum(['HOURLY', 'FIXED']).optional(),
  fixedSalary: z.number().min(0).optional(),
  shiftStartHour: z.number().int().min(0).max(23).nullable().optional(),
  roles: z.array(employeeRoleSchema).optional(),
});

export const POST = withErrorHandling(async (req: NextRequest) => {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.' },
      { status: 400 }
    );
  }

  const data = parsed.data;

  const existing = await prisma.employee.findUnique({ where: { email: data.email } });
  if (existing) {
    return NextResponse.json({ ok: false, error: 'An employee with this email already exists.' }, { status: 409 });
  }

  const [employeeCode, passwordHash] = await Promise.all([
    generateEmployeeCode(),
    hashPassword(data.password),
  ]);

  const employee = await prisma.employee.create({
    data: {
      employeeCode,
      email: data.email,
      passwordHash,
      name: data.name,
      phone: data.phone || null,
      dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : null,
      gender: data.gender,
      address: data.address || null,
      department: data.department || null,
      designation: data.designation || null,
      employmentType: data.employmentType || 'FULL_TIME',
      joiningDate: new Date(data.joiningDate),
      emergencyContactName: data.emergencyContactName || null,
      emergencyContactPhone: data.emergencyContactPhone || null,
      profileImage: data.profileImage || null,
      hourlyRate: data.hourlyRate ?? null,
      salaryType: data.salaryType || 'HOURLY',
      fixedSalary: data.fixedSalary ?? null,
      shiftStartHour: data.shiftStartHour ?? null,
      roles: data.roles ?? [],
    },
    omit: { passwordHash: true },
  });

  const actor = await getAdminActor(req);
  if (actor) {
    await logActivity({
      actorType: 'ADMIN',
      ...actor,
      action: 'employee.created',
      targetType: 'Employee',
      targetId: employee.id,
      detail: { name: employee.name, employeeCode: employee.employeeCode },
    });
  }

  return NextResponse.json({ ok: true, employee }, { status: 201 });
});
