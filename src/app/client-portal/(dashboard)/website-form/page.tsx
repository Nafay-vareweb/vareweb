'use client';

import { useEffect, useState } from 'react';
import { ClientWebsiteForm, ClientWebsiteFormState, EMPTY_WEBSITE_FORM, websiteFormToState } from '@/components/ClientWebsiteForm';

export default function ClientPortalWebsiteFormPage() {
  const [form, setForm] = useState<ClientWebsiteFormState | null>(null);

  useEffect(() => {
    fetch('/api/client-portal/project')
      .then((r) => r.json())
      .then((data) => setForm(data.ok ? websiteFormToState(data.project) : EMPTY_WEBSITE_FORM));
  }, []);

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-black text-black dark:text-white">Website Form</h1>
        <p className="text-lg text-black dark:text-white mt-1">
          This is what you told us before we got started. It&apos;s here for you to review — your account manager keeps it up to date.
        </p>
      </div>

      {!form ? <p className="text-lg text-black dark:text-white">Loading…</p> : <ClientWebsiteForm form={form} readOnly />}
    </div>
  );
}
