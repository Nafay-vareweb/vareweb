'use client';

import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader, Panel } from '@/components/console/primitives';
import { ThemeMenu } from '@/components/console/ThemeMenu';

export default function AdminAccountPage() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [savedName, setSavedName] = useState('');
  const [savingName, setSavingName] = useState(false);
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' });
  const [savingPw, setSavingPw] = useState(false);
  const [pwError, setPwError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/admin/auth/me', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => {
        if (d.ok) {
          setEmail(d.user.email);
          setName(d.user.name);
          setSavedName(d.user.name);
        }
      })
      .catch(() => {});
  }, []);

  const saveName = async () => {
    setSavingName(true);
    try {
      const res = await fetch('/api/admin/auth/me', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error);
      setSavedName(json.user.name);
      toast.success('Name updated');
    } catch (err) {
      toast.error(err instanceof Error && err.message ? err.message : "Couldn't update your name.");
    } finally {
      setSavingName(false);
    }
  };

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwError(null);
    if (pw.next !== pw.confirm) {
      setPwError("The new passwords don't match.");
      return;
    }
    setSavingPw(true);
    try {
      const res = await fetch('/api/admin/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword: pw.current, newPassword: pw.next }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error);
      setPw({ current: '', next: '', confirm: '' });
      toast.success('Password changed');
    } catch (err) {
      setPwError(err instanceof Error && err.message ? err.message : "Couldn't change the password.");
    } finally {
      setSavingPw(false);
    }
  };

  return (
    <div className="max-w-3xl">
      <PageHeader title="Account settings" description="Your admin profile, password and display preferences." />
      <div className="space-y-4">
        <Panel title="Profile">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-muted-foreground">Display name</span>
              <Input value={name} onChange={(e) => setName(e.target.value)} maxLength={80} />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-muted-foreground">Login email</span>
              <Input value={email} disabled readOnly />
            </label>
          </div>
          <div className="mt-4 flex justify-end">
            <Button onClick={saveName} disabled={savingName || !name.trim() || name === savedName}>
              {savingName && <Loader2 className="size-4 animate-spin" />} Save
            </Button>
          </div>
        </Panel>

        <Panel title="Change password">
          <form onSubmit={changePassword} className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-muted-foreground">Current password</span>
              <Input type="password" autoComplete="current-password" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} required />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-muted-foreground">New password</span>
              <Input type="password" autoComplete="new-password" minLength={10} value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} required />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-muted-foreground">Confirm new password</span>
              <Input type="password" autoComplete="new-password" minLength={10} value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} required />
            </label>
            {pwError && (
              <p role="alert" className="text-sm text-destructive sm:col-span-3">
                {pwError}
              </p>
            )}
            <div className="flex items-center justify-between gap-3 sm:col-span-3">
              <p className="text-xs text-muted-foreground">At least 10 characters.</p>
              <Button type="submit" disabled={savingPw}>
                {savingPw && <Loader2 className="size-4 animate-spin" />} Change password
              </Button>
            </div>
          </form>
        </Panel>

        <Panel title="Appearance">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">Light, dark, or follow your device setting.</p>
            <ThemeMenu />
          </div>
        </Panel>
      </div>
    </div>
  );
}
