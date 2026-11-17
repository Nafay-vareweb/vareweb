'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, Loader2, RotateCcw, Save, Send } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Panel, StatusPill } from '@/components/console/primitives';
import { isValidEmail } from '@/lib/validation';

export interface TemplateContent {
  subject: string;
  preheader: string;
  heading: string;
  body: string;
  ctaLabel: string;
  ctaUrl: string;
}

export interface EditableTemplate {
  key: string;
  name: string;
  form: string;
  description: string;
  variables: Array<{ name: string; description: string; sample: string }>;
  summaryFields: string[];
  defaults: TemplateContent;
  content: TemplateContent;
  enabled: boolean;
  customized: boolean;
  updatedAt: string | null;
  updatedByName: string | null;
}

type FieldKey = keyof TemplateContent;

const FIELDS: Array<{ key: FieldKey; label: string; hint?: string; multiline?: boolean }> = [
  { key: 'subject', label: 'Subject line' },
  { key: 'preheader', label: 'Preview text', hint: 'Shown after the subject in most inboxes.' },
  { key: 'heading', label: 'Heading' },
  {
    key: 'body',
    label: 'Message',
    multiline: true,
    hint: 'Blank line = new paragraph · lines starting with "- " become a list · **bold** · {{#var}}…{{/var}} only shows when var has a value.',
  },
  { key: 'ctaLabel', label: 'Button label', hint: 'Leave label and link empty for no button.' },
  { key: 'ctaUrl', label: 'Button link', hint: 'Start with {{websiteUrl}}/ for a page on your site.' },
];

