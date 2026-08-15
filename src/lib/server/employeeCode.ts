import { prisma } from '@/lib/prisma';

// Employee creation is rare (a handful of times a month), so a full
// distributed-safe sequence is unwarranted — this retry-on-collision loop is
// cheap insurance against the rare double-submit race, nothing more.
export async function generateEmployeeCode(): Promise<string> {
  const count = await prisma.employee.count();
  for (let attempt = 0; attempt < 5; attempt++) {
    const code = `EMP${String(count + 1 + attempt).padStart(3, '0')}`;
    const existing = await prisma.employee.findUnique({ where: { employeeCode: code } });
    if (!existing) return code;
  }
  throw new Error('Could not generate a unique employee code.');
}
