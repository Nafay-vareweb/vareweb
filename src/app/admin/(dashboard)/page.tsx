'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Users,
  Inbox,
  CheckCircle2,
  Clock,
  IdCard,
  CalendarCheck,
  ClipboardList,
  Wallet,
  History,
} from 'lucide-react';
import AttendanceTrendChart from '@/components/admin/AttendanceTrendChart';
import LeaveStatusChart from '@/components/admin/LeaveStatusChart';

interface Stats {
  published: number;
  drafts: number;
  authors: number;
  leads: number;
  employees: number;
  presentToday: number;
  pendingLeaves: number;
  payrollStatus: string;
  recentLeads: { id: string; type: string; name: string | null; email: string | null; createdAt: string }[];
}

interface ActivityEntry {
  id: string;
  actorName: string;
  action: string;
  detail: Record<string, unknown> | null;
  createdAt: string;
}

const ACTION_LABELS: Record<string, string> = {
  'leave.approved': 'approved a leave request',
  'leave.rejected': 'rejected a leave request',
  'attendance.resumed': 'resumed a check-in',
  'attendance.deduction_applied': 'applied an attendance deduction',
  'employee.created': 'created an employee',
  'employee.updated': 'updated an employee',
  'employee.terminated': 'terminated an employee',
  'employee.roles_changed': "changed an employee's roles",
  'employee.deleted': 'deleted an employee',
  'employee.bulk_imported': 'bulk-imported employees',
  'payroll.generated': 'generated payroll',
  'payroll.edited': 'edited a payroll sheet',
  'payroll.finalized': 'finalized a payroll sheet',
  'announcement.created': 'posted an announcement',
  'announcement.deleted': 'deleted an announcement',
};

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

function todayRange() {
  const now = new Date();
  const from = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const to = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return { from: fmt(from), to: fmt(to) };
}

function monthRange() {
  const now = new Date();
  const from = new Date(now.getFullYear(), now.getMonth(), 1);
  const to = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return { from: fmt(from), to: fmt(to) };
}

