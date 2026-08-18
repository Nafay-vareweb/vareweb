'use client';

import { useEffect, useState, useCallback } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface DeductionLine {
  date: string;
  reason: string;
  amount: number;
}

interface SalarySheet {
  id: string;
  periodStart: string;
  periodEnd: string;
  salaryType: 'HOURLY' | 'FIXED';
  hourlyRate: string | null;
  fixedSalary: string | null;
  totalHours: string;
  grossAmount: string;
  deductionAmount: string;
  deductionBreakdown: DeductionLine[];
  netAmount: string;
  status: 'DRAFT' | 'FINALIZED';
  employee: { id: string; employeeCode: string; name: string };
}

export default function SalarySheetDetailPage() {
  const params = useParams<{ id: string }>();
  const [sheet, setSheet] = useState<SalarySheet | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [netAmountInput, setNetAmountInput] = useState('');
  const [deductionReason, setDeductionReason] = useState('');
  const [deductionAmount, setDeductionAmount] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    fetch(`/api/admin/hr/salary/${params.id}`)
      .then((r) => r.json())
      .then((data) => {
        if (!data.ok) {
          setNotFound(true);
          return;
        }
        setSheet(data.sheet);
        setNetAmountInput(data.sheet.netAmount);
      })
      .catch(() => setNotFound(true));
  }, [params.id]);

  useEffect(() => {
    load();
  }, [load]);

  const patch = async (body: Record<string, unknown>) => {
    setBusy(true);
    setError(null);
    const res = await fetch(`/api/admin/hr/salary/${params.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    setBusy(false);
    if (!data.ok) {
      setError(data.error || 'Could not save changes.');
      return;
    }
    setSheet(data.sheet);
    setNetAmountInput(data.sheet.netAmount);
  };

  const handleSaveNetAmount = () => patch({ netAmount: Number(netAmountInput) });

  const handleAddDeduction = () => {
    if (!deductionReason.trim() || !deductionAmount) return;
    patch({ addDeduction: { reason: deductionReason.trim(), amount: Number(deductionAmount) } }).then(() => {
      setDeductionReason('');
      setDeductionAmount('');
    });
  };

  const handleFinalize = () => {
    if (!window.confirm('Finalize this payslip? It can no longer be edited after this.')) return;
    patch({ status: 'FINALIZED' });
  };

  if (notFound) return <p className="text-sm text-muted-foreground">Salary sheet not found.</p>;
  if (!sheet) return <p className="text-sm text-muted-foreground">Loading…</p>;

  const isDraft = sheet.status === 'DRAFT';

  return (
    <div className="max-w-2xl space-y-6">
      <Link href="/admin/hr/salary" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Payroll
      </Link>

      <div className="rounded-xl border bg-background p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">{sheet.employee.name}</h1>
            <p className="text-sm text-muted-foreground">
              {sheet.employee.employeeCode} · {new Date(sheet.periodStart).toLocaleDateString()} – {new Date(sheet.periodEnd).toLocaleDateString()}
            </p>
          </div>
          <span
            className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
              sheet.status === 'FINALIZED' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
            }`}
          >
            {sheet.status === 'FINALIZED' ? 'Finalized' : 'Draft'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 border-t">
          {sheet.salaryType === 'FIXED' ? (
            <div>
              <p className="text-xs text-muted-foreground">Fixed Salary</p>
              <p className="text-sm font-semibold">Rs {sheet.fixedSalary}</p>
            </div>
          ) : (
            <div>
              <p className="text-xs text-muted-foreground">Hourly Rate</p>
              <p className="text-sm font-semibold">Rs {sheet.hourlyRate}</p>
            </div>
          )}
          <div>
            <p className="text-xs text-muted-foreground">Hours Worked</p>
            <p className="text-sm font-semibold">{sheet.totalHours}h{sheet.salaryType === 'FIXED' ? ' (informational)' : ''}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Gross Amount</p>
            <p className="text-sm font-semibold">Rs {sheet.grossAmount}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Total Deductions</p>
            <p className="text-sm font-semibold text-red-600">-Rs {sheet.deductionAmount}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Net Amount</p>
            <p className="text-sm font-bold">Rs {sheet.netAmount}</p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border bg-background p-5 space-y-3">
        <h2 className="text-sm font-semibold">Deduction Breakdown</h2>
        {sheet.deductionBreakdown.length === 0 ? (
          <p className="text-sm text-muted-foreground">No deductions.</p>
        ) : (
          <div className="divide-y">
            {sheet.deductionBreakdown.map((d, i) => (
              <div key={i} className="py-2 flex items-center justify-between text-sm">
                <div>
                  <p>{d.reason}</p>
                  <p className="text-xs text-muted-foreground">{d.date}</p>
                </div>
                <p className="font-medium text-red-600">-Rs {d.amount}</p>
              </div>
            ))}
          </div>
        )}

        {isDraft && (
          <div className="flex flex-wrap items-end gap-3 pt-3 border-t">
            <div className="space-y-1 flex-1 min-w-[160px]">
              <label className="text-xs text-muted-foreground block">Reason</label>
              <Input value={deductionReason} onChange={(e) => setDeductionReason(e.target.value)} placeholder="Add a manual deduction" />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground block">Amount (Rs)</label>
              <Input type="number" min="0" value={deductionAmount} onChange={(e) => setDeductionAmount(e.target.value)} className="w-28" />
            </div>
            <Button size="sm" variant="outline" onClick={handleAddDeduction} disabled={busy}>
              Add Line
            </Button>
          </div>
        )}
      </div>

      {isDraft && (
        <div className="rounded-xl border bg-background p-5 space-y-4">
          <h2 className="text-sm font-semibold">Adjust Net Amount</h2>
          <div className="flex items-end gap-3">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground block">Net Amount (Rs)</label>
              <Input type="number" min="0" value={netAmountInput} onChange={(e) => setNetAmountInput(e.target.value)} className="w-40" />
            </div>
            <Button size="sm" variant="outline" onClick={handleSaveNetAmount} disabled={busy}>
              Save
            </Button>
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button onClick={handleFinalize} disabled={busy} className="w-full">
            Finalize Payslip
          </Button>
        </div>
      )}
    </div>
  );
}
