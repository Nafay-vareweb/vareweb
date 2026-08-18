'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SalarySheetRow {
  id: string;
  periodStart: string;
  periodEnd: string;
  salaryType: 'HOURLY' | 'FIXED';
  totalHours: string;
  grossAmount: string;
  deductionAmount: string;
  netAmount: string;
  status: 'DRAFT' | 'FINALIZED';
  employee: { id: string; employeeCode: string; name: string };
}

interface EmployeeOption {
  id: string;
  employeeCode: string;
  name: string;
  salaryType: 'HOURLY' | 'FIXED';
  hourlyRate: string | null;
  fixedSalary: string | null;
}

function monthBounds(now: Date) {
  const from = new Date(now.getFullYear(), now.getMonth(), 1);
  const to = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return { from: fmt(from), to: fmt(to) };
}

export default function AdminSalaryPage() {
  const defaultRange = monthBounds(new Date());
  const [periodStart, setPeriodStart] = useState(defaultRange.from);
  const [periodEnd, setPeriodEnd] = useState(defaultRange.to);
  const [employeeId, setEmployeeId] = useState('');
  const [employees, setEmployees] = useState<EmployeeOption[]>([]);
  const [sheets, setSheets] = useState<SalarySheetRow[] | null>(null);
  const [generating, setGenerating] = useState(false);
  const [genMessage, setGenMessage] = useState<string | null>(null);

  const load = useCallback(() => {
    const qs = new URLSearchParams({ periodStart, periodEnd });
    fetch(`/api/admin/hr/salary?${qs.toString()}`)
      .then((r) => r.json())
      .then((data) => setSheets(data.ok ? data.sheets : []));
  }, [periodStart, periodEnd]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    fetch('/api/admin/hr/employees')
      .then((r) => r.json())
      .then((d) => {
        if (d.ok) setEmployees(d.employees);
      });
  }, []);

  const handleGenerate = async () => {
    setGenerating(true);
    setGenMessage(null);
    const res = await fetch('/api/admin/hr/salary', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ periodStart, periodEnd, employeeId: employeeId || undefined }),
    });
    const data = await res.json();
    setGenerating(false);
    if (!data.ok) {
      setGenMessage(data.error || 'Could not generate payroll.');
      return;
    }
    setGenMessage(
      employeeId
        ? data.created > 0
          ? 'Generated.'
          : 'Skipped — a sheet already exists for this employee and period, or no hourly rate is set.'
        : `Generated ${data.created} sheet${data.created === 1 ? '' : 's'} (${data.skipped} skipped — already generated or no hourly rate set).`
    );
    load();
  };

  const totalNet = sheets?.reduce((sum, s) => sum + Number(s.netAmount), 0) ?? 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Payroll</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {sheets?.length ?? '—'} sheets for this period · Rs {totalNet.toFixed(2)} total net
        </p>
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground block">Period Start</label>
          <input
            type="date"
            value={periodStart}
            onChange={(e) => setPeriodStart(e.target.value)}
            className="h-9 rounded-md border border-input bg-background px-3 text-sm"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground block">Period End</label>
          <input
            type="date"
            value={periodEnd}
            onChange={(e) => setPeriodEnd(e.target.value)}
            className="h-9 rounded-md border border-input bg-background px-3 text-sm"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground block">Employee</label>
          <select
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
            className="h-9 rounded-md border border-input bg-background px-3 text-sm min-w-[180px]"
          >
            <option value="">All employees with a rate set</option>
            {employees.map((e) => {
              const hasRate = e.salaryType === 'FIXED' ? Boolean(e.fixedSalary) : Boolean(e.hourlyRate);
              return (
                <option key={e.id} value={e.id} disabled={!hasRate}>
                  {e.employeeCode} · {e.name}
                  {!hasRate ? ' (no rate set)' : e.salaryType === 'FIXED' ? ' (fixed)' : ''}
                </option>
              );
            })}
          </select>
        </div>
        <Button onClick={handleGenerate} disabled={generating}>
          {generating ? 'Generating…' : employeeId ? 'Generate for Employee' : 'Generate Payroll'}
        </Button>
      </div>
      {genMessage && <p className="text-sm text-muted-foreground">{genMessage}</p>}

      <div className="rounded-xl border bg-background overflow-hidden overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="text-left px-4 py-3 font-semibold">Employee</th>
              <th className="text-left px-4 py-3 font-semibold">Hours</th>
              <th className="text-left px-4 py-3 font-semibold">Gross</th>
              <th className="text-left px-4 py-3 font-semibold">Deductions</th>
              <th className="text-left px-4 py-3 font-semibold">Net</th>
              <th className="text-left px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y">
            {sheets?.map((s) => (
              <tr key={s.id} className="hover:bg-muted/30">
                <td className="px-4 py-3 font-medium">
                  {s.employee.name} <span className="text-xs text-muted-foreground">({s.employee.employeeCode})</span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {s.salaryType === 'FIXED' ? (
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-vare-purple/10 text-vare-purple">Fixed</span>
                  ) : (
                    `${s.totalHours}h`
                  )}
                </td>
                <td className="px-4 py-3 text-muted-foreground">Rs {s.grossAmount}</td>
                <td className="px-4 py-3 text-muted-foreground">Rs {s.deductionAmount}</td>
                <td className="px-4 py-3 font-semibold">Rs {s.netAmount}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                      s.status === 'FINALIZED' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {s.status === 'FINALIZED' ? 'Finalized' : 'Draft'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <Link href={`/admin/hr/salary/${s.id}`} className="p-1.5 rounded hover:bg-muted text-muted-foreground inline-flex" aria-label="View">
                    <Eye className="w-3.5 h-3.5" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {sheets?.length === 0 && (
          <p className="text-center text-sm text-muted-foreground py-10">
            No payroll sheets for this period yet. Set hourly rates on employees, then generate.
          </p>
        )}
      </div>
    </div>
  );
}
