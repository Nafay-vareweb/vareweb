import type { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireClientSession } from '@/lib/auth/client-session';

// Deliberately NOT added to src/lib/auth/client-session.ts (which stays
// Edge-safe for src/proxy.ts) — this touches Prisma, so it can only run in
// the Node runtime individual route handlers use. Mirrors
// src/lib/server/employeeAccess.ts's requireEmployeeWithRole shape, minus
// the role check (clients don't have roles).
export async function requireClient(req: NextRequest) {
  const session = await requireClientSession(req);
  if (!session) {
    return { client: null, status: 401 as const, error: 'Unauthorized' };
  }

  const client = await prisma.client.findUnique({ where: { id: session.sub } });
  if (!client) {
    return { client: null, status: 401 as const, error: 'Unauthorized' };
  }

  if (client.status === 'INACTIVE') {
    return { client: null, status: 403 as const, error: 'Your account is no longer active. Contact your account manager.' };
  }

  return { client, status: 200 as const, error: null };
}
