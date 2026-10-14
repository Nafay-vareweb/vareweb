'use client';

import { useState } from 'react';
import { CheckCircle2, Loader2, Lock, ServerCrash } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Panel, StatusPill } from '@/components/console/primitives';

export interface EmailSettingsValue {
  autoRepliesEnabled: boolean;
  fromName: string;
  replyTo: string;
  internalRecipients: string[];
  companyName: string;
  supportEmail: string;
  supportPhone: string;
  businessHours: string;
  address: string;
  websiteUrl: string;
}

export interface TransportInfo {
  configured: boolean;
  mode: 'smtp' | 'log';
  sender: string;
  /** Always receives every team alert; not editable here. */
  primaryAlertEmail: string;
}

const TEXT_FIELDS: Array<{ key: Exclude<keyof EmailSettingsValue, 'autoRepliesEnabled' | 'internalRecipients'>; label: string; hint?: string; type?: string }> = [
  { key: 'fromName', label: 'Sender name', hint: 'Shown as the “From” name on confirmation emails.' },
  { key: 'replyTo', label: 'Reply-to address', hint: 'Where replies to confirmation emails go.', type: 'email' },
  { key: 'companyName', label: 'Company name' },
  { key: 'supportEmail', label: 'Support email', type: 'email' },
  { key: 'supportPhone', label: 'Support phone' },
  { key: 'businessHours', label: 'Business hours' },
  { key: 'address', label: 'Business address' },
  { key: 'websiteUrl', label: 'Website URL', type: 'url' },
];

// The primary inbox is shown on its own, so it never appears among the extras.
function extraRecipients(value: EmailSettingsValue, primary: string): string {
  return value.internalRecipients.filter((r) => r.toLowerCase() !== primary.toLowerCase()).join(', ');
}

export function EmailSettingsForm({
  value,
  transport,
  onSaved,
}: {
  value: EmailSettingsValue;
  transport: TransportInfo;
  onSaved: (v: EmailSettingsValue) => void;
}) {
  const [draft, setDraft] = useState(value);
  const [recipients, setRecipients] = useState(() => extraRecipients(value, transport.primaryAlertEmail));
  const [saving, setSaving] = useState(false);
  const [synced, setSynced] = useState(value);

  // A save (or reload) hands us a new value: reset the form to it.
  if (synced !== value) {
    setSynced(value);
    setDraft(value);
    setRecipients(extraRecipients(value, transport.primaryAlertEmail));
  }

  const save = async () => {
    setSaving(true);
    try {
      const internalRecipients = recipients
        .split(/[,\s;]+/)
        .map((r) => r.trim())
        .filter(Boolean);
      const res = await fetch('/api/admin/settings/email', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...draft, internalRecipients }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not save settings.');
      onSaved(json.settings);
      toast.success('Email settings saved');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not save settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        <Panel title="Automatic confirmation emails" description="Sent to people right after they submit any form on the website">
          <label className="flex items-center justify-between gap-4">
            <span className="text-sm">
              Send confirmation emails
              <span className="block text-xs text-muted-foreground">Turn off to pause every form&apos;s confirmation at once. Team alerts keep working.</span>
            </span>
            <Switch checked={draft.autoRepliesEnabled} onCheckedChange={(v) => setDraft({ ...draft, autoRepliesEnabled: v })} aria-label="Send confirmation emails" />
          </label>
        </Panel>

        <Panel title="Sender & branding" description="Used in every automated email">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {TEXT_FIELDS.map((f) => (
              <label key={f.key} className="block">
                <span className="mb-1 block text-xs font-medium text-muted-foreground">{f.label}</span>
                <Input type={f.type ?? 'text'} value={draft[f.key]} onChange={(e) => setDraft({ ...draft, [f.key]: e.target.value })} />
                {f.hint && <span className="mt-1 block text-[11px] text-muted-foreground">{f.hint}</span>}
              </label>
            ))}
          </div>
        </Panel>

        <Panel title="Team alerts" description="Internal “new submission” emails">
          <div className="mb-4">
            <span className="mb-1 block text-xs font-medium text-muted-foreground">Primary inbox</span>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md border bg-muted/60 px-2.5 py-1.5 text-sm font-medium">
                <Lock className="size-3.5 text-muted-foreground" aria-hidden="true" />
                {transport.primaryAlertEmail}
              </span>
              <StatusPill tone="brand">Always receives every alert</StatusPill>
            </div>
          </div>
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-muted-foreground">Also send alerts to</span>
            <Input value={recipients} onChange={(e) => setRecipients(e.target.value)} placeholder="teammate@example.com" />
            <span className="mt-1 block text-[11px] text-muted-foreground">
              Optional. Separate several addresses with commas (max 10). No need to add {transport.primaryAlertEmail} — it gets every alert automatically.
            </span>
          </label>
        </Panel>

        <div className="flex justify-end">
          <Button onClick={save} disabled={saving}>
            {saving && <Loader2 className="size-4 animate-spin" />} Save settings
          </Button>
        </div>
      </div>

      <Panel title="Mail server" description="Configured on the server, not here">
        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-2">
            {transport.configured ? <CheckCircle2 className="size-4 text-[var(--status-good-text)]" /> : <ServerCrash className="size-4 text-[var(--status-critical)]" />}
            <span>{transport.configured ? 'SMTP is configured' : 'SMTP is not configured'}</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Sending mailbox: <span className="font-medium text-foreground">{transport.sender}</span>
          </p>
          {transport.mode === 'log' && (
            <p className="text-xs">
              <StatusPill tone="warning">Log-only mode</StatusPill> EMAIL_TRANSPORT=log — messages are rendered and logged but not sent.
            </p>
          )}
          <p className="text-xs text-muted-foreground">
            SMTP host, user and password live in the server&apos;s environment variables (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS) and are never shown in the browser.
          </p>
          <p className="text-xs text-muted-foreground">
            “Accepted” in the delivery log means the mail server took the message. It doesn&apos;t prove the message reached the inbox, since spam filtering happens after that.
          </p>
        </div>
      </Panel>
    </div>
  );
}
