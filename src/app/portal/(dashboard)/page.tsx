'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { Clock, LogIn, LogOut, CheckCircle2, AlertCircle, CalendarClock, Coffee, Play, Users, Megaphone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatShiftWindow } from '@/lib/attendance';

interface OnlineEmployee {
  employeeId: string;
  name: string;
  profileImage: string | null;
  department: string | null;
  designation: string | null;
  checkInAt: string;
}

interface Announcement {
  id: string;
  title: string;
  body: string;
  createdAt: string;
}

function TeamOnlineCard() {
  const [online, setOnline] = useState<OnlineEmployee[] | null>(null);

  useEffect(() => {
    fetch('/api/portal/team/online')
      .then((r) => r.json())
      .then((data) => setOnline(data.ok ? data.online : []));
  }, []);

  return (
    <div className="rounded-xl border bg-background">
      <div className="px-5 py-4 border-b flex items-center gap-2">
        <Users className="w-4 h-4 text-vare-purple" />
        <h2 className="font-semibold text-sm">Team Online Now</h2>
      </div>
      <div className="divide-y">
        {!online ? (
          <p className="px-5 py-6 text-sm text-muted-foreground text-center">Loading…</p>
        ) : online.length === 0 ? (
          <p className="px-5 py-6 text-sm text-muted-foreground text-center">No one else is checked in right now.</p>
        ) : (
          online.map((e) => (
            <div key={e.employeeId} className="px-5 py-3 flex items-center gap-3 text-sm">
              {e.profileImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={e.profileImage} alt="" className="w-8 h-8 rounded-full object-cover border flex-shrink-0" />
              ) : (
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground flex-shrink-0">
                  {e.name.charAt(0)}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="font-medium truncate">{e.name}</p>
                <p className="text-xs text-muted-foreground truncate">{e.designation || e.department || ''}</p>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0 text-xs text-muted-foreground">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                since {new Date(e.checkInAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function AnnouncementsCard() {
  const [announcements, setAnnouncements] = useState<Announcement[] | null>(null);

  useEffect(() => {
    fetch('/api/portal/announcements')
      .then((r) => r.json())
      .then((data) => setAnnouncements(data.ok ? data.announcements.slice(0, 4) : []));
  }, []);

  return (
    <div className="rounded-xl border bg-background">
      <div className="px-5 py-4 border-b flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Megaphone className="w-4 h-4 text-vare-purple" />
          <h2 className="font-semibold text-sm">Announcements</h2>
        </div>
        <Link href="/portal/announcements" className="text-xs text-vare-purple font-medium hover:underline">
          View all
        </Link>
      </div>
      <div className="divide-y">
        {!announcements ? (
          <p className="px-5 py-6 text-sm text-muted-foreground text-center">Loading…</p>
        ) : announcements.length === 0 ? (
          <p className="px-5 py-6 text-sm text-muted-foreground text-center">No announcements yet.</p>
        ) : (
          announcements.map((a) => (
            <div key={a.id} className="px-5 py-3 text-sm">
              <p className="font-medium">{a.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{a.body}</p>
              <p className="text-[10px] text-muted-foreground mt-1">{new Date(a.createdAt).toLocaleDateString()}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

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
  createdAt: string;
}

function isSameMonth(iso: string, now: Date) {
  const d = new Date(iso);
  return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
}

export default function PortalDashboardPage() {
  const [records, setRecords] = useState<AttendanceRecord[] | null>(null);
  const [leaves, setLeaves] = useState<LeaveRequest[] | null>(null);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [shiftStartHour, setShiftStartHour] = useState<number | undefined>(undefined);

  const load = useCallback(async () => {
    setError(false);
    try {
      const [attRes, leaveRes] = await Promise.all([
        fetch('/api/portal/attendance').then((r) => r.json()),
        fetch('/api/portal/leave-requests').then((r) => r.json()),
      ]);
      if (!attRes.ok || !leaveRes.ok) throw new Error();
      setRecords(attRes.records);
      setLeaves(leaveRes.requests);
    } catch {
      setError(true);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    fetch('/api/portal/auth/me')
      .then((r) => r.json())
      .then((data) => {
        if (data.ok && data.employee.shiftStartHour !== null) setShiftStartHour(data.employee.shiftStartHour);
      });
  }, []);

  const openRecord = records?.find((r) => !r.checkOutAt) ?? null;
  const openBreak = openRecord?.breaks.find((b) => !b.breakEndAt) ?? null;
  const loading = !records && !error;

  const runAction = async (url: string, errorFallback: string) => {
    setBusy(true);
    setActionError(null);
    const res = await fetch(url, { method: 'POST' });
    const data = await res.json();
    setBusy(false);
    if (!data.ok) {
      setActionError(data.error || errorFallback);
      return;
    }
    load();
  };

  const handleCheckIn = () => runAction('/api/portal/attendance/check-in', 'Could not check in.');
  const handleCheckOut = () => runAction('/api/portal/attendance/check-out', 'Could not check out.');
  const handleBreakStart = () => runAction('/api/portal/attendance/break-start', 'Could not start break.');
  const handleBreakEnd = () => runAction('/api/portal/attendance/break-end', 'Could not end break.');

  const now = new Date();
  const monthRecords = records?.filter((r) => isSameMonth(r.shiftDate, now)) ?? [];
  const monthLeaves = leaves?.filter((l) => l.status === 'APPROVED' && isSameMonth(l.startDate, now)) ?? [];
  const stats = [
    { label: 'Present', value: monthRecords.filter((r) => r.status === 'PRESENT').length, icon: CheckCircle2 },
    { label: 'Late', value: monthRecords.filter((r) => r.status === 'LATE').length, icon: AlertCircle },
    { label: 'Leaves', value: monthLeaves.length, icon: CalendarClock },
  ];

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Shift window: {formatShiftWindow(shiftStartHour)} (PKT)</p>
      </div>

      {error ? (
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-5 flex items-center justify-between gap-4">
          <p className="text-sm text-destructive">Couldn&apos;t load your dashboard.</p>
          <button
            onClick={load}
            className="text-xs font-medium px-3 py-1.5 rounded-md border border-destructive/30 text-destructive hover:bg-destructive/10 transition-colors flex-shrink-0"
          >
            Retry
          </button>
        </div>
      ) : (
        <>
          <div className="rounded-2xl border bg-background p-6 text-center space-y-4">
            {loading ? (
              <div className="h-24 flex items-center justify-center text-sm text-muted-foreground">Loading…</div>
            ) : openRecord ? (
              <>
                <Clock className="w-8 h-8 text-vare-purple mx-auto" />
                <div>
                  <p className="text-sm text-muted-foreground">
                    {openBreak ? 'On break since' : 'Checked in at'}
                  </p>
                  <p className="text-2xl font-bold">
                    {new Date(openBreak ? openBreak.breakStartAt : openRecord.checkInAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
                <div className="flex gap-2">
                  {openBreak ? (
                    <Button onClick={handleBreakEnd} disabled={busy} className="flex-1" size="lg" variant="outline">
                      <Play className="w-4 h-4 mr-2" /> {busy ? 'Ending break…' : 'End Break'}
                    </Button>
                  ) : (
                    <>
                      <Button onClick={handleBreakStart} disabled={busy} variant="outline" size="lg">
                        <Coffee className="w-4 h-4 mr-2" /> Break
                      </Button>
                      <Button onClick={handleCheckOut} disabled={busy} className="flex-1" size="lg">
                        <LogOut className="w-4 h-4 mr-2" /> {busy ? 'Checking out…' : 'Check Out'}
                      </Button>
                    </>
                  )}
                </div>
              </>
            ) : (
              <>
                <Clock className="w-8 h-8 text-muted-foreground mx-auto" />
                <p className="text-sm text-muted-foreground">You&apos;re not checked in.</p>
                <Button onClick={handleCheckIn} disabled={busy} className="w-full" size="lg">
                  <LogIn className="w-4 h-4 mr-2" /> {busy ? 'Checking in…' : 'Check In'}
                </Button>
              </>
            )}
            {actionError && <p className="text-sm text-destructive">{actionError}</p>}
          </div>

          <div className="grid grid-cols-3 gap-3">
            {stats.map(({ label, value, icon: Icon }) => (
              <div key={label} className="rounded-xl border bg-background p-4 text-center">
                <Icon className="w-4 h-4 text-vare-purple mx-auto mb-1.5" />
                <p className="text-xl font-bold">{loading ? '—' : value}</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">{label} (this month)</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="rounded-xl border bg-background">
              <div className="px-5 py-4 border-b flex items-center justify-between">
                <h2 className="font-semibold text-sm">Recent Shifts</h2>
                <Link href="/portal/attendance" className="text-xs text-vare-purple font-medium hover:underline">
                  View all
                </Link>
              </div>
              <div className="divide-y">
                {loading ? (
                  <div className="px-5 py-8 text-sm text-muted-foreground text-center">Loading…</div>
                ) : records && records.length > 0 ? (
                  records.slice(0, 7).map((r) => (
                    <div key={r.id} className="px-5 py-3 flex items-center justify-between text-sm">
                      <div>
                        <p className="font-medium">{new Date(r.shiftDate).toLocaleDateString()}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(r.checkInAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          {' – '}
                          {r.checkOutAt
                            ? new Date(r.checkOutAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                            : 'still checked in'}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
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
                  ))
                ) : (
                  <p className="px-5 py-8 text-sm text-muted-foreground text-center">No shifts recorded yet.</p>
                )}
              </div>
            </div>

            <div className="space-y-6">
              <TeamOnlineCard />
              <AnnouncementsCard />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
