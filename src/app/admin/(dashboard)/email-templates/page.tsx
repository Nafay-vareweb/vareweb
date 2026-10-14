'use client';

import { Suspense, useCallback, useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { MailCheck, Settings2, ScrollText } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ErrorState, PageHeader, StatusPill } from '@/components/console/primitives';
import type { EditableTemplate } from '@/components/email/TemplateEditor';
import { TemplatesWorkspace } from '@/components/email/TemplatesWorkspace';
import { EmailSettingsForm, type EmailSettingsValue, type TransportInfo } from '@/components/email/EmailSettingsForm';
import { EmailLogTable } from '@/components/email/EmailLogTable';

interface Overview {
  templates: EditableTemplate[];
  settings: EmailSettingsValue;
  transport: TransportInfo;
}

function AutomatedEmails() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const tab = searchParams.get('tab') ?? 'templates';
  const selectedKey = searchParams.get('template');

  const [data, setData] = useState<Overview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/email-templates', { cache: 'no-store' });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not load email templates.');
      setData(json);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load email templates.');
    }
  }, []);

  useEffect(() => {
    load();
    fetch('/api/admin/auth/me', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => d.ok && setAdminEmail(d.user.email))
      .catch(() => {});
  }, [load]);

  const setParam = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.replace(`${pathname}?${params}`, { scroll: false });
  };

  return (
    <div>
      <PageHeader
        title="Automated emails"
        description="Each website form sends its own confirmation email, and the team gets an alert for every submission."
        actions={
          data && (
            <StatusPill tone={data.transport.configured ? (data.transport.mode === 'log' ? 'warning' : 'good') : 'critical'}>
              {data.transport.configured ? (data.transport.mode === 'log' ? 'Log-only mode' : 'Mail server connected') : 'Mail server not configured'}
            </StatusPill>
          )
        }
      />

      {error && !data && <ErrorState message={error} onRetry={load} />}

      <Tabs value={tab} onValueChange={(v) => setParam('tab', v === 'templates' ? null : v)}>
        <TabsList>
          <TabsTrigger value="templates">
            <MailCheck className="size-3.5" /> Templates
          </TabsTrigger>
          <TabsTrigger value="settings">
            <Settings2 className="size-3.5" /> Settings
          </TabsTrigger>
          <TabsTrigger value="log">
            <ScrollText className="size-3.5" /> Delivery log
          </TabsTrigger>
        </TabsList>

        <TabsContent value="templates" className="mt-4">
          <TemplatesWorkspace
            templates={data?.templates ?? null}
            selectedKey={selectedKey}
            onSelect={(key) => setParam('template', key)}
            onSaved={(update) =>
              setData((d) => (d ? { ...d, templates: d.templates.map((t) => (t.key === update.key ? { ...t, ...update } : t)) } : d))
            }
            apiBase="/api/admin/email-templates"
            testRecipient={adminEmail}
            autoRepliesEnabled={data?.settings.autoRepliesEnabled ?? true}
          />
        </TabsContent>

        <TabsContent value="settings" className="mt-4">
          {data ? (
            <EmailSettingsForm value={data.settings} transport={data.transport} onSaved={(settings) => setData((d) => (d ? { ...d, settings } : d))} />
          ) : (
            <div className="h-96 animate-pulse rounded-xl bg-muted" />
          )}
        </TabsContent>

        <TabsContent value="log" className="mt-4">
          <EmailLogTable templateNames={Object.fromEntries((data?.templates ?? []).map((t) => [t.key, t.name]))} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default function AutomatedEmailsPage() {
  return (
    <Suspense fallback={null}>
      <AutomatedEmails />
    </Suspense>
  );
}
