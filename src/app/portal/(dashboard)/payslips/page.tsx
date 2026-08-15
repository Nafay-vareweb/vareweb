'use client';

import { useEffect, useState } from 'react';

interface DeductionLine {
  date: string;
  reason: string;
  amount: number;
}

interface SalarySheet {
  id: string;
  periodStart: string;
  periodEnd: string;
  hourlyRate: string;
  totalHours: string;
  grossAmount: string;
  deductionAmount: string;
  deductionBreakdown: DeductionLine[];
  netAmount: string;
}

export default function PortalPayslipsPage() {
  const [sheets, setSheets] = useState<SalarySheet[] | null>(null);
  const [error, setError] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/portal/payslips')
      .then((r) => r.json())
      .then((data) => {
        if (data.ok) setSheets(data.sheets);
        else setError(true);
      })
      .catch(() => setError(true));
  }, []);

  const loading = !sheets && !error;

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold">Payslips</h1>
        <p className="text-sm text-muted-foreground mt-1">Your finalized pay periods.</p>
      </div>

      {error ? (
        <p className="text-sm text-destructive">Couldn&apos;t load your payslips.</p>
      ) : loading ? (
        <p className="text-sm text-muted-foreground">Loading…</p>
      ) : sheets && sheets.length > 0 ? (
        <div className="space-y-2">
          {sheets.map((s) => (
            <div key={s.id} className="rounded-xl border bg-background p-4">
              <button
                onClick={() => setExpandedId(expandedId === s.id ? null : s.id)}
                className="w-full flex items-center justify-between gap-4 text-left"
              >
                <div>
                  <p className="font-medium text-sm">
                    {new Date(s.periodStart).toLocaleDateString()} – {new Date(s.periodEnd).toLocaleDateString()}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{s.totalHours}h worked</p>
                </div>
                <p className="text-lg font-bold">Rs {s.netAmount}</p>
              </button>

              {expandedId === s.id && (
                <div className="mt-4 pt-4 border-t space-y-3 text-sm">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs text-muted-foreground">Hourly Rate</p>
                      <p className="font-medium">Rs {s.hourlyRate}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Gross Amount</p>
                      <p className="font-medium">Rs {s.grossAmount}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Deductions</p>
                    {s.deductionBreakdown.length === 0 ? (
                      <p className="text-xs text-muted-foreground">None</p>
                    ) : (
                      <div className="divide-y">
                        {s.deductionBreakdown.map((d, i) => (
                          <div key={i} className="py-1.5 flex items-center justify-between">
                            <div>
                              <p>{d.reason}</p>
                              <p className="text-xs text-muted-foreground">{d.date}</p>
                            </div>
                            <p className="text-red-600 font-medium">-Rs {d.amount}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground text-center py-10">No payslips yet.</p>
      )}
    </div>
  );
}
