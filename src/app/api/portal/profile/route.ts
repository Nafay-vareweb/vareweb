import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { requireActiveEmployeeSession } from '@/lib/server/employeeAccess';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { formErrorMessage, optionalPhoneField } from '@/lib/server/fields';

// Deliberately excludes email/name/department/designation/employmentType/
// status/joiningDate/employeeCode — those stay admin-managed HR-record
// fields, editable only via /api/admin/hr/employees/[id].
const schema = z.object({
  phone: optionalPhoneField('ANY'), // the team includes a Pakistan delivery hub
  dateOfBirth: z.string().trim().optional(),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']).optional(),
  address: z.string().trim().optional(),
  emergencyContactName: z.string().trim().optional(),
  emergencyContactPhone: optionalPhoneField('ANY'),
  profileImage: z.string().trim().optional(),
});

export const PATCH = withErrorHandling(async (req: NextRequest) => {
  const session = await requireActiveEmployeeSession(req);
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: formErrorMessage(parsed.error, 'Invalid data.') }, { status: 400 });
  }

  const data = parsed.data;
  const employee = await prisma.employee.update({
    where: { id: session.sub },
    data: {
      ...(data.phone !== undefined ? { phone: data.phone || null } : {}),
      ...(data.dateOfBirth !== undefined ? { dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : null } : {}),
      ...(data.gender !== undefined ? { gender: data.gender } : {}),
      ...(data.address !== undefined ? { address: data.address || null } : {}),
      ...(data.emergencyContactName !== undefined ? { emergencyContactName: data.emergencyContactName || null } : {}),
      ...(data.emergencyContactPhone !== undefined ? { emergencyContactPhone: data.emergencyContactPhone || null } : {}),
      ...(data.profileImage !== undefined ? { profileImage: data.profileImage || null } : {}),
    },
    omit: { passwordHash: true },
  });

  return NextResponse.json({ ok: true, employee });
});
