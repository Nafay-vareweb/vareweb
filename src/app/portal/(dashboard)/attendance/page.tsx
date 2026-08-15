'use client';

import { useEffect, useState } from 'react';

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

export default function PortalAttendancePage() {
  const [records, setRecords] = useState<AttendanceRecord[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('/api/portal/attendance')
      .then((r) => r.json())
      .then((data) => {
        if (data.ok) setRecords(data.records);
        else setError(true);
      })
      .catch(() => setError(true));
  }, []);

  const loading = !records && !error;

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold">Attendance</h1>
        <p className="text-sm text-muted-foreground mt-1">Your last 90 shifts.</p>
      </div>

      {error ? (
        <p className="text-sm text-destructive">Couldn&apos;t load your attendance history.</p>
      ) : loading ? (
        <p className="text-sm text-muted-foreground">Loading…</p>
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
