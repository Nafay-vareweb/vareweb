import { prisma } from '@/lib/prisma';

interface LogClientActivityInput {
  clientId: string;
  actorType: 'CLIENT' | 'EMPLOYEE';
  actorId: string;
  actorName: string;
  action: string;
  detail?: string;
}

// Best-effort — a logging failure must never break the request that
// triggered it (same tolerance as src/lib/server/leads.ts's GHL/email
// forwarding). Called from client-portal routes (client actions) and
// employee-portal routes (employee actions) so Admin has visibility into
// portal activity they didn't perform themselves — see
// src/app/admin/(dashboard)/client-activity/page.tsx.
export async function logClientActivity(input: LogClientActivityInput) {
  try {
    await prisma.clientActivity.create({ data: input });
  } catch (err) {
    console.error('[clientActivity] failed to log', input.action, err);
  }
}
