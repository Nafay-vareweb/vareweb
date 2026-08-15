import type { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireEmployeeSession } from '@/lib/auth/employee-session';
import { hasAnyRole, type EmployeeRoleId } from '@/lib/roles';

// Deliberately NOT added to src/lib/auth/employee-session.ts (which stays
// Edge-safe for src/proxy.ts) — this touches Prisma, so it can only run in
// the Node runtime individual route handlers use.
//
// Re-reads roles fresh from the DB on every call rather than trusting the
// JWT (which only ever carries {sub, email}), so an admin role change takes
// effect immediately instead of waiting for the employee's session to expire.
export async function requireEmployeeWithRole(req: NextRequest, allowedRoles: EmployeeRoleId[]) {
  const session = await requireEmployeeSession(req);
  if (!session) {
    return { employee: null, status: 401 as const, error: 'Unauthorized' };
  }

  const employee = await prisma.employee.findUnique({ where: { id: session.sub } });
  if (!employee) {
    return { employee: null, status: 401 as const, error: 'Unauthorized' };
  }

  if (!hasAnyRole(employee.roles, allowedRoles)) {
    return { employee: null, status: 403 as const, error: "You don't have access to this." };
  }

  return { employee, status: 200 as const, error: null };
}