export function TemplateEditor({
  template,
  apiBase,
  testRecipient,
  lockTestRecipient = false,
  onSaved,
}: {
  template: EditableTemplate;
  /** /api/admin/email-templates or /api/portal/email-templates */
  apiBase: string;
  /** Pre-filled test address (the signed-in person's own email). */
  testRecipient: string | null;
  /** Portal users can only send tests to themselves; the server enforces it too. */
  lockTestRecipient?: boolean;
  onSaved: (t: Partial<EditableTemplate> & { key: string }) => void;
}) {
  const [draft, setDraft] = useState<TemplateContent>(template.content);
  const [enabled, setEnabled] = useState(template.enabled);
  const [preview, setPreview] = useState<{ subject: string; html: string; text: string; problems: string[] } | null>(null);
  const [previewMode, setPreviewMode] = useState<'html' | 'text'>('html');
  const [previewLoading, setPreviewLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [testTo, setTestTo] = useState(testRecipient ?? '');
  const [testing, setTesting] = useState(false);
  const lastFocused = useRef<{ key: FieldKey; el: HTMLInputElement | HTMLTextAreaElement } | null>(null);

  // Only the on/off switch follows the saved template. The draft is never
  // reset from props: flipping the switch (or a save finishing while the
  // user keeps typing) must not throw away unsaved wording. save() and
  // reset() update the draft explicitly. Switching templates remounts the
  // editor (it is keyed by template key).
  const [savedEnabled, setSavedEnabled] = useState(template.enabled);
  if (savedEnabled !== template.enabled) {
    setSavedEnabled(template.enabled);
    setEnabled(template.enabled);
  }

  const [knownRecipient, setKnownRecipient] = useState(testRecipient);
  if (knownRecipient !== testRecipient) {
    setKnownRecipient(testRecipient);
    if (testRecipient && (!testTo || lockTestRecipient)) setTestTo(testRecipient);
  }

  // Debounced server-side render: the preview is the exact email that
  // would be sent (same renderer), with sample data.
  useEffect(() => {
    const t = window.setTimeout(async () => {
      setPreviewLoading(true);
      try {
        const res = await fetch(`${apiBase}/preview`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ key: template.key, content: draft }),
        });
        const json = await res.json();
        if (json.ok) setPreview(json);
        else setPreview((p) => (p ? { ...p, problems: [json.error] } : { subject: '', html: '', text: '', problems: [json.error] }));
      } catch {
        // keep the previous preview
      } finally {
        setPreviewLoading(false);
      }
    }, 400);
    return () => window.clearTimeout(t);
  }, [draft, template.key, apiBase]);

  const dirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(template.content), [draft, template.content]);
  const problems = preview?.problems ?? [];

  const insertVariable = (name: string) => {
    const token = `{{${name}}}`;
    const target = lastFocused.current;
    if (!target) {
      setDraft((d) => ({ ...d, body: `${d.body}${d.body.endsWith(' ') || !d.body ? '' : ' '}${token}` }));
      return;
    }
    const { key, el } = target;
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? el.value.length;
    setDraft((d) => ({ ...d, [key]: d[key].slice(0, start) + token + d[key].slice(end) }));
    window.requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + token.length, start + token.length);
    });
  };

  const save = async (body: Record<string, unknown>, message: string) => {
    setSaving(true);
    try {
      const res = await fetch(`${apiBase}/${template.key}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not save the template.');
      onSaved({ key: template.key, ...json.template });
      if (body.content) {
        // Take the server's (trimmed) wording so "unsaved changes" clears —
        // unless the user kept typing while the request was in flight.
        const sent = JSON.stringify(body.content);
        setDraft((d) => (JSON.stringify(d) === sent ? json.template.content : d));
      }
      toast.success(message);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not save the template.');
      if (body.enabled !== undefined) setEnabled(template.enabled);
    } finally {
      setSaving(false);
    }
  };

  const reset = async () => {
    if (!window.confirm(`Reset “${template.name}” to the default wording? Your edits will be lost.`)) return;
    setSaving(true);
    try {
      const res = await fetch(`${apiBase}/${template.key}`, { method: 'DELETE' });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not reset.');
      onSaved({ key: template.key, ...json.template });
      setDraft(json.template.content);
      toast.success('Template reset to default');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not reset.');
    } finally {
      setSaving(false);
    }
  };

  const sendTest = async () => {
    setTesting(true);
    try {
      const res = await fetch(`${apiBase}/test`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: template.key, content: draft, to: testTo.trim() }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || 'The test email was not sent.');
      toast.success('Test email accepted by the mail server', { description: `Sent to ${testTo.trim()} with sample data. Check that inbox (and spam).` });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'The test email was not sent.');
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-4 2xl:grid-cols-2">
      <Panel
        title={template.name}
        description={template.form}
        actions={
          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="hidden sm:inline">{enabled ? 'Sending' : 'Off'}</span>
            <Switch
              checked={enabled}
              disabled={saving}
              onCheckedChange={(v) => {
                setEnabled(v);
                save({ enabled: v }, v ? 'This email will be sent again' : 'This email is turned off');
              }}
              aria-label={`Send the ${template.name} email`}
            />
          </label>
        }
      >
        <p className="mb-4 text-sm text-muted-foreground">{template.description}</p>
        <div className="space-y-4">
          {FIELDS.map((f) => (
            <label key={f.key} className="block">
              <span className="mb-1 block text-xs font-medium text-muted-foreground">{f.label}</span>
              {f.multiline ? (
                <Textarea
                  value={draft[f.key]}
                  rows={12}
                  onFocus={(e) => (lastFocused.current = { key: f.key, el: e.currentTarget })}
                  onChange={(e) => setDraft((d) => ({ ...d, [f.key]: e.target.value }))}
                  className="font-mono text-[13px] leading-6"
                />
              ) : (
                <Input
                  value={draft[f.key]}
                  onFocus={(e) => (lastFocused.current = { key: f.key, el: e.currentTarget })}
                  onChange={(e) => setDraft((d) => ({ ...d, [f.key]: e.target.value }))}
                />
              )}
              {f.hint && <span className="mt-1 block text-[11px] text-muted-foreground">{f.hint}</span>}
            </label>
          ))}
        </div>

        <div className="mt-5">
          <p className="mb-2 text-xs font-medium text-muted-foreground">Personalization — click to insert where your cursor is</p>
          <div className="flex flex-wrap gap-1.5">
            {template.variables.map((v) => (
              <button
                key={v.name}
                type="button"
                onClick={() => insertVariable(v.name)}
                title={`${v.description} — e.g. “${v.sample}”`}
                className="rounded-md border bg-muted/50 px-2 py-1 font-mono text-[11px] text-foreground/80 hover:bg-muted"
              >
                {`{{${v.name}}}`}
              </button>
            ))}
          </div>
          {template.summaryFields.length > 0 && (
            <p className="mt-2 text-[11px] text-muted-foreground">
              A summary of the sender&apos;s request ({template.summaryFields.join(', ')}) is added automatically. Free-text answers are never echoed back, so the form can&apos;t be used to send spam.
            </p>
          )}
        </div>

        {problems.length > 0 && (
          <div role="alert" className="mt-4 space-y-1 rounded-lg border border-[var(--status-critical)]/30 bg-[color-mix(in_srgb,var(--status-critical)_6%,transparent)] p-3 text-xs text-[var(--status-critical)]">
            {problems.map((p) => (
              <p key={p} className="flex gap-1.5">
                <AlertTriangle className="mt-0.5 size-3.5 shrink-0" /> {p}
              </p>
            ))}
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Button onClick={() => save({ content: draft }, 'Template saved')} disabled={!dirty || saving || problems.length > 0}>
            {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />} Save changes
          </Button>
          {dirty && (
            <Button variant="ghost" onClick={() => setDraft(template.content)} disabled={saving}>
              Discard
            </Button>
          )}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" disabled={problems.length > 0}>
                <Send className="size-4" /> Send test
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="w-80">
              <p className="text-sm font-medium">Send a test email</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Uses the current (unsaved) wording with sample data.{lockTestRecipient ? ' Tests go to your own inbox.' : ''}
              </p>
              <Input
                type="email"
                className="mt-3"
                value={testTo}
                onChange={(e) => setTestTo(e.target.value)}
                readOnly={lockTestRecipient}
                aria-label="Send the test to"
                placeholder="you@example.com"
              />
              <Button className="mt-3 w-full" size="sm" onClick={sendTest} disabled={testing || !isValidEmail(testTo)}>
                {testing ? <Loader2 className="size-3.5 animate-spin" /> : <Send className="size-3.5" />} Send test
              </Button>
            </PopoverContent>
          </Popover>
          {template.customized && (
            <Button variant="ghost" className="ml-auto text-muted-foreground" onClick={reset} disabled={saving}>
              <RotateCcw className="size-4" /> Reset to default
            </Button>
          )}
        </div>
        {template.updatedAt && (
          <p className="mt-3 text-[11px] text-muted-foreground">
            Last edited {new Date(template.updatedAt).toLocaleString()} {template.updatedByName ? `by ${template.updatedByName}` : ''}
          </p>
        )}
      </Panel>

      <Panel
        title="Preview"
        description={preview?.subject ? `Subject: ${preview.subject}` : 'Rendered with sample data'}
        actions={
          <div className="flex items-center gap-2">
            {previewLoading && <Loader2 className="size-3.5 animate-spin text-muted-foreground" />}
            <div className="flex rounded-md border p-0.5 text-xs" role="group" aria-label="Preview format">
              {(['html', 'text'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={previewMode === m}
                  onClick={() => setPreviewMode(m)}
                  className={cn('rounded px-2 py-0.5', previewMode === m ? 'bg-muted text-foreground' : 'text-muted-foreground')}
                >
                  {m === 'html' ? 'HTML' : 'Plain text'}
                </button>
              ))}
            </div>
          </div>
        }
        bodyClassName="p-0"
      >
        {!enabled && (
          <div className="border-b bg-muted/50 px-5 py-2 text-xs text-muted-foreground">
            <StatusPill tone="neutral">Off</StatusPill> This email is currently not being sent.
          </div>
        )}
        {preview ? (
          previewMode === 'html' ? (
            <iframe title={`${template.name} email preview`} srcDoc={preview.html} sandbox="" className="h-[720px] w-full rounded-b-xl bg-[#f4f4f6]" />
          ) : (
            <pre className="h-[720px] overflow-auto whitespace-pre-wrap p-5 font-mono text-xs leading-5">{preview.text}</pre>
          )
        ) : (
          <div className="flex h-[720px] items-center justify-center text-sm text-muted-foreground">
            <Loader2 className="mr-2 size-4 animate-spin" /> Rendering…
          </div>
        )}
      </Panel>
    </div>
  );
}
