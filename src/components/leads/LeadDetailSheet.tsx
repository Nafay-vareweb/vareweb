'use client';

import { useEffect, useState } from 'react';
import { CalendarClock, Hand, Loader2, Mail, Phone, Trash2, UserMinus, Building2, Link2 } from 'lucide-react';
import { toast } from 'sonner';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { StatusPill } from '@/components/console/primitives';
import {
  SELECTABLE_LEAD_STATUSES,
  describeLeadPayload,
  formatFieldValue,
  leadStatusLabel,
  type LeadTypeId,
} from '@/lib/leads';
import { formatDateTime, fromDatetimeLocalValue, toDatetimeLocalValue } from '@/lib/format';
import { CopyLeadButton, FollowUpLabel, LeadTypeBadge, SubmittedText, selectClassName, type LeadRecord } from '@/components/leads/leadUi';

export interface Assignee {
  id: string;
  name: string;
  designation: string | null;
  leadTypes: LeadTypeId[];
}

interface LeadDetailSheetProps {
  mode: 'admin' | 'portal';
  apiBase: string;
  lead: LeadRecord | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdated: (lead: LeadRecord) => void;
  onDeleted?: (id: string) => void;
  assignees?: Assignee[];
  me?: { id: string; name: string } | null;
}

const DELIVERY_LABELS: Record<string, { label: string; tone: 'good' | 'warning' | 'critical' | 'neutral' | 'info' }> = {
  ACCEPTED: { label: 'Accepted by mail server', tone: 'good' },
  PENDING: { label: 'Queued', tone: 'info' },
  SENDING: { label: 'Sending', tone: 'info' },
  RETRY: { label: 'Retrying', tone: 'warning' },
  FAILED: { label: 'Failed', tone: 'critical' },
  SKIPPED: { label: 'Not sent', tone: 'neutral' },
};

function DeliveryRow({ label, status, error }: { label: string; status: string | null; error?: string | null }) {
  const meta = status ? DELIVERY_LABELS[status] : null;
  return (
    <div className="flex items-start justify-between gap-3 py-2">
      <span className="text-sm text-muted-foreground">{label}</span>
      <div className="text-right">
        {meta ? <StatusPill tone={meta.tone}>{meta.label}</StatusPill> : <span className="text-xs text-muted-foreground">Not recorded</span>}
        {error && status !== 'ACCEPTED' && <p className="mt-1 max-w-[260px] text-[11px] text-muted-foreground">{error}</p>}
      </div>
    </div>
  );
}

function Section({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <section className="border-t px-5 py-4 sm:px-6">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{title}</h3>
        {action}
      </div>
      {children}
    </section>
  );
}

function quickDate(daysAhead: number, hour = 10): string {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
}

