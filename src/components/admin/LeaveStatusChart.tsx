'use client';

import { useEffect, useState } from 'react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Cell } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { STATUS_COLORS } from '@/lib/chartColors';

interface LeaveRow {
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED';
}

const STATUS_META: Record<LeaveRow['status'], { label: string; color: string }> = {
  PENDING: { label: 'Pending', color: STATUS_COLORS.warning },
  APPROVED: { label: 'Approved', color: STATUS_COLORS.good },
  REJECTED: { label: 'Rejected', color: STATUS_COLORS.critical },
  CANCELLED: { label: 'Cancelled', color: STATUS_COLORS.neutral },
};

const chartConfig = {
  count: { label: 'Requests' },
} satisfies ChartConfig;

export default function LeaveStatusChart() {
  const [data, setData] = useState<{ status: string; count: number; fill: string }[] | null>(null);

  useEffect(() => {
    fetch('/api/admin/hr/leave-requests')
      .then((r) => r.json())
      .then((res) => {
        if (!res.ok) return;
        const requests: LeaveRow[] = res.requests;
        const counts: Record<string, number> = { PENDING: 0, APPROVED: 0, REJECTED: 0, CANCELLED: 0 };
        for (const r of requests) counts[r.status] = (counts[r.status] ?? 0) + 1;
        setData(
          (Object.keys(STATUS_META) as LeaveRow['status'][]).map((s) => ({
            status: STATUS_META[s].label,
            count: counts[s],
            fill: STATUS_META[s].color,
          }))
        );
      });
  }, []);

  return (
    <div className="rounded-xl border bg-card p-5 shadow-[0_1px_2px_rgba(16,16,20,0.04)]">
      <p className="text-sm font-semibold mb-1">Leave Requests by Status</p>
      <p className="text-xs text-muted-foreground mb-4">All-time totals.</p>
      {!data ? (
        <div className="h-52 flex items-center justify-center text-sm text-muted-foreground">Loading…</div>
      ) : (
        <ChartContainer config={chartConfig} className="h-52 w-full">
          <BarChart data={data} layout="vertical" margin={{ left: 8 }}>
            <CartesianGrid horizontal={false} stroke="var(--chart-grid, #ececef)" />
            <XAxis type="number" tickLine={false} axisLine={false} fontSize={11} allowDecimals={false} />
            <YAxis type="category" dataKey="status" tickLine={false} axisLine={false} fontSize={11} width={70} />
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Bar dataKey="count" radius={[0, 4, 4, 0]} maxBarSize={24}>
              {data.map((entry) => (
                <Cell key={entry.status} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      )}
    </div>
  );
}
