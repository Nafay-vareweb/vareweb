'use client';

import { useEffect, useState, useCallback } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface LeaveRequest {
  id: string;
  type: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED';
  adminNote: string | null;
  createdAt: string;
}

const TYPE_LABELS: Record<string, string> = {
  SICK: 'Sick Leave',
  CASUAL: 'Casual Leave',
  ANNUAL: 'Annual Leave',
  UNPAID: 'Unpaid Leave',
  WORK_FROM_HOME: 'Work From Home',
};

const STATUS_STYLES: Record<string, string> = {
  PENDING: 'bg-amber-100 text-amber-700',
  APPROVED: 'bg-emerald-100 text-emerald-700',
  REJECTED: 'bg-red-100 text-red-700',
  CANCELLED: 'bg-gray-100 text-gray-600',
};

const emptyForm = { type: 'CASUAL', startDate: '', endDate: '', reason: '' };

export default function PortalLeavePage() {
  const [requests, setRequests] = useState<LeaveRequest[] | null>(null);
  const [error, setError] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(false);
    try {
      const res = await fetch('/api/portal/leave-requests').then((r) => r.json());
      if (!res.ok) throw new Error();
      setRequests(res.requests);
    } catch {
      setError(true);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const set = <K extends keyof typeof emptyForm>(key: K, value: (typeof emptyForm)[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);
    const res = await fetch('/api/portal/leave-requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setSubmitting(false);
    if (!data.ok) {
      setFormError(data.error || 'Could not submit request.');
      return;
    }
    setForm(emptyForm);
    load();
  };

  const handleCancel = async (id: string) => {
    if (!window.confirm('Cancel this request?')) return;
    const res = await fetch(`/api/portal/leave-requests/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'CANCELLED' }),
    });
    const data = await res.json();
    if (data.ok) load();
    else toast.error(data.error || 'Could not cancel request.');
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold">Leave &amp; Work From Home</h1>
        <p className="text-sm text-muted-foreground mt-1">Request time off or a WFH day.</p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-xl border bg-background p-5 space-y-4">
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Type</label>
          <select
            value={form.type}
            onChange={(e) => set('type', e.target.value)}
            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
          >
            {Object.entries(TYPE_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Start Date</label>
            <input
              type="date"
              value={form.startDate}
              onChange={(e) => set('startDate', e.target.value)}
              required
              className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">End Date</label>
            <input
              type="date"
              value={form.endDate}
              onChange={(e) => set('endDate', e.target.value)}
              required
              className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
            />
          </div>
        </div>
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Reason</label>
          <Textarea value={form.reason} onChange={(e) => set('reason', e.target.value)} required rows={3} />
        </div>
        {formError && <p className="text-sm text-destructive">{formError}</p>}
        <Button type="submit" disabled={submitting} className="w-full">
          {submitting ? 'Submitting…' : 'Submit Request'}
        </Button>
      </form>

      <div className="rounded-xl border bg-background">
        <div className="px-5 py-4 border-b">
          <h2 className="font-semibold text-sm">My Requests</h2>
        </div>
        <div className="divide-y">
          {error ? (
            <p className="px-5 py-8 text-sm text-destructive text-center">Couldn&apos;t load your requests.</p>
          ) : !requests ? (
            <p className="px-5 py-8 text-sm text-muted-foreground text-center">Loading…</p>
          ) : requests.length === 0 ? (
            <p className="px-5 py-8 text-sm text-muted-foreground text-center">No requests yet.</p>
          ) : (
            requests.map((r) => (
              <div key={r.id} className="px-5 py-4 space-y-1.5">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium">{TYPE_LABELS[r.type] ?? r.type}</p>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${STATUS_STYLES[r.status]}`}>
                    {r.status}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {new Date(r.startDate).toLocaleDateString()} – {new Date(r.endDate).toLocaleDateString()}
                </p>
                <p className="text-xs text-muted-foreground">{r.reason}</p>
                {r.adminNote && (
                  <p className="text-xs text-foreground bg-muted rounded-md px-2 py-1 mt-1">Note: {r.adminNote}</p>
                )}
                {r.status === 'PENDING' && (
                  <button
                    onClick={() => handleCancel(r.id)}
                    className="text-xs text-destructive font-medium hover:underline mt-1"
                  >
                    Cancel request
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
