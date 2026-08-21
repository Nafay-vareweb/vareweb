'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  ClientProjectForm,
  ClientProjectFormState,
  EMPTY_CLIENT_PROJECT_FORM,
  projectToFormState,
} from '@/components/ClientProjectForm';

export default function ProjectDetailsPage() {
  const [form, setForm] = useState<ClientProjectFormState | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetch('/api/client-portal/project')
      .then((r) => r.json())
      .then((data) => setForm(data.ok ? projectToFormState(data.project) : EMPTY_CLIENT_PROJECT_FORM));
  }, []);

  const handleSave = async () => {
    if (!form) return;
    setSaving(true);
    setError(null);
    setSuccess(false);
    const res = await fetch('/api/client-portal/project', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setSaving(false);
    if (!data.ok) {
      setError(data.error || 'Could not save changes.');
      return;
    }
    setSuccess(true);
  };

  if (!form) return <p className="text-lg text-black dark:text-white">Loading…</p>;

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-black text-black dark:text-white">Project Details</h1>
        <p className="text-lg text-black dark:text-white mt-1">
          The operational details our team needs — domain, hosting, timeline, and budget.
        </p>
      </div>

      <ClientProjectForm form={form} onChange={setForm} />

      {error && <p className="text-base text-destructive">{error}</p>}
      {success && <p className="text-base font-bold text-emerald-600">Saved.</p>}
      <Button onClick={handleSave} disabled={saving}>
        {saving ? 'Saving…' : 'Save Changes'}
      </Button>
    </div>
  );
}
