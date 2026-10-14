import { prisma } from '@/lib/prisma';
import fs from 'node:fs';
async function main() {
  const snap = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  await prisma.$executeRaw`UPDATE AppSetting SET \`value\` = ${JSON.stringify(snap.value)}, \`updatedBy\` = ${snap.updatedBy}, \`updatedAt\` = ${new Date(snap.updatedAt)} WHERE \`key\` = 'email'`;
  const row = await prisma.appSetting.findUnique({ where: { key: 'email' } });
  console.log('restored internalRecipients:', JSON.stringify((row?.value as Record<string, unknown>)?.internalRecipients), row?.updatedAt.toISOString());
  console.log('rate-limit rows cleared:', (await prisma.rateLimit.deleteMany({})).count);
  console.log('templates:', JSON.stringify(await prisma.emailTemplate.findMany({ select: { key: true, enabled: true } })));
}
main().finally(() => prisma.$disconnect());
