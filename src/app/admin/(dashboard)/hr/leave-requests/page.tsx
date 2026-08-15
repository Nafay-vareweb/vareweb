'use client';

import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';

interface LeaveRow {
  id: string;
  type: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED';
  adminNote: string | null;
  createdAt: string;
  employee: { id: string; employeeCode: string; name: string };
}

type StatusFilter = 'PENDING' | 'ALL' | 'APPROVED' | 'REJECTED' | 'CANCELLED';

const TYPE_LABELS: Record<string, string> = {
  SICK: 'Sick Leave',
  CASUAL: 'Casual Leave',
  ANNUAL: 'Annual Leave',
  UNPAID: 'Unpaid Leave',
  WORK_FROM_HOME: 'Work From Home',
};

const STATUS_STYLES: Record<string, string> = {
  PENDING: 'bg-amber-100 text-amber-700',
  APPROVED: 'bg-emerald-100 text-emerald-700',
  REJECTED: 'bg-red-100 text-red-700',
  CANCELLED: 'bg-gray-100 text-gray-600',
};

export default function AdminLeaveRequestsPage() {
  const [requests, setRequests] = useState<LeaveRow[] | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('PENDING');
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = (status: StatusFilter = statusFilter) => {
    const qs = status === 'ALL' ? '' : `?status=${status}`;
    fetch(`/api/admin/hr/leave-requests${qs}`)
      .then((r) => r.json())
      .then((data) => setRequests(data.ok ? data.requests : []));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const changeFilter = (status: StatusFilter) => {
    setStatusFilter(status);
    load(status);
  };

  const handleApprove = async (row: LeaveRow) => {
    const confirmMsg = row.status === 'APPROVED' ? null : row.status === 'REJECTED'
      ? 'Change this decision to Approved?'
      : 'Approve this request?';
    if (confirmMsg && !window.confirm(confirmMsg)) return;
    if (row.status === 'APPROVED') return;
    setBusyId(row.id);
    await fetch(`/api/admin/hr/leave-requests/${row.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'APPROVED' }),
    });
    setBusyId(null);
    load();
  };

  const handleReject = async (row: LeaveRow) => {
    if (row.status === 'REJECTED') return;
    const promptMsg = row.status === 'APPROVED' ? 'Note for changing this decision to Rejected:' : 'Optional note for rejection:';
    const note = window.prompt(promptMsg);
    if (note === null) return; // cancelled the prompt
    setBusyId(row.id);
    await fetch(`/api/admin/hr/leave-requests/${row.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'REJECTED', adminNote: note }),
    });
    setBusyId(null);
    load();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Leave Requests</h1>
        <p className="text-sm text-muted-foreground mt-1">{requests?.length ?? '—'} requests</p>
      </div>

      <div className="flex items-center gap-1 border-b overflow-x-auto">
        {(['PENDING', 'ALL', 'APPROVED', 'REJECTED', 'CANCELLED'] as StatusFilter[]).map((f) => (
          <button
            key={f}
            onClick={() => changeFilter(f)}
            className={`px-3 py-2 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap ${
              statusFilter === f
                ? 'border-vare-purple text-vare-purple'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            {f === 'ALL' ? 'All' : f.charAt(0) + f.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      <div className="rounded-xl border bg-background divide-y">
        {!requests ? (
          <p className="text-center text-sm text-muted-foreground py-10">Loading…</p>
        ) : requests.length === 0 ? (
          <p className="text-center text-sm text-muted-foreground py-10">No requests here.</p>
        ) : (
          requests.map((r) => (
            <div key={r.id} className="p-4 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-medium text-sm">{r.employee.name}</p>
                  <span className="text-xs text-muted-foreground">{r.employee.employeeCode}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${STATUS_STYLES[r.status]}`}>
                    {r.status}
                  </span>
                </div>
                <p className="text-sm mt-1">{TYPE_LABELS[r.type] ?? r.type}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {new Date(r.startDate).toLocaleDateString()} – {new Date(r.endDate).toLocaleDateString()}
                </p>
                <p className="text-xs text-muted-foreground mt-1">{r.reason}</p>
                {r.adminNote && (
                  <p className="text-xs text-foreground bg-muted rounded-md px-2 py-1 mt-1 inline-block">Note: {r.adminNote}</p>
                )}
              </div>
              {r.status !== 'CANCELLED' && (
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button
                    onClick={() => handleApprove(r)}
                    disabled={busyId === r.id}
                    title={r.status === 'PENDING' ? 'Approve' : 'Change decision to Approved'}
                    className={`p-2 rounded-md border disabled:opacity-40 ${
                      r.status === 'APPROVED'
                        ? 'border-emerald-300 bg-emerald-100 text-emerald-700'
                        : 'border-emerald-200 text-emerald-700 hover:bg-emerald-50'
                    }`}
                    aria-label="Approve"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleReject(r)}
                    disabled={busyId === r.id}
                    title={r.status === 'PENDING' ? 'Reject' : 'Change decision to Rejected'}
                    className={`p-2 rounded-md border disabled:opacity-40 ${
                      r.status === 'REJECTED'
                        ? 'border-red-300 bg-red-100 text-red-700'
                        : 'border-red-200 text-red-700 hover:bg-red-50'
                    }`}
                    aria-label="Reject"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
