'use client';

import { useState, type ReactNode } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, XAxis, YAxis } from 'recharts';
import { BarChart3, Table2 } from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { Panel, SeriesDot, EmptyState, percent } from '@/components/console/primitives';
import { LEAD_TYPES, LEAD_TYPE_META, type LeadTypeId } from '@/lib/leads';
import { cn } from '@/lib/utils';

// Dashboard charts. Mark specs follow the dataviz method: bars ≤ 24px with
// a 4px rounded data end, a 2px surface gap between stacked segments, 2px
// lines, hairline solid grid, legend for every multi-series chart, and a
// table view on every chart (the light-mode palette has sub-3:1 slots, so
// the table is the required relief). Colors are CSS tokens defined for
// light and dark in globals.css (.console-root).

export interface SeriesPoint {
  key: string;
  label: string;
  total: number;
  previous: number;
  [type: string]: string | number;
}

const AXIS_PROPS = {
  tickLine: false,
  axisLine: false,
  fontSize: 11,
  tick: { fill: 'var(--chart-axis)' },
} as const;

function ViewToggle({ table, onChange }: { table: boolean; onChange: (table: boolean) => void }) {
  return (
    <div className="flex rounded-md border p-0.5" role="group" aria-label="Chart or table view">
      <button
        type="button"
        onClick={() => onChange(false)}
        aria-pressed={!table}
        className={cn('rounded px-1.5 py-1', !table ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground')}
        title="Chart view"
      >
        <BarChart3 className="size-3.5" />
        <span className="sr-only">Chart view</span>
      </button>
      <button
        type="button"
        onClick={() => onChange(true)}
        aria-pressed={table}
        className={cn('rounded px-1.5 py-1', table ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground')}
        title="Table view"
      >
        <Table2 className="size-3.5" />
        <span className="sr-only">Table view</span>
      </button>
    </div>
  );
}

function Legend({ items }: { items: Array<{ label: string; color: string; value?: ReactNode }> }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
      {items.map((i) => (
        <li key={i.label} className="flex items-center gap-1.5">
          <SeriesDot color={i.color} />
          <span>{i.label}</span>
          {i.value !== undefined && <span className="font-medium text-foreground tabular-nums">{i.value}</span>}
        </li>
      ))}
    </ul>
  );
}

function DataTable({ head, rows }: { head: string[]; rows: Array<Array<ReactNode>> }) {
  return (
    <div className="max-h-[260px] overflow-auto rounded-md border">
      <table className="w-full text-xs">
        <thead className="sticky top-0 bg-muted">
          <tr>
            {head.map((h, i) => (
              <th key={h} scope="col" className={cn('px-3 py-2 font-medium text-muted-foreground', i === 0 ? 'text-left' : 'text-right')}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y">
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} className={cn('px-3 py-1.5', j === 0 ? 'text-left' : 'text-right tabular-nums')}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Stacked segment: rounded 4px only on the topmost non-zero segment of each
// column; every segment is inset by 1px on top so neighbors are separated
// by a 2px surface gap rather than an outline.
function stackedShape(order: string[]) {
  return function StackedSegment(props: {
    x?: number;
    y?: number;
    width?: number;
    height?: number;
    fill?: string;
    dataKey?: string;
    payload?: Record<string, number>;
  }) {
    const { x = 0, y = 0, width = 0, height = 0, fill, dataKey, payload } = props;
    if (!height || height <= 0) return <g />;
    const idx = order.indexOf(String(dataKey));
    const isTop = order.slice(idx + 1).every((k) => !payload?.[k]);
    const gap = idx > 0 ? 1 : 0; // keep the baseline crisp
    const top = y + (isTop ? 0 : 1);
    const h = Math.max(0, height - (isTop ? 0 : 1) - gap);
    const r = isTop ? Math.min(4, width / 2, h) : 0;
    if (r === 0) return <rect x={x} y={top} width={width} height={h} fill={fill} />;
    const path = `M${x},${top + h} L${x},${top + r} Q${x},${top} ${x + r},${top} L${x + width - r},${top} Q${x + width},${top} ${x + width},${top + r} L${x + width},${top + h} Z`;
    return <path d={path} fill={fill} />;
  };
}

export function LeadAcquisitionChart({
  data,
  unitLabel,
  loading,
  types: visibleTypes,
  title = 'Lead acquisition',
  description,
}: {
  data: SeriesPoint[];
  unitLabel: string;
  loading?: boolean;
  /** Restrict the series to these form types (e.g. what an employee may see). */
  types?: readonly string[];
  title?: string;
  description?: string;
}) {
  const [table, setTable] = useState(false);
  // Fixed LEAD_TYPES order (and color per type) even when filtered, so a
  // type keeps its color everywhere.
  const types = visibleTypes ? LEAD_TYPES.filter((t) => visibleTypes.includes(t)) : [...LEAD_TYPES];
  const config = Object.fromEntries(
    types.map((t) => [t, { label: LEAD_TYPE_META[t].label, color: `var(${LEAD_TYPE_META[t].seriesVar})` }])
  ) satisfies ChartConfig;
  const totals = types.map((t) => data.reduce((sum, d) => sum + Number(d[t] ?? 0), 0));
  const hasData = totals.some((n) => n > 0);
  const Shape = stackedShape(types);

  return (
    <Panel
      title={title}
      description={description ?? `Form submissions per ${unitLabel}, by form`}
      actions={<ViewToggle table={table} onChange={setTable} />}
      className={cn('transition-opacity', loading && 'opacity-60')}
    >
      {!hasData ? (
        <EmptyState title="No submissions in this period" description="Try a longer date range." className="h-[260px]" />
      ) : table ? (
        <DataTable
          head={['Period', ...types.map((t) => LEAD_TYPE_META[t].label), 'Total']}
          rows={data.map((d) => [d.label, ...types.map((t) => Number(d[t] ?? 0)), d.total])}
        />
      ) : (
        <>
          <ChartContainer config={config} className="aspect-auto h-[260px] w-full">
            <BarChart data={data} margin={{ top: 8, right: 4, left: -18, bottom: 0 }} barCategoryGap="22%">
              <CartesianGrid vertical={false} stroke="var(--chart-grid)" />
              <XAxis dataKey="label" {...AXIS_PROPS} minTickGap={16} interval="preserveStartEnd" />
              <YAxis {...AXIS_PROPS} allowDecimals={false} width={44} />
              <ChartTooltip cursor={{ fill: 'var(--muted)', opacity: 0.6 }} content={<ChartTooltipContent indicator="line" />} />
              {types.map((t) => (
                <Bar key={t} dataKey={t} stackId="leads" fill={`var(--color-${t})`} maxBarSize={24} shape={<Shape />} isAnimationActive={false} />
              ))}
            </BarChart>
          </ChartContainer>
          {types.length > 1 ? (
            <Legend items={types.map((t, i) => ({ label: LEAD_TYPE_META[t as LeadTypeId].label, color: `var(${LEAD_TYPE_META[t as LeadTypeId].seriesVar})`, value: totals[i] }))} />
          ) : (
            <p className="mt-3 text-xs text-muted-foreground">
              <span className="font-medium text-foreground tabular-nums">{totals[0] ?? 0}</span> in total
            </p>
          )}
        </>
      )}
    </Panel>
  );
}

export function TrendChart({ data, loading }: { data: SeriesPoint[]; loading?: boolean }) {
  const [table, setTable] = useState(false);
  const config = {
    total: { label: 'This period', color: 'var(--pipeline-3)' },
    previous: { label: 'Previous period', color: 'var(--series-muted)' },
  } satisfies ChartConfig;
  const current = data.reduce((s, d) => s + d.total, 0);
  const previous = data.reduce((s, d) => s + d.previous, 0);
  const hasData = current > 0 || previous > 0;

  return (
    <Panel
      title="Submission trend"
      description="This period compared with the period just before it"
      actions={<ViewToggle table={table} onChange={setTable} />}
      className={cn('transition-opacity', loading && 'opacity-60')}
    >
      {!hasData ? (
        <EmptyState title="No submissions in either period" className="h-[240px]" />
      ) : table ? (
        <DataTable head={['Period', 'This period', 'Previous']} rows={data.map((d) => [d.label, d.total, d.previous])} />
      ) : (
        <>
          <ChartContainer config={config} className="aspect-auto h-[240px] w-full">
            <LineChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="var(--chart-grid)" />
              <XAxis dataKey="label" {...AXIS_PROPS} minTickGap={16} interval="preserveStartEnd" />
              <YAxis {...AXIS_PROPS} allowDecimals={false} width={44} />
              <ChartTooltip cursor={{ stroke: 'var(--chart-axis)', strokeWidth: 1 }} content={<ChartTooltipContent indicator="line" />} />
              <Line
                type="monotone"
                dataKey="previous"
                stroke="var(--color-previous)"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, strokeWidth: 2, stroke: 'var(--card)' }}
                strokeLinecap="round"
                isAnimationActive={false}
              />
              <Line
                type="monotone"
                dataKey="total"
                stroke="var(--color-total)"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, strokeWidth: 2, stroke: 'var(--card)' }}
                strokeLinecap="round"
                isAnimationActive={false}
              />
            </LineChart>
          </ChartContainer>
          <Legend
            items={[
              { label: 'This period', color: 'var(--pipeline-3)', value: current },
              { label: 'Previous period', color: 'var(--series-muted)', value: previous },
            ]}
          />
        </>
      )}
    </Panel>
  );
}

const STATUS_COLORS: Record<string, string> = {
  new: 'var(--pipeline-1)',
  contacted: 'var(--pipeline-2)',
  qualified: 'var(--pipeline-3)',
  converted: 'var(--pipeline-4)',
  lost: 'var(--status-critical)',
  fake: 'var(--status-neutral)',
};

export function StatusDonut({
  data,
  loading,
  title = 'Lead status',
  description = "Where this period's submissions are now — darker means further along",
  emptyTitle = 'No leads to break down yet',
}: {
  data: Array<{ status: string; label: string; count: number }>;
  loading?: boolean;
  title?: string;
  description?: string;
  emptyTitle?: string;
}) {
  const total = data.reduce((s, d) => s + d.count, 0);
  const segments = data.filter((d) => d.count > 0);
  const config = Object.fromEntries(data.map((d) => [d.status, { label: d.label, color: STATUS_COLORS[d.status] ?? 'var(--series-muted)' }])) satisfies ChartConfig;

  return (
    <Panel title={title} description={description} className={cn('transition-opacity', loading && 'opacity-60')}>
      {total === 0 ? (
        <EmptyState title={emptyTitle} className="h-[260px]" />
      ) : (
        <div className="flex flex-col items-center gap-4 sm:flex-row lg:flex-col xl:flex-row">
          <div className="relative size-[170px] shrink-0">
            <ChartContainer config={config} className="aspect-square size-[170px]">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent nameKey="status" hideLabel />} />
                <Pie
                  data={segments}
                  dataKey="count"
                  nameKey="status"
                  innerRadius={56}
                  outerRadius={80}
                  paddingAngle={segments.length > 1 ? 2 : 0}
                  stroke="var(--card)"
                  strokeWidth={2}
                  isAnimationActive={false}
                >
                  {segments.map((s) => (
                    <Cell key={s.status} fill={STATUS_COLORS[s.status] ?? 'var(--series-muted)'} />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-semibold">{total}</span>
              <span className="text-[11px] text-muted-foreground">leads</span>
            </div>
          </div>
          <ul className="w-full space-y-1.5 text-sm" aria-label="Lead status breakdown">
            {data.map((d) => (
              <li key={d.status} className="flex items-center gap-2">
                <SeriesDot color={STATUS_COLORS[d.status] ?? 'var(--series-muted)'} className="size-2.5 rounded-sm" />
                <span className="flex-1 text-muted-foreground">{d.label}</span>
                <span className="font-medium tabular-nums">{d.count}</span>
                <span className="w-10 text-right text-xs text-muted-foreground tabular-nums">{percent(d.count / total)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Panel>
  );
}

export interface HoursPoint {
  key: string;
  label: string;
  worked: number;
  breaks: number;
}

// One series (hours worked per shift day), so no legend: the title names
// it. Break time is in the tooltip and the table view.
export function HoursChart({ data, loading }: { data: HoursPoint[]; loading?: boolean }) {
  const [table, setTable] = useState(false);
  const config = { worked: { label: 'Worked', color: 'var(--pipeline-3)' } } satisfies ChartConfig;
  const totalWorked = Math.round(data.reduce((s, d) => s + d.worked, 0) * 10) / 10;
  const daysWorked = data.filter((d) => d.worked > 0).length;
  const breaksByKey = new Map(data.map((d) => [d.key, d.breaks]));

  return (
    <Panel
      title="My hours"
      description={`Hours worked per shift, last ${data.length} days (breaks excluded)`}
      actions={<ViewToggle table={table} onChange={setTable} />}
      className={cn('transition-opacity', loading && 'opacity-60')}
    >
      {daysWorked === 0 ? (
        <EmptyState title="No hours recorded in the last two weeks" className="h-[220px]" />
      ) : table ? (
        <DataTable head={['Shift date', 'Worked (h)', 'Breaks (h)']} rows={data.map((d) => [d.label, d.worked, d.breaks])} />
      ) : (
        <>
          <ChartContainer config={config} className="aspect-auto h-[220px] w-full">
            <BarChart data={data} margin={{ top: 8, right: 4, left: -18, bottom: 0 }} barCategoryGap="22%">
              <CartesianGrid vertical={false} stroke="var(--chart-grid)" />
              <XAxis dataKey="label" {...AXIS_PROPS} minTickGap={16} interval="preserveStartEnd" />
              <YAxis {...AXIS_PROPS} allowDecimals={false} width={44} unit="h" />
              <ChartTooltip
                cursor={{ fill: 'var(--muted)', opacity: 0.6 }}
                content={
                  <ChartTooltipContent
                    indicator="line"
                    formatter={(value, _name, item) => {
                      const breaks = breaksByKey.get(String((item.payload as HoursPoint).key)) ?? 0;
                      return (
                        <div className="flex w-full flex-col gap-0.5">
                          <span className="flex items-center justify-between gap-4">
                            <span className="text-muted-foreground">Worked</span>
                            <span className="font-mono font-medium tabular-nums text-foreground">{Number(value).toLocaleString('en-US')}h</span>
                          </span>
                          <span className="flex items-center justify-between gap-4">
                            <span className="text-muted-foreground">Breaks</span>
                            <span className="font-mono tabular-nums text-foreground">{breaks.toLocaleString('en-US')}h</span>
                          </span>
                        </div>
                      );
                    }}
                  />
                }
              />
              <Bar dataKey="worked" fill="var(--color-worked)" maxBarSize={24} radius={[4, 4, 0, 0]} isAnimationActive={false} />
            </BarChart>
          </ChartContainer>
          <p className="mt-3 text-xs text-muted-foreground">
            <span className="font-medium text-foreground tabular-nums">{totalWorked.toLocaleString('en-US')}h</span> over {daysWorked} shift{daysWorked === 1 ? '' : 's'}
          </p>
        </>
      )}
    </Panel>
  );
}
