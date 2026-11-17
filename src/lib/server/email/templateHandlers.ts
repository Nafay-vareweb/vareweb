import { z } from 'zod';
import { after } from 'next/server';
import { prisma } from '@/lib/prisma';
import { logActivity } from '@/lib/server/auditLog';
import { getSetting } from '@/lib/server/settings';
import { isValidEmail } from '@/lib/validation';
import {
  AUTO_REPLY_TEMPLATE_KEYS,
  TEMPLATE_DEFINITIONS,
  getEffectiveTemplate,
  effectiveFromRow,
  isAutoReplyTemplateKey,
  listEffectiveTemplates,
  sameTemplateContent,
  type AutoReplyTemplateKey,
  type EffectiveTemplate,
  type TemplateContent,
} from '@/lib/server/email/templates';
import { renderPreview, templateContentSchema, templateProblems } from '@/lib/server/email/admin';
import { deliverEmail, queueEmail } from '@/lib/server/email/outbox';

// Template-editor operations shared by the admin routes
// (/api/admin/email-templates/*) and the portal routes for employees with
// the Automated Emails role (/api/portal/email-templates/*). Each route
// does its own authentication; these only validate and act.

export interface TemplateActor {
  type: 'ADMIN' | 'EMPLOYEE';
  id: string | null;
  name: string | null;
}

type Result<T> = { ok: true; data: T } | { ok: false; status: number; error: string; problems?: string[] };

/** Test sends per recipient per hour — enough for editing, too few to spam with. */
const TEST_SENDS_PER_HOUR = 20;

function editorView(t: EffectiveTemplate) {
  return {
    key: t.definition.key,
    name: t.definition.name,
    form: t.definition.form,
    description: t.definition.description,
    variables: t.definition.variables,
    summaryFields: t.definition.summary?.fields.map((f) => f.label) ?? [],
    defaults: t.definition.defaults,
    content: t.content,
    enabled: t.enabled,
    customized: t.customized,
    updatedAt: t.updatedAt,
    updatedByName: t.updatedByName,
  };
}

function savedView(key: AutoReplyTemplateKey, t: EffectiveTemplate) {
  return { key, content: t.content, enabled: t.enabled, customized: t.customized, updatedAt: t.updatedAt, updatedByName: t.updatedByName };
}

export async function listTemplatesForEditor() {
  return (await listEffectiveTemplates()).map(editorView);
}

async function audit(actor: TemplateActor, action: string, key: AutoReplyTemplateKey) {
  if (!actor.id) return;
  await logActivity({
    actorType: actor.type,
    actorId: actor.id,
    actorName: actor.name ?? 'Unknown',
    action,
    targetType: 'EmailTemplate',
    targetId: key,
    detail: { name: TEMPLATE_DEFINITIONS[key].name },
  }).catch((err) => console.error('[email-templates] audit log failed', err));
}

function contentColumns(content: TemplateContent) {
  return {
    subject: content.subject,
    preheader: content.preheader || null,
    heading: content.heading,
    body: content.body,
    ctaLabel: content.ctaLabel || null,
    ctaUrl: content.ctaUrl || null,
  };
}

const patchSchema = z.object({
  enabled: z.boolean().optional(),
  content: templateContentSchema.optional(),
});

export async function saveTemplate(key: string, body: unknown, actor: TemplateActor): Promise<Result<ReturnType<typeof savedView>>> {
  if (!isAutoReplyTemplateKey(key)) return { ok: false, status: 404, error: 'Unknown template.' };
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) return { ok: false, status: 400, error: parsed.error.issues[0]?.message || 'Invalid data.' };
  if (parsed.data.enabled === undefined && !parsed.data.content) return { ok: false, status: 400, error: 'Nothing to save.' };

  const { content, enabled } = parsed.data;
  if (content) {
    const settings = await getSetting('email');
    const problems = templateProblems(key, content, settings.websiteUrl);
    if (problems.length > 0) return { ok: false, status: 400, error: problems[0], problems };
  }

  // Read only to decide what to audit; the write below touches nothing but
  // the fields this request sent, so a concurrent toggle and wording save
  // (e.g. an admin and an employee at once) can't overwrite each other.
  const before = await getEffectiveTemplate(key);
  const defaults = TEMPLATE_DEFINITIONS[key].defaults;
  const stamp = { updatedById: actor.id, updatedByName: actor.name };
  const row = await prisma.$transaction(async (tx) => {
    const saved = await tx.emailTemplate.upsert({
      where: { key },
      create: { key, enabled: enabled ?? true, ...contentColumns(content ?? defaults), ...stamp },
      update: { ...(content ? contentColumns(content) : {}), ...(enabled !== undefined ? { enabled } : {}), ...stamp },
    });
    // Switched on with the built-in wording = no override at all; dropping
    // the row keeps the template following future default improvements.
    // (Compared here in code: the database's text comparison ignores case.)
    const savedContent = {
      subject: saved.subject,
      preheader: saved.preheader ?? '',
      heading: saved.heading,
      body: saved.body,
      ctaLabel: saved.ctaLabel ?? '',
      ctaUrl: saved.ctaUrl ?? '',
    };
    if (saved.enabled && sameTemplateContent(savedContent, defaults)) {
      await tx.emailTemplate.delete({ where: { key } });
      return null;
    }
    return saved;
  });

  // The audit trail is written after the response, so it never slows the editor.
  after(async () => {
    if (content && !sameTemplateContent(content, before.content)) await audit(actor, 'email_template.updated', key);
    if (enabled !== undefined && enabled !== before.enabled) {
      await audit(actor, enabled ? 'email_template.enabled' : 'email_template.disabled', key);
    }
  });
  return { ok: true, data: savedView(key, effectiveFromRow(TEMPLATE_DEFINITIONS[key], row)) };
}

