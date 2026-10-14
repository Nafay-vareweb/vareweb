import { prisma } from '@/lib/prisma';
import { hashPassword } from '@/lib/auth/password';
import { randomBytes } from 'node:crypto';
import fs from 'node:fs';

// Temporary E2E fixture: two [TEST] employees (one with Sales + Automated
// Emails, one with no roles). Written to the scratchpad; removed by cleanup.
async function main() {
  const out = process.argv[2];
  const tag = randomBytes(4).toString('hex');
  const password = `T3st-${randomBytes(9).toString('base64url')}`;
  const passwordHash = await hashPassword(password);
  const make = (suffix: string, roles: string[]) =>
    prisma.employee.create({
      data: {
        employeeCode: `TEST-${tag}-${suffix}`,
        email: `test.r2.${suffix}.${tag}@example.com`,
        passwordHash,
        name: `[TEST] Round2 ${suffix}`,
        joiningDate: new Date('2026-01-01'),
        roles,
        designation: 'QA fixture',
      },
      select: { id: true, email: true },
    });
  const sales = await make('sales', ['SALES', 'AUTOMATED_EMAILS']);
  const plain = await make('plain', []);
  fs.writeFileSync(out, JSON.stringify({ tag, password, sales, plain }));
  console.log('created', sales.email, plain.email);
}
main().finally(() => prisma.$disconnect());
