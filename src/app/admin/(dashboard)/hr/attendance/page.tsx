'use client';

import { Fragment, useEffect, useState, useCallback } from 'react';
import { RotateCcw } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface EmployeeOption {
  id: string;
  employeeCode: string;
  name: string;
}

interface AttendanceBreak {
  id: string;
  breakStartAt: string;
  breakEndAt: string | null;
}

interface AttendanceRow {
  id: string;
  shiftDate: string;
  checkInAt: string;
  checkOutAt: string | null;
  status: 'PRESENT' | 'LATE';
  isEarlyLeave: boolean;
  deductionAmount: string;
  deductionNote: string | null;
  breaks: AttendanceBreak[];
  employee: { id: string; employeeCode: string; name: string };
}

function monthBounds(now: Date) {
  const from = new Date(now.getFullYear(), now.getMonth(), 1);
  const to = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return { from: fmt(from), to: fmt(to) };
}

function totalBreakMs(breaks: AttendanceBreak[]) {
  return breaks.reduce((sum, b) => {
    if (!b.breakEndAt) return sum;
    return sum + (new Date(b.breakEndAt).getTime() - new Date(b.breakStartAt).getTime());
  }, 0);
}

function hoursWorked(checkInAt: string, checkOutAt: string | null, breaks: AttendanceBreak[]) {
  if (!checkOutAt) return '—';
  const ms = new Date(checkOutAt).getTime() - new Date(checkInAt).getTime() - totalBreakMs(breaks);
  return (ms / 3_600_000).toFixed(1);
}

export default function AdminAttendancePage() {
  const defaultRange = monthBounds(new Date());
  const [employees, setEmployees] = useState<EmployeeOption[]>([]);
  const [employeeId, setEmployeeId] = useState('');
  const [from, setFrom] = useState(defaultRange.from);
  const [to, setTo] = useState(defaultRange.to);
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PRESENT' | 'LATE'>('ALL');
  const [records, setRecords] = useState<AttendanceRow[] | null>(null);
  const [resumingId, setResumingId] = useState<string | null>(null);
  const [resumeAmount, setResumeAmount] = useState('');
  const [resumeNote, setResumeNote] = useState('');
  const [resumeBusy, setResumeBusy] = useState(false);

  const load = useCallback(() => {
    const qs = new URLSearchParams({ from, to });
    if (employeeId) qs.set('employeeId', employeeId);
    fetch(`/api/admin/hr/attendance?${qs.toString()}`)
      .then((r) => r.json())
      .then((data) => setRecords(data.ok ? data.records : []));
  }, [employeeId, from, to]);

  useEffect(() => {
    fetch('/api/admin/hr/employees')
      .then((r) => r.json())
      .then((d) => {
        if (d.ok) setEmployees(d.employees);
      });
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openResumeForm = (row: AttendanceRow) => {
    setResumingId(row.id);
    setResumeAmount(row.deductionAmount && row.deductionAmount !== '0' ? row.deductionAmount : '');
    setResumeNote(row.deductionNote ?? '');
  };

  const submitResume = async (id: string) => {
    setResumeBusy(true);
    const amount = Number(resumeAmount || 0);
    await fetch(`/api/admin/hr/attendance/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resume: true, deductionAmount: amount, deductionNote: resumeNote }),
    });
    setResumeBusy(false);
    setResumingId(null);
    load();
  };

  const filtered = records?.filter((r) => statusFilter === 'ALL' || r.status === statusFilter) ?? [];
  const presentCount = records?.filter((r) => r.status === 'PRESENT').length ?? 0;
  const lateCount = records?.filter((r) => r.status === 'LATE').length ?? 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Attendance</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {records?.length ?? '—'} shifts · {presentCount} present · {lateCount} late
        </p>
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground block">Employee</label>
          <select
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
            className="h-9 rounded-md border border-input bg-background px-3 text-sm min-w-[160px]"
          >
            <option value="">All employees</option>
            {employees.map((e) => (
              <option key={e.id} value={e.id}>
                {e.employeeCode} · {e.name}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground block">From</label>
          <input
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="h-9 rounded-md border border-input bg-background px-3 text-sm"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground block">To</label>
          <input
            type="date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="h-9 rounded-md border border-input bg-background px-3 text-sm"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground block">Status</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'ALL' | 'PRESENT' | 'LATE')}
            className="h-9 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="ALL">All</option>
            <option value="PRESENT">Present</option>
            <option value="LATE">Late</option>
          </select>
        </div>
      </div>

      <div className="rounded-xl border bg-background overflow-hidden overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="text-left px-4 py-3 font-semibold">Date</th>
              <th className="text-left px-4 py-3 font-semibold">Employee</th>
              <th className="text-left px-4 py-3 font-semibold">Check-in</th>
              <th className="text-left px-4 py-3 font-semibold">Check-out</th>
              <th className="text-left px-4 py-3 font-semibold">Hours</th>
              <th className="text-left px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y">
            {filtered.map((r) => (
              <Fragment key={r.id}>
                <tr className="hover:bg-muted/30">
                  <td className="px-4 py-3">{new Date(r.shiftDate).toLocaleDateString()}</td>
                  <td className="px-4 py-3 font-medium">{r.employee.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {new Date(r.checkInAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {r.checkOutAt
                      ? new Date(r.checkOutAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                      : 'Still checked in'}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{hoursWorked(r.checkInAt, r.checkOutAt, r.breaks)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {r.isEarlyLeave && (
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-orange-100 text-orange-700">
                          Early Leave
                        </span>
                      )}
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          r.status === 'LATE' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        {r.status}
                      </span>
                      {Number(r.deductionAmount) > 0 && (
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-red-100 text-red-700">
                          -Rs {r.deductionAmount}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {r.checkOutAt && (
                      <button
                        onClick={() => (resumingId === r.id ? setResumingId(null) : openResumeForm(r))}
                        className="p-1.5 rounded hover:bg-muted text-muted-foreground"
                        aria-label="Resume check-in"
                        title="Resume check-in"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </td>
                </tr>
                {resumingId === r.id && (
                  <tr className="bg-muted/20">
                    <td colSpan={7} className="px-4 py-4">
                      <div className="flex flex-wrap items-end gap-3">
                        <p className="text-xs text-muted-foreground w-full">
                          Reopens this check-in (clears check-out) so {r.employee.name} can check out again properly.
                        </p>
                        <div className="space-y-1">
                          <label className="text-xs text-muted-foreground block">Deduction (Rs, optional)</label>
                          <Input
                            type="number"
                            min="0"
                            value={resumeAmount}
                            onChange={(e) => setResumeAmount(e.target.value)}
                            className="w-32"
                          />
                        </div>
                        <div className="space-y-1 flex-1 min-w-[200px]">
                          <label className="text-xs text-muted-foreground block">Reason</label>
                          <Input value={resumeNote} onChange={(e) => setResumeNote(e.target.value)} placeholder="Why this deduction (optional)" />
                        </div>
                        <Button size="sm" onClick={() => submitResume(r.id)} disabled={resumeBusy}>
                          {resumeBusy ? 'Saving…' : 'Confirm Resume'}
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => setResumingId(null)} disabled={resumeBusy}>
                          Cancel
                        </Button>
                      </div>
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
        {records && filtered.length === 0 && (
          <p className="text-center text-sm text-muted-foreground py-10">No attendance records for this range.</p>
        )}
      </div>
    </div>
  );
}
