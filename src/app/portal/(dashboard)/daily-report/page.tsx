'use client';

import { useEffect, useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { computeShiftDate } from '@/lib/attendance';

interface DailyReport {
  id: string;
  reportDate: string;
  tasksCompleted: string;
  clientNotes: string | null;
  updatedAt: string;
}

function dateKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export default function PortalDailyReportPage() {
  const [reports, setReports] = useState<DailyReport[] | null>(null);
  const [tasksCompleted, setTasksCompleted] = useState('');
  const [clientNotes, setClientNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [todayKey, setTodayKey] = useState<string | null>(null);

  // One combined load: fetches the employee's shiftStartHour and the report
  // history together, computes today's key locally, and pre-fills the form
  // if today's report already exists — all in one place, rather than
  // reacting to state set by a separate effect.
  const load = async () => {
    const [meData, reportsData] = await Promise.all([
      fetch('/api/portal/auth/me').then((r) => r.json()),
      fetch('/api/portal/daily-reports').then((r) => r.json()),
    ]);
    if (!meData.ok || !reportsData.ok) return;
    const shiftStartHour = meData.employee.shiftStartHour ?? undefined;
    const key = dateKey(computeShiftDate(new Date(), shiftStartHour));
    const reportsList: DailyReport[] = reportsData.reports;
    setTodayKey(key);
    setReports(reportsList);
    const existing = reportsList.find((r) => dateKey(new Date(r.reportDate)) === key);
    if (existing) {
      setTasksCompleted(existing.tasksCompleted);
      setClientNotes(existing.clientNotes ?? '');
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tasksCompleted.trim()) {
      setError('Please describe what you worked on.');
      return;
    }
    setSaving(true);
    setError(null);
    setSuccess(false);
    const res = await fetch('/api/portal/daily-reports', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tasksCompleted, clientNotes }),
    });
    const data = await res.json();
    setSaving(false);
    if (!data.ok) {
      setError(data.error || 'Could not save report.');
      return;
    }
    setSuccess(true);
    load();
  };

  const history = reports?.filter((r) => dateKey(new Date(r.reportDate)) !== todayKey) ?? [];

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold">Daily Report</h1>
        <p className="text-sm text-muted-foreground mt-1">What you worked on today — visible to admin.</p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-xl border bg-background p-5 space-y-4">
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Tasks Completed</label>
          <Textarea
            value={tasksCompleted}
            onChange={(e) => setTasksCompleted(e.target.value)}
            rows={5}
            placeholder="What did you work on this shift?"
            required
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Client Notes (optional)</label>
          <Textarea
            value={clientNotes}
            onChange={(e) => setClientNotes(e.target.value)}
            rows={3}
            placeholder="Any client-facing updates, requests, or context worth noting"
          />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        {success && <p className="text-sm text-emerald-600">Saved — you can update it again any time today.</p>}
        <Button type="submit" disabled={saving}>
          {saving ? 'Saving…' : 'Save Today’s Report'}
        </Button>
      </form>

      <div className="rounded-xl border bg-background">
        <div className="px-5 py-4 border-b">
          <h2 className="font-semibold text-sm">Past Reports</h2>
        </div>
        <div className="divide-y">
          {!reports ? (
            <p className="px-5 py-8 text-sm text-muted-foreground text-center">Loading…</p>
          ) : history.length === 0 ? (
            <p className="px-5 py-8 text-sm text-muted-foreground text-center">No past reports yet.</p>
          ) : (
            history.map((r) => (
              <div key={r.id} className="px-5 py-4">
                <p className="text-xs font-semibold text-muted-foreground">
                  {new Date(r.reportDate).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                </p>
                <p className="text-sm mt-1 whitespace-pre-wrap">{r.tasksCompleted}</p>
                {r.clientNotes && (
                  <p className="text-xs text-muted-foreground mt-2 whitespace-pre-wrap">Client notes: {r.clientNotes}</p>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
