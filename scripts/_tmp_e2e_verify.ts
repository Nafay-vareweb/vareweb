import { prisma } from '@/lib/prisma';
import fs from 'node:fs';
// Read-only verification of what the E2E run stored.
async function main() {
  const state = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const creds = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
  const formLeads = await prisma.lead.findMany({ where: { email: state.formEmail }, select: { id: true } });
  console.log('rate-limit form leads created (expect 1, rest deduped):', formLeads.length);
  for (const l of formLeads) {
    const logs = await prisma.emailLog.findMany({ where: { leadId: l.id }, select: { kind: true, toAddress: true, status: true, dedupeKey: true } });
    console.log(JSON.stringify(logs));
    const internal = logs.filter((x) => x.kind === 'INTERNAL').map((x) => x.toAddress.toLowerCase()).sort();
    console.log('INTERNAL recipients:', internal.join(', '), '| contact@ exactly once:', internal.filter((a) => a === 'contact@vareweb.com').length === 1);
  }
  const career = await prisma.lead.findFirst({ where: { email: state.careerEmail }, select: { id: true, payload: true, searchText: true } });
  console.log('career lead position:', (career?.payload as Record<string, unknown>)?.position, '| searchable:', career?.searchText?.includes('senior web developer'));
  const test = await prisma.emailLog.findMany({ where: { kind: 'TEST', createdAt: { gte: new Date(Date.now() - 3 * 3600_000) } }, select: { toAddress: true, status: true } });
  console.log('recent TEST emails:', JSON.stringify(test), '| attacker address used:', test.some((t) => t.toAddress === 'attacker@example.net'), '| sent to own email:', test.some((t) => t.toAddress === creds.sales.email));
  const audits = await prisma.auditLog.findMany({ where: { actorId: creds.sales.id }, select: { action: true, targetId: true } });
  console.log('audit entries by test employee:', JSON.stringify(audits));
  const tpl = await prisma.emailTemplate.findMany({ select: { key: true, enabled: true, updatedByName: true } });
  console.log('template override rows:', JSON.stringify(tpl));
  console.log('rate limit rows:', await prisma.rateLimit.count());
}
main().finally(() => prisma.$disconnect());
