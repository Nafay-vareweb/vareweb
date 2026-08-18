'use client';

import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, List, CalendarDays } from 'lucide-react';

interface AttendanceBreak {
  id: string;
  breakStartAt: string;
  breakEndAt: string | null;
}

interface AttendanceRecord {
  id: string;
  shiftDate: string;
  checkInAt: string;
  checkOutAt: string | null;
  status: 'PRESENT' | 'LATE';
  isEarlyLeave: boolean;
  breaks: AttendanceBreak[];
}

interface LeaveRequest {
  id: string;
  type: string;
  status: string;
  startDate: string;
  endDate: string;
}

function totalBreakMs(breaks: AttendanceBreak[]) {
  return breaks.reduce((sum, b) => {
    if (!b.breakEndAt) return sum;
    return sum + (new Date(b.breakEndAt).getTime() - new Date(b.breakStartAt).getTime());
  }, 0);
}

function netHoursWorked(checkInAt: string, checkOutAt: string | null, breaks: AttendanceBreak[]) {
  if (!checkOutAt) return null;
  const ms = new Date(checkOutAt).getTime() - new Date(checkInAt).getTime() - totalBreakMs(breaks);
  return (ms / 3_600_000).toFixed(1);
}

function dateKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

type DayInfo = { kind: 'PRESENT' | 'LATE' | 'EARLY_LEAVE' | 'LEAVE'; label: string };

function CalendarView({ records, leaves }: { records: AttendanceRecord[]; leaves: LeaveRequest[] }) {
  const [cursor, setCursor] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });

  const dayMap = useMemo(() => {
    const map = new Map<string, DayInfo>();
    for (const r of records) {
      const key = dateKey(new Date(r.shiftDate));
      map.set(key, r.isEarlyLeave ? { kind: 'EARLY_LEAVE', label: 'Early Leave' } : { kind: r.status, label: r.status === 'LATE' ? 'Late' : 'Present' });
    }
    for (const l of leaves) {
      if (l.status !== 'APPROVED') continue;
      const start = new Date(l.startDate);
      const end = new Date(l.endDate);
      for (let d = new Date(start); d.getTime() <= end.getTime(); d.setDate(d.getDate() + 1)) {
        const key = dateKey(d);
        if (!map.has(key)) map.set(key, { kind: 'LEAVE', label: l.type.replace(/_/g, ' ') });
      }
    }
    return map;
  }, [records, leaves]);

  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startOffset = firstDay.getDay();
  const cells: (number | null)[] = [...Array(startOffset).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

  const STYLES: Record<DayInfo['kind'], string> = {
    PRESENT: 'bg-emerald-100 text-emerald-800',
    LATE: 'bg-amber-100 text-amber-800',
    EARLY_LEAVE: 'bg-orange-100 text-orange-800',
    LEAVE: 'bg-blue-100 text-blue-800',
  };

  return (
    <div className="rounded-xl border bg-background p-4">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setCursor(new Date(year, month - 1, 1))}
          className="p-1.5 rounded-md hover:bg-muted text-muted-foreground"
          aria-label="Previous month"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <p className="text-sm font-semibold">{cursor.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</p>
        <button
          onClick={() => setCursor(new Date(year, month + 1, 1))}
          className="p-1.5 rounded-md hover:bg-muted text-muted-foreground"
          aria-label="Next month"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-muted-foreground mb-1">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
          <div key={i}>{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (day === null) return <div key={i} />;
          const key = dateKey(new Date(year, month, day));
          const info = dayMap.get(key);
          return (
            <div
              key={i}
              title={info?.label}
              className={`aspect-square rounded-md flex items-center justify-center text-xs font-medium ${
                info ? STYLES[info.kind] : 'bg-muted/40 text-muted-foreground'
              }`}
            >
              {day}
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-3 mt-4 text-[11px] text-muted-foreground">
        {(['PRESENT', 'LATE', 'EARLY_LEAVE', 'LEAVE'] as const).map((kind) => (
          <div key={kind} className="flex items-center gap-1.5">
            <span className={`w-2.5 h-2.5 rounded-sm ${STYLES[kind]}`} />
            {kind === 'EARLY_LEAVE' ? 'Early Leave' : kind.charAt(0) + kind.slice(1).toLowerCase()}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PortalAttendancePage() {
  const [records, setRecords] = useState<AttendanceRecord[] | null>(null);
  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
  const [error, setError] = useState(false);
  const [view, setView] = useState<'list' | 'calendar'>('list');

  useEffect(() => {
    fetch('/api/portal/attendance')
      .then((r) => r.json())
      .then((data) => {
        if (data.ok) setRecords(data.records);
        else setError(true);
      })
      .catch(() => setError(true));

    fetch('/api/portal/leave-requests')
      .then((r) => r.json())
      .then((data) => {
        if (data.ok) setLeaves(data.requests);
      });
  }, []);

  const loading = !records && !error;

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Attendance</h1>
          <p className="text-sm text-muted-foreground mt-1">Your last 90 shifts.</p>
        </div>
        <div className="flex items-center gap-1 rounded-lg border p-1 flex-shrink-0">
          <button
            onClick={() => setView('list')}
            aria-label="List view"
            className={`p-1.5 rounded-md ${view === 'list' ? 'bg-vare-purple text-white' : 'text-muted-foreground hover:bg-muted'}`}
          >
            <List className="w-4 h-4" />
          </button>
          <button
            onClick={() => setView('calendar')}
            aria-label="Calendar view"
            className={`p-1.5 rounded-md ${view === 'calendar' ? 'bg-vare-purple text-white' : 'text-muted-foreground hover:bg-muted'}`}
          >
            <CalendarDays className="w-4 h-4" />
          </button>
        </div>
      </div>

      {error ? (
        <p className="text-sm text-destructive">Couldn&apos;t load your attendance history.</p>
      ) : loading ? (
        <p className="text-sm text-muted-foreground">Loading…</p>
      ) : view === 'calendar' ? (
        <CalendarView records={records!} leaves={leaves} />
      ) : records && records.length > 0 ? (
        <div className="space-y-2">
          {records.map((r) => {
            const hours = netHoursWorked(r.checkInAt, r.checkOutAt, r.breaks);
            const breakMinutes = Math.round(totalBreakMs(r.breaks) / 60_000);
            return (
              <div key={r.id} className="rounded-xl border bg-background p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-medium text-sm">
                    {new Date(r.shiftDate).toLocaleDateString(undefined, {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {new Date(r.checkInAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    {' – '}
                    {r.checkOutAt
                      ? new Date(r.checkOutAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                      : 'still checked in'}
                    {hours && ` · ${hours}h`}
                    {breakMinutes > 0 && ` · ${breakMinutes}m break`}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  {r.isEarlyLeave && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide bg-orange-100 text-orange-700">
                      Early Leave
                    </span>
                  )}
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${
                      r.status === 'LATE' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                    }`}
                  >
                    {r.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground text-center py-10">No shifts recorded yet.</p>
      )}
    </div>
  );
}
