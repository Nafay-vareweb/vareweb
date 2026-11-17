'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, User as UserIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useEmailField, validateFields } from '@/hooks/useContactFields';
import { FieldMessage } from '@/components/forms/FieldMessage';

export interface AuthorFormValue {
  id?: string;
  name: string;
  avatarUrl: string;
  bio: string;
  email: string;
  linkedin: string;
  twitter: string;
  website: string;
  github: string;
  googleScholarUrl: string;
}

export default function AuthorForm({ initial }: { initial: AuthorFormValue }) {
  const router = useRouter();
  const [value, setValue] = useState<AuthorFormValue>(initial);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = <K extends keyof AuthorFormValue>(key: K, val: AuthorFormValue[K]) =>
    setValue((v) => ({ ...v, [key]: val }));

  // Optional, but if an author's email is given it must be a real address.
  const emailField = useEmailField(value.email, (v) => set('email', v));

  const handleAvatarUpload = async (file: File) => {
    setUploading(true);
    try {
      const form = new FormData();
      form.append('file', file);
      form.append('kind', 'avatar');
      const res = await fetch('/api/admin/upload', { method: 'POST', body: form });
      const data = await res.json();
      if (data.ok) set('avatarUrl', data.url);
    } finally {
      setUploading(false);
    }
  };

  const save = async () => {
    if (!value.name.trim()) {
      setError('Name is required.');
      return;
    }
    if (!validateFields(emailField)) {
      setError('Please fix the highlighted fields.');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const url = value.id ? `/api/admin/authors/${value.id}` : '/api/admin/authors';
      const method = value.id ? 'PATCH' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(value),
      });

      const raw = await res.text();
      let data: { ok?: boolean; error?: string } = {};
      try {
        data = raw ? JSON.parse(raw) : {};
      } catch {
        setError(`Server rejected the request (${res.status}). Try again in a moment.`);
        return;
      }

      if (!res.ok || !data.ok) {
        setError(data.error || `Failed to save (${res.status}).`);
        return;
      }
      router.push('/admin/authors');
    } catch {
      setError('Network error — the request never reached the server. Check your connection and try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-xl space-y-6">
      <Link href="/admin/authors" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Authors
      </Link>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <div className="rounded-xl border bg-background p-5 space-y-4">
        <div className="flex items-center gap-4">
          {value.avatarUrl ? (
            <img src={value.avatarUrl} alt="" className="w-16 h-16 rounded-full object-cover border" />
          ) : (
            <div className="w-16 h-16 rounded-full border-2 border-dashed flex items-center justify-center text-muted-foreground flex-shrink-0">
              <UserIcon className="w-6 h-6" />
            </div>
          )}
          <input
            type="file"
            accept="image/*"
            disabled={uploading}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleAvatarUpload(f);
              e.target.value = '';
            }}
            className="text-xs text-muted-foreground file:border-0 file:bg-[#fff] file:text-sm file:cursor-pointer file:underline"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Name</label>
          <Input value={value.name} onChange={(e) => set('name', e.target.value)} />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Bio / Description</label>
          <Textarea value={value.bio} onChange={(e) => set('bio', e.target.value)} rows={4} />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Email</label>
          <Input {...emailField.inputProps} />
          <FieldMessage field={emailField} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">LinkedIn URL</label>
            <Input value={value.linkedin} onChange={(e) => set('linkedin', e.target.value)} placeholder="https://linkedin.com/in/…" />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Twitter / X URL</label>
            <Input value={value.twitter} onChange={(e) => set('twitter', e.target.value)} placeholder="https://x.com/…" />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Website</label>
            <Input value={value.website} onChange={(e) => set('website', e.target.value)} placeholder="https://…" />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">GitHub URL</label>
            <Input value={value.github} onChange={(e) => set('github', e.target.value)} placeholder="https://github.com/…" />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Google Scholar URL</label>
            <Input
              value={value.googleScholarUrl}
              onChange={(e) => set('googleScholarUrl', e.target.value)}
              placeholder="https://scholar.google.com/citations?user=…"
            />
          </div>
        </div>
      </div>
      <Button onClick={save} disabled={saving}>
        {saving ? 'Saving…' : 'Save Author'}
      </Button>
    </div>
  );
}
