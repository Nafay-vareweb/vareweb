'use client';

import { Suspense, useCallback, useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Lock } from 'lucide-react';
import { EmptyState, ErrorState, PageHeader, StatusPill } from '@/components/console/primitives';
import type { EditableTemplate } from '@/components/email/TemplateEditor';
import { TemplatesWorkspace } from '@/components/email/TemplatesWorkspace';

interface Overview {
  templates: EditableTemplate[];
  autoRepliesEnabled: boolean;
  transport: { configured: boolean; mode: 'smtp' | 'log' };
  testRecipient: string;
}

const API = '/api/portal/email-templates';

// Automated Emails role: edit each form's confirmation email, switch it
// on/off and send yourself a test. Sender settings, team alerts and the
// delivery log stay with admins (the API doesn't expose them here).
function PortalAutomatedEmails() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const selectedKey = searchParams.get('template');

  const [data, setData] = useState<Overview | null>(null);
  const [error, setError] = useState<{ message: string; forbidden: boolean } | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch(API, { cache: 'no-store' });
      const json = await res.json().catch(() => ({}));
      if (res.status === 403) {
        setError({ message: json.error || "You don't have access to this.", forbidden: true });
        return;
      }
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not load email templates.');
      setData(json);
      setError(null);
    } catch (err) {
      setError({ message: err instanceof Error ? err.message : 'Could not load email templates.', forbidden: false });
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const select = (key: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('template', key);
    router.replace(`${pathname}?${params}`, { scroll: false });
  };

  if (error?.forbidden) {
    return (
      <div>
        <PageHeader title="Automated emails" />
        <EmptyState icon={Lock} title="No access" description="Ask an admin to give you the Automated Emails role." />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Automated emails"
        description="The confirmation email each website form sends. Edit the wording, switch an email on or off, and send yourself a test."
        actions={
          data && (
            <StatusPill tone={data.transport.configured ? (data.transport.mode === 'log' ? 'warning' : 'good') : 'critical'}>
              {data.transport.configured ? (data.transport.mode === 'log' ? 'Log-only mode' : 'Mail server connected') : 'Mail server not configured'}
            </StatusPill>
          )
        }
      />
      {error && !data ? (
        <ErrorState message={error.message} onRetry={load} />
      ) : (
        <TemplatesWorkspace
          templates={data?.templates ?? null}
          selectedKey={selectedKey}
          onSelect={select}
          onSaved={(update) =>
            setData((d) => (d ? { ...d, templates: d.templates.map((t) => (t.key === update.key ? { ...t, ...update } : t)) } : d))
          }
          apiBase={API}
          testRecipient={data?.testRecipient ?? null}
          lockTestRecipient
          autoRepliesEnabled={data?.autoRepliesEnabled ?? true}
        />
      )}
    </div>
  );
}

export default function PortalAutomatedEmailsPage() {
  return (
    <Suspense fallback={null}>
      <PortalAutomatedEmails />
    </Suspense>
  );
}
