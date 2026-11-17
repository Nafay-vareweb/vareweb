'use client';

import { useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { formatShiftWindow } from '@/lib/attendance';
import { usePhoneField, validateFields } from '@/hooks/useContactFields';
import { FieldMessage } from '@/components/forms/FieldMessage';

interface Employee {
  id: string;
  employeeCode: string;
  email: string;
  name: string;
  department: string | null;
  designation: string | null;
  phone: string | null;
  dateOfBirth: string | null;
  gender: string | null;
  address: string | null;
  profileImage: string | null;
  emergencyContactName: string | null;
  emergencyContactPhone: string | null;
  shiftStartHour: number | null;
  salaryType: 'HOURLY' | 'FIXED';
}

type ProfileForm = {
  phone: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  profileImage: string;
};

export default function PortalProfilePage() {
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [form, setForm] = useState<ProfileForm | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [pw, setPw] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [pwSaving, setPwSaving] = useState(false);
  const [pwError, setPwError] = useState<string | null>(null);
  const [pwSuccess, setPwSuccess] = useState(false);

  useEffect(() => {
    fetch('/api/portal/auth/me')
      .then((r) => r.json())
      .then((data) => {
        if (!data.ok) return;
        const emp: Employee = data.employee;
        setEmployee(emp);
        setForm({
          phone: emp.phone ?? '',
          dateOfBirth: emp.dateOfBirth ? emp.dateOfBirth.slice(0, 10) : '',
          gender: emp.gender ?? '',
          address: emp.address ?? '',
          emergencyContactName: emp.emergencyContactName ?? '',
          emergencyContactPhone: emp.emergencyContactPhone ?? '',
          profileImage: emp.profileImage ?? '',
        });
      });
  }, []);

  const set = <K extends keyof ProfileForm>(key: K, value: ProfileForm[K]) =>
    setForm((f) => (f ? { ...f, [key]: value } : f));

  // 'ANY': the team includes a Pakistan delivery hub. US numbers are still normalised.
  const phoneField = usePhoneField(form?.phone ?? '', (v) => set('phone', v), { region: 'ANY' });
  const emergencyPhoneField = usePhoneField(form?.emergencyContactPhone ?? '', (v) => set('emergencyContactPhone', v), { region: 'ANY' });

  const handleUpload = async (file: File) => {
    setUploading(true);
    const body = new FormData();
    body.append('file', file);
    body.append('kind', 'avatar');
    const res = await fetch('/api/portal/upload', { method: 'POST', body });
    const data = await res.json();
    setUploading(false);
    if (data.ok) set('profileImage', data.url);
    else setError(data.error || 'Upload failed.');
  };

  const handleSave = async () => {
    if (!form) return;
    if (!validateFields(phoneField, emergencyPhoneField)) {
      setError('Please fix the highlighted fields.');
      return;
    }
    setSaving(true);
    setError(null);
    setSuccess(false);
    const res = await fetch('/api/portal/profile', {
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

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwError(null);
    setPwSuccess(false);
    if (pw.newPassword !== pw.confirm) {
      setPwError('New passwords do not match.');
      return;
    }
    setPwSaving(true);
    const res = await fetch('/api/portal/auth/change-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ currentPassword: pw.currentPassword, newPassword: pw.newPassword }),
    });
    const data = await res.json();
    setPwSaving(false);
    if (!data.ok) {
      setPwError(data.error || 'Could not change password.');
      return;
    }
    setPw({ currentPassword: '', newPassword: '', confirm: '' });
    setPwSuccess(true);
  };

  if (!employee || !form) {
    return <p className="text-sm text-muted-foreground">Loading…</p>;
  }

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">My Profile</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {employee.employeeCode} · {employee.department || 'No department'} · {employee.designation || 'No designation'}
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          Shift: {formatShiftWindow(employee.shiftStartHour ?? undefined)} PKT · Set by admin
        </p>
      </div>

      <div className="rounded-xl border bg-background p-5 space-y-4">
        <h2 className="text-sm font-semibold">Personal Information</h2>

        <div className="flex items-center gap-4">
          {form.profileImage ? (
            <img src={form.profileImage} alt="" className="w-16 h-16 rounded-full object-cover border" />
          ) : (
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-lg font-bold text-muted-foreground">
              {employee.name.charAt(0)}
            </div>
          )}
          <label className="text-xs font-medium text-vare-purple cursor-pointer">
            {uploading ? 'Uploading…' : 'Change photo'}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              disabled={uploading}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleUpload(file);
              }}
            />
          </label>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Name</label>
            <Input value={employee.name} disabled />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Email</label>
            <Input value={employee.email} disabled />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Phone</label>
            <Input {...phoneField.inputProps} />
            <FieldMessage field={phoneField} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Date of Birth</label>
            <input
              type="date"
              value={form.dateOfBirth}
              onChange={(e) => set('dateOfBirth', e.target.value)}
              className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Gender</label>
          <select
            value={form.gender}
            onChange={(e) => set('gender', e.target.value)}
            className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="">Prefer not to say</option>
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
            <option value="OTHER">Other</option>
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Address</label>
          <Textarea value={form.address} onChange={(e) => set('address', e.target.value)} rows={2} />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Emergency Contact Name</label>
            <Input value={form.emergencyContactName} onChange={(e) => set('emergencyContactName', e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Emergency Contact Phone</label>
            <Input {...emergencyPhoneField.inputProps} />
            <FieldMessage field={emergencyPhoneField} />
          </div>
        </div>

        {error && <p className="text-sm text-destructive">{error}</p>}
        {success && <p className="text-sm text-emerald-600">Saved.</p>}
        <Button onClick={handleSave} disabled={saving}>
          {saving ? 'Saving…' : 'Save Changes'}
        </Button>
      </div>

      <form onSubmit={handleChangePassword} className="rounded-xl border bg-background p-5 space-y-4">
        <h2 className="text-sm font-semibold">Change Password</h2>
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Current Password</label>
          <Input
            type="password"
            value={pw.currentPassword}
            onChange={(e) => setPw((p) => ({ ...p, currentPassword: e.target.value }))}
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">New Password</label>
            <Input
              type="password"
              value={pw.newPassword}
              onChange={(e) => setPw((p) => ({ ...p, newPassword: e.target.value }))}
              minLength={8}
              required
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Confirm New Password</label>
            <Input
              type="password"
              value={pw.confirm}
              onChange={(e) => setPw((p) => ({ ...p, confirm: e.target.value }))}
              minLength={8}
              required
            />
          </div>
        </div>
        {pwError && <p className="text-sm text-destructive">{pwError}</p>}
        {pwSuccess && <p className="text-sm text-emerald-600">Password changed.</p>}
        <Button type="submit" disabled={pwSaving} variant="outline">
          {pwSaving ? 'Changing…' : 'Change Password'}
        </Button>
      </form>
    </div>
  );
}