export default function AdminDashboardPage() {
  const [adminName, setAdminName] = useState<string | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [activity, setActivity] = useState<ActivityEntry[] | null>(null);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    fetch('/api/admin/auth/me')
      .then((r) => r.json())
      .then((data) => {
        if (data.ok) setAdminName(data.user.name);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (cancelled) return;
      setError(false);
      try {
        const today = todayRange();
        const month = monthRange();
        const [postsRes, authorsRes, leadsRes, employeesRes, attendanceRes, leavesRes, salaryRes] = await Promise.all([
          fetch('/api/admin/blogs').then((r) => r.json()),
          fetch('/api/admin/authors').then((r) => r.json()),
          fetch('/api/admin/leads').then((r) => r.json()),
          fetch('/api/admin/hr/employees').then((r) => r.json()),
          fetch(`/api/admin/hr/attendance?from=${today.from}&to=${today.to}`).then((r) => r.json()),
          fetch('/api/admin/hr/leave-requests?status=PENDING').then((r) => r.json()),
          fetch(`/api/admin/hr/salary?periodStart=${month.from}&periodEnd=${month.to}`).then((r) => r.json()),
        ]);
        if (cancelled) return;
        const posts = postsRes.ok ? postsRes.posts : [];
        const authors = authorsRes.ok ? authorsRes.authors : [];
        const leads = leadsRes.ok ? leadsRes.leads : [];
        const employees = employeesRes.ok ? employeesRes.employees : [];
        const attendance = attendanceRes.ok ? attendanceRes.records : [];
        const leaves = leavesRes.ok ? leavesRes.requests : [];
        const sheets = salaryRes.ok ? salaryRes.sheets : [];

        const presentToday = new Set(attendance.map((r: { employeeId: string }) => r.employeeId)).size;
        const payrollStatus =
          sheets.length === 0
            ? 'Not generated'
            : sheets.every((s: { status: string }) => s.status === 'FINALIZED')
              ? 'Finalized'
              : `${sheets.filter((s: { status: string }) => s.status === 'DRAFT').length} draft`;

        setStats({
          published: posts.filter((p: { status: string }) => p.status === 'PUBLISHED').length,
          drafts: posts.filter((p: { status: string }) => p.status === 'DRAFT').length,
          authors: authors.length,
          leads: leads.length,
          employees: employees.filter((e: { status: string }) => e.status !== 'TERMINATED').length,
          presentToday,
          pendingLeaves: leaves.length,
          payrollStatus,
          recentLeads: leads.slice(0, 5),
        });
      } catch {
        if (!cancelled) setError(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  useEffect(() => {
    fetch('/api/admin/hr/activity?take=8')
      .then((r) => r.json())
      .then((data) => setActivity(data.ok ? data.entries : []));
  }, [reloadKey]);

  const loading = !stats && !error;

  const contentCards = [
    { label: 'Published Posts', value: stats?.published, icon: CheckCircle2, href: '/admin/blogs' },
    { label: 'Drafts', value: stats?.drafts, icon: Clock, href: '/admin/blogs' },
    { label: 'Authors', value: stats?.authors, icon: Users, href: '/admin/authors' },
    { label: 'Leads', value: stats?.leads, icon: Inbox, href: '/admin/leads' },
  ];

  const teamCards = [
    { label: 'Employees', value: stats?.employees, icon: IdCard, href: '/admin/hr/employees' },
    { label: 'Present Today', value: stats?.presentToday, icon: CalendarCheck, href: '/admin/hr/attendance' },
    { label: 'Pending Leaves', value: stats?.pendingLeaves, icon: ClipboardList, href: '/admin/hr/leave-requests' },
    { label: 'Payroll (this month)', value: stats?.payrollStatus, icon: Wallet, href: '/admin/hr/salary', isText: true },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">
          {greeting()}{adminName ? `, ${adminName}` : ''}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">Here&apos;s what&apos;s happening across the site and your team.</p>
      </div>
      {error ? (
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-5 flex items-center justify-between gap-4">
          <p className="text-sm text-destructive">Couldn&apos;t load dashboard data.</p>
          <button
            onClick={() => setReloadKey((k) => k + 1)}
            className="text-xs font-medium px-3 py-1.5 rounded-md border border-destructive/30 text-destructive hover:bg-destructive/10 transition-colors flex-shrink-0"
          >
            Retry
          </button>
        </div>
      ) : (
        <>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Team</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {teamCards.map(({ label, value, icon: Icon, href, isText }) => (
                <Link
                  key={label}
                  href={href}
                  className="rounded-xl border bg-background p-5 hover:border-vare-purple/40 transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-vare-purple/10 to-vare-pink/10 flex items-center justify-center mb-3">
                    <Icon className="w-4.5 h-4.5 text-vare-purple" />
                  </div>
                  {loading ? (
                    <div className="h-8 w-16 rounded bg-muted animate-pulse mb-0.5" />
                  ) : (
                    <p className={isText ? 'text-lg font-bold' : 'text-2xl font-bold'}>{value}</p>
                  )}
                  <p className="text-xs text-muted-foreground mt-1">{label}</p>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Content</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {contentCards.map(({ label, value, icon: Icon, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="rounded-xl border bg-background p-5 hover:border-vare-purple/40 transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-vare-purple/10 to-vare-pink/10 flex items-center justify-center mb-3">
                    <Icon className="w-4.5 h-4.5 text-vare-purple" />
                  </div>
                  {loading ? (
                    <div className="h-8 w-10 rounded bg-muted animate-pulse mb-0.5" />
                  ) : (
                    <p className="text-2xl font-bold">{value}</p>
                  )}
                  <p className="text-xs text-muted-foreground mt-1">{label}</p>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Insights</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AttendanceTrendChart />
              <LeaveStatusChart />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <div className="rounded-xl border bg-background">
              <div className="px-5 py-4 border-b flex items-center justify-between">
                <h2 className="font-semibold text-sm">Recent Leads</h2>
                <Link href="/admin/leads" className="text-xs text-vare-purple font-medium hover:underline">
                  View all
                </Link>
              </div>
              <div className="divide-y">
                {loading ? (
                  <div className="px-5 py-8 text-sm text-muted-foreground text-center">Loading…</div>
                ) : stats?.recentLeads.length ? (
                  stats.recentLeads.map((lead) => (
                    <div key={lead.id} className="px-5 py-3 flex items-center justify-between text-sm">
                      <div>
                        <p className="font-medium">{lead.name || lead.email || 'Unknown'}</p>
                        <p className="text-xs text-muted-foreground">
                          {lead.type} · {new Date(lead.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="px-5 py-8 text-sm text-muted-foreground text-center">No leads yet.</p>
                )}
              </div>
            </div>

            <div className="rounded-xl border bg-background">
              <div className="px-5 py-4 border-b flex items-center justify-between">
                <h2 className="font-semibold text-sm">Recent Activity</h2>
                <Link href="/admin/hr/activity" className="text-xs text-vare-purple font-medium hover:underline">
                  View all
                </Link>
              </div>
              <div className="divide-y">
                {!activity ? (
                  <div className="px-5 py-8 text-sm text-muted-foreground text-center">Loading…</div>
                ) : activity.length > 0 ? (
                  activity.map((entry) => (
                    <div key={entry.id} className="px-5 py-3 flex items-start gap-2.5 text-sm">
                      <History className="w-3.5 h-3.5 text-muted-foreground mt-0.5 flex-shrink-0" />
                      <div className="min-w-0">
                        <p>
                          <span className="font-medium">{entry.actorName}</span>{' '}
                          {ACTION_LABELS[entry.action] ?? entry.action}
                        </p>
                        <p className="text-xs text-muted-foreground">{new Date(entry.createdAt).toLocaleString()}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="px-5 py-8 text-sm text-muted-foreground text-center">No activity yet.</p>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
