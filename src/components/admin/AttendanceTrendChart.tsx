'use client';

import { useEffect, useState } from 'react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { STATUS_COLORS } from '@/lib/chartColors';

interface AttendanceRow {
  shiftDate: string;
  status: 'PRESENT' | 'LATE';
}

const DAYS = 14;

const chartConfig = {
  present: { label: 'Present', color: STATUS_COLORS.good },
  late: { label: 'Late', color: STATUS_COLORS.warning },
} satisfies ChartConfig;

function lastNDays(n: number) {
  const days: Date[] = [];
  const today = new Date();
  for (let i = n - 1; i >= 0; i--) {
    days.push(new Date(today.getFullYear(), today.getMonth(), today.getDate() - i));
  }
  return days;
}

function dateKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export default function AttendanceTrendChart() {
  const [data, setData] = useState<{ day: string; present: number; late: number }[] | null>(null);

  useEffect(() => {
    const days = lastNDays(DAYS);
    const from = dateKey(days[0]);
    const to = dateKey(days[days.length - 1]);
    fetch(`/api/admin/hr/attendance?from=${from}&to=${to}`)
      .then((r) => r.json())
      .then((res) => {
        if (!res.ok) return;
        const records: AttendanceRow[] = res.records;
        const byDay = new Map<string, { present: number; late: number }>();
        for (const r of records) {
          const key = dateKey(new Date(r.shiftDate));
          const entry = byDay.get(key) ?? { present: 0, late: 0 };
          if (r.status === 'LATE') entry.late++;
          else entry.present++;
          byDay.set(key, entry);
        }
        setData(
          days.map((d) => {
            const key = dateKey(d);
            const entry = byDay.get(key) ?? { present: 0, late: 0 };
            return { day: d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }), ...entry };
          })
        );
      });
  }, []);

  return (
    <div className="rounded-xl border bg-card p-5 shadow-[0_1px_2px_rgba(16,16,20,0.04)]">
      <p className="text-sm font-semibold mb-1">Attendance — last {DAYS} days</p>
      <p className="text-xs text-muted-foreground mb-4">Present vs. late check-ins per shift date.</p>
      {!data ? (
        <div className="h-52 flex items-center justify-center text-sm text-muted-foreground">Loading…</div>
      ) : (
        <ChartContainer config={chartConfig} className="h-52 w-full">
          <BarChart data={data} barCategoryGap={4}>
            <CartesianGrid vertical={false} stroke="var(--chart-grid, #ececef)" />
            <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={11} interval="preserveStartEnd" />
            <YAxis tickLine={false} axisLine={false} fontSize={11} allowDecimals={false} width={24} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="present" stackId="a" fill="var(--color-present)" maxBarSize={24} />
            <Bar dataKey="late" stackId="a" fill="var(--color-late)" radius={[4, 4, 0, 0]} maxBarSize={24} />
          </BarChart>
        </ChartContainer>
      )}
      <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: STATUS_COLORS.good }} /> Present
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: STATUS_COLORS.warning }} /> Late
        </div>
      </div>
    </div>
  );
}
