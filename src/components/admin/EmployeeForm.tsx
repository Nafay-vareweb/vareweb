'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, User as UserIcon, Copy, RefreshCw } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { EMPLOYEE_ROLES } from '@/lib/roles';
import { DEFAULT_SHIFT_START_HOUR_PKT, formatShiftWindow } from '@/lib/attendance';
import { useEmailField, usePhoneField, validateFields } from '@/hooks/useContactFields';
import { FieldMessage } from '@/components/forms/FieldMessage';

export interface EmployeeFormValue {
  id?: string;
  employeeCode?: string;
  name: string;
  email: string;
  password: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  profileImage: string;
  department: string;
  designation: string;
  employmentType: string;
  status: string;
  joiningDate: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  hourlyRate: string;
  salaryType: string;
  fixedSalary: string;
  shiftStartHour: string;
  roles: string[];
}

// Common evening/night start hours a night-shift software house would
// actually assign — not the full 0-23 range, to keep the picker meaningful.
const SHIFT_HOUR_OPTIONS = [16, 17, 18, 19, 20, 21, 22, 23, 0, 1, 2];

const PASSWORD_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$%';

function generatePassword(length = 12) {
  let out = '';
  for (let i = 0; i < length; i++) {
    out += PASSWORD_CHARS[Math.floor(Math.random() * PASSWORD_CHARS.length)];
  }
  return out;
}