/** Back to the built-in wording. An explicit "off" survives the reset. */
export async function resetTemplate(key: string, actor: TemplateActor): Promise<Result<ReturnType<typeof savedView>>> {
  if (!isAutoReplyTemplateKey(key)) return { ok: false, status: 404, error: 'Unknown template.' };
  const before = await getEffectiveTemplate(key);
  const d = TEMPLATE_DEFINITIONS[key].defaults;
  // Decided inside the statements themselves, so a reset racing a toggle
  // can't switch a template back on: an "off" row keeps enabled=false and
  // only gets the default wording; an "on" row is simply removed.
  await prisma.$transaction([
    prisma.emailTemplate.deleteMany({ where: { key, enabled: true } }),
    prisma.emailTemplate.updateMany({
      where: { key, enabled: false },
      data: { ...contentColumns(d), updatedById: actor.id, updatedByName: actor.name },
    }),
  ]);
  if (before.customized) await audit(actor, 'email_template.reset', key);
  return { ok: true, data: savedView(key, await getEffectiveTemplate(key)) };
}

const previewSchema = z.object({ key: z.enum(AUTO_REPLY_TEMPLATE_KEYS), content: templateContentSchema });

export async function previewTemplate(body: unknown): Promise<Result<Awaited<ReturnType<typeof renderPreview>>>> {
  const parsed = previewSchema.safeParse(body);
  if (!parsed.success) return { ok: false, status: 400, error: parsed.error.issues[0]?.message || 'Invalid template.' };
  return { ok: true, data: await renderPreview(parsed.data.key, parsed.data.content) };
}

/**
 * Sends the (possibly unsaved) template with sample data through the same
 * outbox as real mail, so it is logged and the result is what the SMTP
 * server actually said. `to` is decided by the caller: admins pick any
 * address, employees can only send to their own.
 */
export async function sendTemplateTest(body: unknown, to: string): Promise<Result<{ id: string; status: string }>> {
  const parsed = previewSchema.safeParse(body);
  if (!parsed.success) return { ok: false, status: 400, error: parsed.error.issues[0]?.message || 'Invalid request.' };
  const recipient = to.trim();
  if (!isValidEmail(recipient)) return { ok: false, status: 400, error: 'Enter a valid email address.' };

  const recent = await prisma.emailLog.count({
    where: { kind: 'TEST', toAddress: recipient, createdAt: { gte: new Date(Date.now() - 60 * 60_000) } },
  });
  if (recent >= TEST_SENDS_PER_HOUR) {
    return { ok: false, status: 429, error: `That address already received ${recent} test emails in the last hour. Try again later.` };
  }

  const preview = await renderPreview(parsed.data.key, parsed.data.content);
  if (preview.problems.length > 0) return { ok: false, status: 400, error: preview.problems[0] };

  const settings = await getSetting('email');
  const queued = await queueEmail({
    kind: 'TEST',
    templateKey: parsed.data.key,
    to: recipient,
    replyTo: settings.replyTo || null,
    subject: `[Test] ${preview.subject}`,
    html: preview.html,
    text: preview.text,
    maxAttempts: 1,
  });
  if (queued.status !== 'PENDING') return { ok: false, status: 400, error: 'The test email could not be queued (invalid address).' };
  const result = await deliverEmail(queued.id);
  if (result.status !== 'ACCEPTED') {
    return { ok: false, status: 502, error: result.error || `Not sent (${result.status.toLowerCase()}).` };
  }
  return { ok: true, data: { id: queued.id, status: result.status } };
}
