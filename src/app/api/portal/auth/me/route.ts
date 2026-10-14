import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireActiveEmployeeSession } from '@/lib/server/employeeAccess';
import { EMPLOYEE_SESSION_COOKIE } from '@/lib/auth/employee-session';
import { withErrorHandling } from '@/lib/server/apiHandler';

// A cookie whose account was terminated or deleted is still a valid JWT, so
// src/proxy.ts would bounce /portal/login straight back to /portal. Clearing
// it here lets the portal layout's redirect to the login page actually land.
function unauthorized() {
  const res = NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  res.cookies.set(EMPLOYEE_SESSION_COOKIE, '', { path: '/', maxAge: 0 });
  return res;
}

export const GET = withErrorHandling(async (req: NextRequest) => {
  const session = await requireActiveEmployeeSession(req);
  if (!session) return unauthorized();

  const employee = await prisma.employee.findUnique({
    where: { id: session.sub },
    omit: { passwordHash: true },
  });
  if (!employee) return unauthorized();

  return NextResponse.json({ ok: true, employee });
});