export default function EmployeeForm({ initial }: { initial: EmployeeFormValue }) {
  const router = useRouter();
  const isEdit = Boolean(initial.id);
  const [value, setValue] = useState<EmployeeFormValue>(initial);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPasswordSection, setShowPasswordSection] = useState(!isEdit);

  const set = <K extends keyof EmployeeFormValue>(key: K, val: EmployeeFormValue[K]) =>
    setValue((v) => ({ ...v, [key]: val }));

  // Phones accept international numbers ('ANY'): the team includes a Pakistan
  // delivery hub. US numbers are still normalised; anything else must just look real.
  const emailField = useEmailField(value.email, (v) => set('email', v), { required: true });
  const phoneField = usePhoneField(value.phone, (v) => set('phone', v), { region: 'ANY' });
  const emergencyPhoneField = usePhoneField(value.emergencyContactPhone, (v) => set('emergencyContactPhone', v), { region: 'ANY' });

  const toggleRole = (roleId: string) =>
    setValue((v) => ({
      ...v,
      roles: v.roles.includes(roleId) ? v.roles.filter((r) => r !== roleId) : [...v.roles, roleId],
    }));

  const handleGeneratePassword = () => {
    const pw = generatePassword();
    set('password', pw);
  };

  const handleCopyPassword = async () => {
    if (!value.password) return;
    await navigator.clipboard.writeText(value.password);
    toast.success('Password copied to clipboard.');
  };

  const handleAvatarUpload = async (file: File) => {
    setUploading(true);
    try {
      const form = new FormData();
      form.append('file', file);
      form.append('kind', 'avatar');
      const res = await fetch('/api/admin/upload', { method: 'POST', body: form });
      const data = await res.json();
      if (data.ok) set('profileImage', data.url);
    } finally {
      setUploading(false);
    }
  };

  const save = async () => {
    if (!value.name.trim()) {
      setError('Name is required.');
      return;
    }
    if (!validateFields(emailField, phoneField, emergencyPhoneField)) {
      setError('Please fix the highlighted fields.');
      return;
    }
    if (!isEdit && value.password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (!value.joiningDate) {
      setError('Joining date is required.');
      return;
    }

    setSaving(true);
    setError(null);
    try {
      const url = isEdit ? `/api/admin/hr/employees/${value.id}` : '/api/admin/hr/employees';
      const method = isEdit ? 'PATCH' : 'POST';
      const payload: Record<string, unknown> = { ...value };
      // Only send a password on edit if the admin actually filled in a reset value.
      if (isEdit && !value.password) delete payload.password;
      delete payload.employeeCode; // server-generated, never sent
      payload.hourlyRate = value.hourlyRate ? Number(value.hourlyRate) : undefined;
      payload.fixedSalary = value.fixedSalary ? Number(value.fixedSalary) : undefined;
      payload.shiftStartHour = value.shiftStartHour !== '' ? Number(value.shiftStartHour) : null;

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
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
      router.push('/admin/hr/employees');
    } catch {
      setError('Network error — the request never reached the server. Check your connection and try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-xl space-y-6">
      <Link
        href="/admin/hr/employees"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Employees
      </Link>
      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="rounded-xl border bg-background p-5 space-y-4">
        {isEdit && (
          <p className="text-xs text-muted-foreground">
            Employee Code: <span className="font-mono font-medium text-foreground">{initial.employeeCode}</span>
          </p>
        )}

        <div className="flex items-center gap-4">
          {value.profileImage ? (
            <img src={value.profileImage} alt="" className="w-16 h-16 rounded-full object-cover border" />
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

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Name</label>
            <Input value={value.name} onChange={(e) => set('name', e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Email</label>
            <Input {...emailField.inputProps} />
            <FieldMessage field={emailField} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Phone</label>
            <Input {...phoneField.inputProps} placeholder="+92 300 1234567 or (214) 234-5678" />
            <FieldMessage field={phoneField} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Date of Birth</label>
            <input
              type="date"
              value={value.dateOfBirth}
              onChange={(e) => set('dateOfBirth', e.target.value)}
              className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Gender</label>
          <select
            value={value.gender}
            onChange={(e) => set('gender', e.target.value)}
            className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="">Not specified</option>
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
            <option value="OTHER">Other</option>
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Address</label>
          <Textarea value={value.address} onChange={(e) => set('address', e.target.value)} rows={2} />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Department</label>
            <Input value={value.department} onChange={(e) => set('department', e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Designation</label>
            <Input value={value.designation} onChange={(e) => set('designation', e.target.value)} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Employment Type</label>
            <select
              value={value.employmentType}
              onChange={(e) => set('employmentType', e.target.value)}
              className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="FULL_TIME">Full-Time</option>
              <option value="PART_TIME">Part-Time</option>
              <option value="CONTRACT">Contract</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Joining Date</label>
            <input
              type="date"
              value={value.joiningDate}
              onChange={(e) => set('joiningDate', e.target.value)}
              className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Shift Start Time (PKT)</label>
          <select
            value={value.shiftStartHour}
            onChange={(e) => set('shiftStartHour', e.target.value)}
            className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="">Site default ({formatShiftWindow(DEFAULT_SHIFT_START_HOUR_PKT)})</option>
            {SHIFT_HOUR_OPTIONS.map((h) => (
              <option key={h} value={h}>
                {formatShiftWindow(h)}
              </option>
            ))}
          </select>
          <p className="text-[11px] text-muted-foreground">Shift is a fixed 9 hours — only the start time moves.</p>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs text-muted-foreground">Salary Type</label>
          <div className="flex gap-1 rounded-lg border p-1 w-fit">
            {(['HOURLY', 'FIXED'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => set('salaryType', t)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                  value.salaryType === t ? 'bg-vare-purple text-white' : 'text-muted-foreground hover:bg-muted'
                }`}
              >
                {t === 'HOURLY' ? 'Hourly' : 'Fixed Salary'}
              </button>
            ))}
          </div>
        </div>

        {value.salaryType === 'FIXED' ? (
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Fixed Salary per Period (Rs)</label>
            <Input
              type="number"
              min="0"
              step="0.01"
              value={value.fixedSalary}
              onChange={(e) => set('fixedSalary', e.target.value)}
              placeholder="Flat amount, regardless of hours worked"
            />
          </div>
        ) : (
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Hourly Rate (Rs)</label>
            <Input
              type="number"
              min="0"
              step="0.01"
              value={value.hourlyRate}
              onChange={(e) => set('hourlyRate', e.target.value)}
              placeholder="Used to generate payroll"
            />
          </div>
        )}

        <div className="space-y-1.5">
          <label className="text-xs text-muted-foreground">Roles</label>
          <p className="text-[11px] text-muted-foreground -mt-0.5">Controls what the employee sees in their portal.</p>
          <div className="grid grid-cols-2 gap-2 pt-1">
            {EMPLOYEE_ROLES.map((role) => (
              <label key={role.id} className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={value.roles.includes(role.id)}
                  onChange={() => toggleRole(role.id)}
                  className="rounded border-input"
                />
                {role.label}
              </label>
            ))}
          </div>
        </div>

        {isEdit && (
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Status</label>
            <select
              value={value.status}
              onChange={(e) => set('status', e.target.value)}
              className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="ACTIVE">Active</option>
              <option value="ON_LEAVE">On Leave</option>
              <option value="TERMINATED">Terminated</option>
            </select>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Emergency Contact Name</label>
            <Input value={value.emergencyContactName} onChange={(e) => set('emergencyContactName', e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Emergency Contact Phone</label>
            <Input {...emergencyPhoneField.inputProps} />
            <FieldMessage field={emergencyPhoneField} />
          </div>
        </div>
      </div>

      <div className="rounded-xl border bg-background p-5 space-y-3">
        {isEdit ? (
          <button
            type="button"
            onClick={() => setShowPasswordSection((v) => !v)}
            className="text-sm font-semibold text-left w-full"
          >
            Reset Password {showPasswordSection ? '▲' : '▼'}
          </button>
        ) : (
          <h2 className="text-sm font-semibold">Initial Password</h2>
        )}

        {showPasswordSection && (
          <>
            <div className="flex gap-2">
              <Input
                value={value.password}
                onChange={(e) => set('password', e.target.value)}
                placeholder={isEdit ? 'Leave blank to keep current password' : 'Minimum 8 characters'}
                className="font-mono"
              />
              <Button type="button" variant="outline" size="icon" onClick={handleGeneratePassword} aria-label="Generate password">
                <RefreshCw className="w-4 h-4" />
              </Button>
              <Button type="button" variant="outline" size="icon" onClick={handleCopyPassword} aria-label="Copy password">
                <Copy className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              This can&apos;t be shown again after saving — copy it and hand it to the employee out-of-band.
            </p>
          </>
        )}
      </div>

      <Button onClick={save} disabled={saving}>
        {saving ? 'Saving…' : isEdit ? 'Save Employee' : 'Create Employee'}
      </Button>
    </div>
  );
}
