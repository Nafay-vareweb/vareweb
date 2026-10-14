import { prisma } from '@/lib/prisma';
import fs from 'node:fs';
// Read-only snapshot of the admin's saved email settings, restored after tests.
async function main() {
  const rows = await prisma.$queryRaw<Array<{ key: string; value: unknown; updatedBy: string | null; updatedAt: Date }>>`SELECT \`key\`, \`value\`, \`updatedBy\`, \`updatedAt\` FROM AppSetting WHERE \`key\` = 'email'`;
  fs.writeFileSync(process.argv[2], JSON.stringify(rows[0] ?? null));
  console.log('snapshot saved:', rows[0] ? 'yes' : 'no row', rows[0] ? typeof rows[0].value : '');
}
main().finally(() => prisma.$disconnect());
