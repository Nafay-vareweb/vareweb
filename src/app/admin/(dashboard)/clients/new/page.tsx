'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useEmailField, usePhoneField } from '@/hooks/useContactFields';
import { FieldMessage } from '@/components/forms/FieldMessage';

export default function NewClientPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '', companyName: '', phone: '', adminNote: '' });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  // 'ANY': an admin may be recording a client outside the US. US numbers are still normalised.
  const emailField = useEmailField(form.email, (v) => set('email', v), { required: true });
  const phoneField = usePhoneField(form.phone, (v) => set('phone', v), { region: 'ANY' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const res = await fetch('/api/admin/clients', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setSaving(false);
    if (!data.ok) {
      setError(data.error || 'Could not create client.');
      return;
    }
    router.push(`/admin/clients/${data.client.id}`);
  };

  return (
    <div className="max-w-lg space-y-6">
      <Link href="/admin/clients" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Clients
      </Link>

      <div>
        <h1 className="text-2xl font-bold">New Client</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Set up their login here — they&apos;ll fill in their own Website Info after signing in.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-xl border bg-background p-5 space-y-4">
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Name *</label>
          <Input value={form.name} onChange={(e) => set('name', e.target.value)} required autoFocus />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Email *</label>
          <Input {...emailField.inputProps} />
          <FieldMessage field={emailField} />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Temporary Password *</label>
          <Input type="text" value={form.password} onChange={(e) => set('password', e.target.value)} minLength={8} required />
          <p className="text-[11px] text-muted-foreground">At least 8 characters. Share this with the client — they can change it after logging in.</p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Company</label>
            <Input value={form.companyName} onChange={(e) => set('companyName', e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Phone</label>
            <Input {...phoneField.inputProps} placeholder="(214) 234-5678" />
            <FieldMessage field={phoneField} />
          </div>
        </div>
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Internal Note (not visible to client)</label>
          <Textarea rows={2} value={form.adminNote} onChange={(e) => set('adminNote', e.target.value)} />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <Button type="submit" disabled={saving}>
          {saving ? 'Creating…' : 'Create Client'}
        </Button>
      </form>
    </div>
  );
}
