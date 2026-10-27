'use client';

import { useCallback, useEffect, useState } from 'react';
import { Lock } from 'lucide-react';
import { EmptyState, ErrorState, PageHeader } from '@/components/console/primitives';
import NewsletterManager from '@/components/admin/NewsletterManager';

const API = '/api/portal/newsletter';

// NEWSLETTER role: full parity with the admin Newsletter tab (subscribers,
// welcome series, content queue, automation) — admin grants this per
// employee via the role checkbox on their profile.
export default function PortalNewsletterPage() {
  const [access, setAccess] = useState<'checking' | 'ok' | 'forbidden' | 'error'>('checking');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const check = useCallback(async () => {
    setAccess('checking');
    try {
      const res = await fetch(`${API}/subscribers?pageSize=1`, { cache: 'no-store' });
      const json = await res.json().catch(() => ({}));
      if (res.status === 403) {
        setAccess('forbidden');
        return;
      }
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not load the newsletter.');
      setAccess('ok');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Could not load the newsletter.');
      setAccess('error');
    }
  }, []);

  useEffect(() => {
    void check();
  }, [check]);

  if (access === 'forbidden') {
    return (
      <div>
        <PageHeader title="Newsletter" />
        <EmptyState icon={Lock} title="No access" description="Ask an admin to give you the Newsletter role." />
      </div>
    );
  }

  if (access === 'error') {
    return (
      <div>
        <PageHeader title="Newsletter" />
        <ErrorState message={errorMessage ?? 'Could not load the newsletter.'} onRetry={check} />
      </div>
    );
  }

  if (access === 'checking') return null;

  return <NewsletterManager apiBase={API} />;
}