export function LeadDetailSheet({ mode, apiBase, lead, open, onOpenChange, onUpdated, onDeleted, assignees = [], me }: LeadDetailSheetProps) {
  const [busy, setBusy] = useState<string | null>(null);
  const [followUpDraft, setFollowUpDraft] = useState('');
  const [notesDraft, setNotesDraft] = useState('');

  useEffect(() => {
    setFollowUpDraft(toDatetimeLocalValue(lead?.followUpAt));
    setNotesDraft(lead?.notes ?? '');
  }, [lead?.id, lead?.followUpAt, lead?.notes]);

  if (!lead) {
    return (
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="right" className="w-full sm:max-w-xl">
          <SheetHeader>
            <SheetTitle>Lead</SheetTitle>
            <SheetDescription>Loading…</SheetDescription>
          </SheetHeader>
          <div className="flex flex-1 items-center justify-center">
            <Loader2 className="size-5 animate-spin text-muted-foreground" />
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  const ownedByOther = mode === 'portal' && lead.assignedTo && lead.assignedTo.id !== me?.id;
  const canEdit = mode === 'admin' || !ownedByOther;
  const { fields, messages, sourceUrl } = describeLeadPayload(lead);
  const fullName = lead.name || formatFieldValue(lead.payload.fullName) || 'Unnamed lead';

  const patch = async (body: Record<string, unknown>, what: string, successMessage?: string) => {
    setBusy(what);
    try {
      const res = await fetch(`${apiBase}/${lead.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || 'Could not save the change.');
      onUpdated(data.lead);
      if (successMessage) toast.success(successMessage);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not save the change.');
    } finally {
      setBusy(null);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete this submission from ${fullName}? This can't be undone.`)) return;
    setBusy('delete');
    try {
      const res = await fetch(`${apiBase}/${lead.id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      toast.success('Lead deleted');
      onDeleted?.(lead.id);
      onOpenChange(false);
    } catch {
      toast.error("Couldn't delete the lead.");
    } finally {
      setBusy(null);
    }
  };

  const eligibleAssignees = assignees.filter((a) => a.leadTypes.includes(lead.type as LeadTypeId));

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full gap-0 overflow-y-auto p-0 sm:max-w-xl">
        <SheetHeader className="px-5 pb-4 pt-5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2 pr-8">
            <LeadTypeBadge type={lead.type} />
            <span className="text-xs text-muted-foreground">Submitted {formatDateTime(lead.createdAt)}</span>
          </div>
          <SheetTitle className="text-lg leading-tight">{fullName}</SheetTitle>
          <SheetDescription className="sr-only">Lead details, pipeline status and submitted form fields.</SheetDescription>
          <div className="mt-2 flex flex-wrap gap-2">
            <CopyLeadButton lead={lead} variant="default" />
            {lead.email && (
              <Button asChild size="sm" variant="outline">
                <a href={`mailto:${lead.email}`}>
                  <Mail className="size-3.5" /> Email
                </a>
              </Button>
            )}
            {lead.phone && (
              <Button asChild size="sm" variant="outline">
                <a href={`tel:${lead.phone.replace(/[^\d+]/g, '')}`}>
                  <Phone className="size-3.5" /> Call
                </a>
              </Button>
            )}
          </div>
        </SheetHeader>

        <Section title="Contact">
          <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
            <div className="min-w-0">
              <dt className="text-xs text-muted-foreground">Email</dt>
              <dd className="truncate">{lead.email ? <a className="hover:underline" href={`mailto:${lead.email}`}>{lead.email}</a> : '—'}</dd>
            </div>
            <div className="min-w-0">
              <dt className="text-xs text-muted-foreground">Phone</dt>
              <dd className="truncate">{lead.phone || '—'}</dd>
            </div>
            {lead.company && (
              <div className="min-w-0 sm:col-span-2">
                <dt className="text-xs text-muted-foreground">Company</dt>
                <dd className="flex items-center gap-1.5">
                  <Building2 className="size-3.5 text-muted-foreground" />
                  {lead.company}
                </dd>
              </div>
            )}
          </dl>
        </Section>

        <Section title="Pipeline">
          {ownedByOther && (
            <p className="mb-3 rounded-md bg-muted px-3 py-2 text-xs text-muted-foreground">
              Assigned to {lead.assignedTo!.name}. Only they or an admin can update it.
            </p>
          )}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-xs text-muted-foreground">Status</span>
              <select
                value={lead.status}
                disabled={!canEdit || busy === 'status'}
                onChange={(e) => patch({ status: e.target.value }, 'status', `Status set to ${leadStatusLabel(e.target.value)}`)}
                className={selectClassName('w-full')}
              >
                {SELECTABLE_LEAD_STATUSES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
                {lead.status === 'won' && <option value="won">Won</option>}
              </select>
            </label>

            <div>
              <span className="mb-1 block text-xs text-muted-foreground">Assigned to</span>
              {mode === 'admin' ? (
                <select
                  value={lead.assignedTo?.id ?? ''}
                  disabled={busy === 'assign'}
                  onChange={(e) =>
                    patch({ assignedToId: e.target.value || null }, 'assign', e.target.value ? 'Lead assigned' : 'Lead unassigned')
                  }
                  className={selectClassName('w-full')}
                >
                  <option value="">Unassigned</option>
                  {lead.assignedTo && !eligibleAssignees.some((a) => a.id === lead.assignedTo!.id) && (
                    <option value={lead.assignedTo.id}>{lead.assignedTo.name}</option>
                  )}
                  {eligibleAssignees.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name}
                      {a.designation ? ` — ${a.designation}` : ''}
                    </option>
                  ))}
                </select>
              ) : lead.assignedTo ? (
                <div className="flex h-8 items-center gap-2">
                  <span className="truncate text-sm">{lead.assignedTo.id === me?.id ? 'You' : lead.assignedTo.name}</span>
                  {lead.assignedTo.id === me?.id && (
                    <Button size="sm" variant="ghost" disabled={busy === 'assign'} onClick={() => patch({ assign: 'none' }, 'assign', 'Lead released')}>
                      <UserMinus className="size-3.5" /> Release
                    </Button>
                  )}
                </div>
              ) : (
                <Button size="sm" variant="outline" disabled={busy === 'assign'} onClick={() => patch({ assign: 'me' }, 'assign', 'Lead claimed — it’s yours')}>
                  <Hand className="size-3.5" /> Claim this lead
                </Button>
              )}
            </div>
          </div>

          <div className="mt-4">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Follow-up</span>
              <FollowUpLabel iso={lead.followUpAt} status={lead.status} />
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="datetime-local"
                value={followUpDraft}
                disabled={!canEdit}
                onChange={(e) => setFollowUpDraft(e.target.value)}
                className={selectClassName('h-9 flex-1')}
                aria-label="Follow-up date and time"
              />
              <Button
                size="sm"
                variant="outline"
                className="h-9"
                disabled={!canEdit || busy === 'followUp' || followUpDraft === toDatetimeLocalValue(lead.followUpAt)}
                onClick={() => patch({ followUpAt: fromDatetimeLocalValue(followUpDraft) }, 'followUp', followUpDraft ? 'Follow-up scheduled' : 'Follow-up cleared')}
              >
                <CalendarClock className="size-3.5" /> Save
              </Button>
            </div>
            {canEdit && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {[
                  { label: 'Tomorrow 10am', iso: quickDate(1) },
                  { label: 'In 3 days', iso: quickDate(3) },
                  { label: 'Next week', iso: quickDate(7) },
                ].map((q) => (
                  <button
                    key={q.label}
                    type="button"
                    disabled={busy === 'followUp'}
                    onClick={() => patch({ followUpAt: q.iso }, 'followUp', `Follow-up set for ${formatDateTime(q.iso)}`)}
                    className="rounded-full border px-2.5 py-1 text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    {q.label}
                  </button>
                ))}
                {lead.followUpAt && (
                  <button
                    type="button"
                    disabled={busy === 'followUp'}
                    onClick={() => patch({ followUpAt: null }, 'followUp', 'Follow-up cleared')}
                    className="rounded-full px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground"
                  >
                    Clear
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="mt-4">
            <label htmlFor={`notes-${lead.id}`} className="mb-1 block text-xs text-muted-foreground">
              Internal notes <span className="text-muted-foreground/70">(never sent to the lead)</span>
            </label>
            <Textarea
              id={`notes-${lead.id}`}
              value={notesDraft}
              disabled={!canEdit}
              onChange={(e) => setNotesDraft(e.target.value)}
              rows={3}
              maxLength={5000}
              placeholder="Call notes, next steps, budget details…"
            />
            <div className="mt-2 flex justify-end">
              <Button
                size="sm"
                variant="outline"
                disabled={!canEdit || busy === 'notes' || notesDraft === (lead.notes ?? '')}
                onClick={() => patch({ notes: notesDraft }, 'notes', 'Notes saved')}
              >
                {busy === 'notes' && <Loader2 className="size-3.5 animate-spin" />} Save notes
              </Button>
            </div>
          </div>
        </Section>

        <Section title="Submission">
          {fields.length === 0 && messages.length === 0 ? (
            <p className="text-sm text-muted-foreground">No additional fields were submitted.</p>
          ) : (
            <dl className="space-y-3">
              {fields.map((f) => (
                <div key={f.key}>
                  <dt className="text-xs text-muted-foreground">{f.label}</dt>
                  <dd>
                    <SubmittedText value={f.value} />
                  </dd>
                </div>
              ))}
              {messages.map((m) => (
                <div key={m.key} className="rounded-lg bg-muted/60 p-3">
                  <dt className="mb-1 text-xs text-muted-foreground">{m.label}</dt>
                  <dd>
                    <SubmittedText value={m.value} />
                  </dd>
                </div>
              ))}
            </dl>
          )}
          {sourceUrl && (
            <p className="mt-3 flex items-center gap-1.5 truncate text-xs text-muted-foreground">
              <Link2 className="size-3.5 shrink-0" /> Submitted from <span className="truncate">{sourceUrl}</span>
            </p>
          )}
        </Section>

        {mode === 'admin' && lead.delivery && (
          <Section title="Delivery">
            <div className="divide-y">
              <DeliveryRow label="Confirmation email to lead" status={lead.delivery.autoReply?.status ?? null} error={lead.delivery.autoReply?.error} />
              <DeliveryRow label="Team alert email" status={lead.delivery.internalEmail} />
              <div className="flex items-center justify-between gap-3 py-2">
                <span className="text-sm text-muted-foreground">GoHighLevel sync</span>
                <StatusPill tone={lead.delivery.ghlSynced ? 'good' : 'neutral'}>{lead.delivery.ghlSynced ? 'Synced' : 'Not synced'}</StatusPill>
              </div>
            </div>
          </Section>
        )}

        {mode === 'admin' && (
          <Section title="Technical">
            <details className="text-xs text-muted-foreground">
              <summary className="cursor-pointer select-none">Request metadata (admin only)</summary>
              <dl className="mt-2 space-y-1.5 break-all">
                {['client_ip_address', 'client_user_agent', 'event_id'].map((k) =>
                  lead.payload[k] ? (
                    <div key={k}>
                      <dt className="font-medium text-foreground/70">{k}</dt>
                      <dd>{formatFieldValue(lead.payload[k])}</dd>
                    </div>
                  ) : null
                )}
                <div>
                  <dt className="font-medium text-foreground/70">Lead ID</dt>
                  <dd>{lead.id}</dd>
                </div>
              </dl>
            </details>
            <div className="mt-4 flex justify-end">
              <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive" disabled={busy === 'delete'} onClick={handleDelete}>
                <Trash2 className="size-3.5" /> Delete lead
              </Button>
            </div>
          </Section>
        )}
      </SheetContent>
    </Sheet>
  );
}
