import { prisma } from '@/lib/prisma';
import { sendNotificationEmail, generateEmailHTML } from '@/lib/email';
import { renderFields } from '@/lib/server/emailTemplates';

// Closes the loop for clients who won't check the portal daily: the client
// gets emailed when the team posts something; the team gets emailed when
// the client does. Both are best-effort — a failed send here never fails
// the API call that triggered it (same tolerance as src/lib/server/leads.ts's
// GHL/email forwarding).

export async function notifyClientOfUpdate(clientId: string, title: string, message: string, actorName: string) {
  try {
    const client = await prisma.client.findUnique({ where: { id: clientId }, select: { email: true, name: true } });
    if (!client) return;
    const html = generateEmailHTML(
      'New Update on Your Project',
      renderFields([
        ['From', actorName],
        ['Title', title],
        ['Message', message],
      ])
    );
    await sendNotificationEmail({ subject: `New update: ${title}`, html, to: client.email });
  } catch (err) {
    console.error('[clientNotify] failed to email client about update', err);
  }
}

export async function notifyClientOfReply(clientId: string, updateTitle: string, replyMessage: string, actorName: string) {
  try {
    const client = await prisma.client.findUnique({ where: { id: clientId }, select: { email: true } });
    if (!client) return;
    const html = generateEmailHTML(
      'New Reply on Your Project',
      renderFields([
        ['From', actorName],
        ['On update', updateTitle],
        ['Reply', replyMessage],
      ])
    );
    await sendNotificationEmail({ subject: `New reply on "${updateTitle}"`, html, to: client.email });
  } catch (err) {
    console.error('[clientNotify] failed to email client about reply', err);
  }
}

export async function notifyAdminOfClientActivity(clientName: string, action: string, detail: string) {
  try {
    const html = generateEmailHTML(
      'Client Portal Activity',
      renderFields([
        ['Client', clientName],
        ['Action', action],
        ['Detail', detail],
      ])
    );
    await sendNotificationEmail({ subject: `${clientName}: ${action}`, html });
  } catch (err) {
    console.error('[clientNotify] failed to email admin about client activity', err);
  }
}
