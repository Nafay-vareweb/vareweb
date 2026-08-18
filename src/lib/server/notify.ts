import { prisma } from '@/lib/prisma';

interface NotifyInput {
  type: 'LEAVE_DECIDED' | 'ATTENDANCE_CORRECTED' | 'ANNOUNCEMENT';
  title: string;
  body: string;
  link?: string;
}

export async function notifyEmployee(employeeId: string, input: NotifyInput) {
  await prisma.notification.create({ data: { employeeId, ...input } });
}

// Fan-out to every active employee — used for company-wide announcements.
// Employee counts here are small (a handful), so a straightforward
// createMany is plenty; no queue/batching infrastructure needed.
export async function notifyAllEmployees(input: NotifyInput) {
  const employees = await prisma.employee.findMany({
    where: { status: { not: 'TERMINATED' } },
    select: { id: true },
  });
  if (employees.length === 0) return;
  await prisma.notification.createMany({
    data: employees.map((e) => ({ employeeId: e.id, ...input })),
  });
}
