import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { allowedLeadTypesForRoles } from '@/lib/roles';

// Employees a lead can be assigned to, with the lead types each can work —
// the admin picker only offers people who'll actually see the lead.
export const GET = withErrorHandling(async () => {
  const employees = await prisma.employee.findMany({
    where: { status: { not: 'TERMINATED' } },
    orderBy: { name: 'asc' },
    select: { id: true, name: true, roles: true, designation: true },
  });
  const assignees = employees
    .map((e) => ({ id: e.id, name: e.name, designation: e.designation, leadTypes: allowedLeadTypesForRoles(e.roles) }))
    .filter((e) => e.leadTypes.length > 0);
  return noStoreJson({ ok: true, assignees });
});
