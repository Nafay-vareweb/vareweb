'use client';

import { useEffect, useState, useCallback } from 'react';

interface EmployeeOption {
  id: string;
  employeeCode: string;
  name: string;
}

interface DailyReportRow {
  id: string;
  reportDate: string;
  tasksCompleted: string;
  clientNotes: string | null;
  employee: { id: string; employeeCode: string; name: string };
}

function monthBounds(now: Date) {
  const from = new Date(now.getFullYear(), now.getMonth(), 1);
  const to = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return { from: fmt(from), to: fmt(to) };
}

export default function AdminDailyReportsPage() {
  const defaultRange = monthBounds(new Date());
  const [employees, setEmployees] = useState<EmployeeOption[]>([]);
  const [employeeId, setEmployeeId] = useState('');
  const [from, setFrom] = useState(defaultRange.from);
  const [to, setTo] = useState(defaultRange.to);
  const [reports, setReports] = useState<DailyReportRow[] | null>(null);

  const load = useCallback(() => {
    const qs = new URLSearchParams({ from, to });
    if (employeeId) qs.set('employeeId', employeeId);
    fetch(`/api/admin/hr/daily-reports?${qs.toString()}`)
      .then((r) => r.json())
      .then((data) => setReports(data.ok ? data.reports : []));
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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Daily Reports</h1>
        <p className="text-sm text-muted-foreground mt-1">{reports?.length ?? '—'} reports — what each employee worked on, per shift.</p>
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
      </div>

      <div className="space-y-3">
        {!reports ? (
          <p className="text-center text-sm text-muted-foreground py-10">Loading…</p>
        ) : reports.length === 0 ? (
          <p className="text-center text-sm text-muted-foreground py-10">No reports for this range.</p>
        ) : (
          reports.map((r) => (
            <div key={r.id} className="rounded-xl border bg-background p-5">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <p className="font-medium text-sm">
                  {r.employee.name} <span className="text-xs text-muted-foreground">({r.employee.employeeCode})</span>
                </p>
                <p className="text-xs text-muted-foreground">{new Date(r.reportDate).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</p>
              </div>
              <div className="mt-3">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Tasks Completed</p>
                <p className="text-sm mt-1 whitespace-pre-wrap">{r.tasksCompleted}</p>
              </div>
              {r.clientNotes && (
                <div className="mt-3 pt-3 border-t">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Client Notes</p>
                  <p className="text-sm mt-1 whitespace-pre-wrap">{r.clientNotes}</p>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
