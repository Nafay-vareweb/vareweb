'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Cell } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { STATUS_COLORS, PIPELINE_RAMP } from '@/lib/chartColors';

const STAGE_META: { key: string; label: string; color: string }[] = [
  { key: 'new', label: 'New', color: PIPELINE_RAMP[0] },
  { key: 'contacted', label: 'Contacted', color: PIPELINE_RAMP[1] },
  { key: 'qualified', label: 'Qualified', color: PIPELINE_RAMP[2] },
  { key: 'converted', label: 'Converted', color: PIPELINE_RAMP[3] },
  { key: 'lost', label: 'Lost', color: STATUS_COLORS.critical },
];

const chartConfig = { count: { label: 'Leads' } } satisfies ChartConfig;

export default function LeadsStatusChart({ leads }: { leads: { status: string }[] }) {
  const counts: Record<string, number> = {};
  for (const l of leads) counts[l.status] = (counts[l.status] ?? 0) + 1;

  const data = STAGE_META.map((s) => ({ stage: s.label, count: counts[s.key] ?? 0, fill: s.color }));
  const hasData = data.some((d) => d.count > 0);

  return (
    <div className="rounded-xl border bg-background p-5">
      <p className="text-sm font-semibold mb-1">Pipeline</p>
      <p className="text-xs text-muted-foreground mb-4">Leads by stage — darker purple means further along; lost is shown separately.</p>
      {!hasData ? (
        <p className="text-sm text-muted-foreground text-center py-10">No leads to chart yet.</p>
      ) : (
        <ChartContainer config={chartConfig} className="h-52 w-full">
          <BarChart data={data} layout="vertical" margin={{ left: 8 }}>
            <CartesianGrid horizontal={false} strokeDasharray="3 3" className="stroke-border/50" />
            <XAxis type="number" tickLine={false} axisLine={false} fontSize={11} allowDecimals={false} />
            <YAxis type="category" dataKey="stage" tickLine={false} axisLine={false} fontSize={11} width={70} />
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Bar dataKey="count" radius={4}>
              {data.map((entry) => (
                <Cell key={entry.stage} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      )}
    </div>
  );
}
