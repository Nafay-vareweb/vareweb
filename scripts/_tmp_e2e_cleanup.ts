import { prisma } from '@/lib/prisma';
import fs from 'node:fs';

// Temporary: removes everything the round-2 E2E runs created and restores
// the admin's email settings row from the pre-test snapshot. Matches test
// data only by exact ids/emails or the [TEST]/test.r2.* markers.
async function main() {
  const [credsPath, snapshotPath] = process.argv.slice(2);
  const creds = JSON.parse(fs.readFileSync(credsPath, 'utf8'));
  const empIds: string[] = [creds.sales.id, creds.plain.id];
  const empEmails: string[] = [creds.sales.email, creds.plain.email];

  // Leads submitted by the tests (exact-pattern match in JS: no LIKE needed).
  const candidates = await prisma.lead.findMany({ select: { id: true, email: true, name: true } });
  const testLeads = candidates.filter(
    (l) => /^test\.r2\.(form|career)\.[0-9a-f]+@example\.com$/.test(l.email ?? '') && (l.name ?? '').startsWith('[TEST]')
  );
  const leadIds = testLeads.map((l) => l.id);

  const out: Record<string, number> = {};
  out.emailLogsForTestLeads = (await prisma.emailLog.deleteMany({ where: { leadId: { in: leadIds } } })).count;
  out.leads = (await prisma.lead.deleteMany({ where: { id: { in: leadIds } } })).count;
  out.testEmailLogs = (await prisma.emailLog.deleteMany({ where: { kind: 'TEST', toAddress: { in: empEmails } } })).count;
  out.auditLogs = (await prisma.auditLog.deleteMany({ where: { OR: [{ actorId: { in: empIds } }, { targetId: { in: empIds } }] } })).count;
  out.notifications = (await prisma.notification.deleteMany({ where: { employeeId: { in: empIds } } })).count;
  out.attendance = (await prisma.attendanceRecord.deleteMany({ where: { employeeId: { in: empIds } } })).count;
  out.dailyReports = (await prisma.dailyReport.deleteMany({ where: { employeeId: { in: empIds } } })).count;
  out.leaveRequests = (await prisma.leaveRequest.deleteMany({ where: { employeeId: { in: empIds } } })).count;
  out.employees = (await prisma.employee.deleteMany({ where: { id: { in: empIds } } })).count;
  // Only an override row a test toggle created (the user's own customized
  // template is contact.general and is left alone).
  out.newsletterOverride = (await prisma.emailTemplate.deleteMany({ where: { key: 'newsletter', updatedByName: '[TEST] Round2 sales' } })).count;
  out.rateLimits = (await prisma.rateLimit.deleteMany({})).count;

  if (snapshotPath && fs.existsSync(snapshotPath)) {
    const snap = JSON.parse(fs.readFileSync(snapshotPath, 'utf8'));
    if (snap) {
      await prisma.$executeRaw`UPDATE AppSetting SET \`value\` = ${JSON.stringify(snap.value)}, \`updatedBy\` = ${snap.updatedBy}, \`updatedAt\` = ${new Date(snap.updatedAt)} WHERE \`key\` = 'email'`;
      out.emailSettingsRestored = 1;
    }
  }
  console.log(JSON.stringify(out));

  const counts = {
    leads: await prisma.lead.count(),
    employees: await prisma.employee.count(),
    emailLogs: await prisma.emailLog.count(),
    emailTemplates: await prisma.emailTemplate.count(),
    auditLogs: await prisma.auditLog.count(),
    attendance: await prisma.attendanceRecord.count(),
    breaks: await prisma.attendanceBreak.count(),
    notifications: await prisma.notification.count(),
    rateLimits: await prisma.rateLimit.count(),
    jobRuns: await prisma.jobRun.count(),
  };
  console.log('AFTER', JSON.stringify(counts));
  const email = await prisma.appSetting.findUnique({ where: { key: 'email' } });
  console.log('email internalRecipients now:', JSON.stringify((email?.value as Record<string, unknown>)?.internalRecipients));
  // JS filter, not a Prisma string filter (MariaDB collation error 1267 here).
  const leftovers = (await prisma.employee.findMany({ select: { name: true } })).filter((e) => e.name.startsWith('[TEST]')).length;
  console.log('leftover [TEST] employees:', leftovers);
}
main().finally(() => prisma.$disconnect());
