'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Pencil, Mail, Phone, Calendar, RotateCcw, Clock, Wallet } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { formatShiftWindow } from '@/lib/attendance';

interface Employee {
  id: string;
  employeeCode: string;
  name: string;
  email: string;
  phone: string | null;
  department: string | null;
  designation: string | null;
  employmentType: string;
  status: string;
  joiningDate: string;
  profileImage: string | null;
  shiftStartHour: number | null;
  salaryType: 'HOURLY' | 'FIXED';
  hourlyRate: string | null;
  fixedSalary: string | null;
}

interface AttendanceRow {
  id: string;
  shiftDate: string;
  checkInAt: string;
  checkOutAt: string | null;
  status: 'PRESENT' | 'LATE';
  isEarlyLeave: boolean;
  deductionAmount: string;
  deductionNote: string | null;
}

interface LeaveRow {
  id: string;
  type: string;
  startDate: string;
  endDate: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED';
}

const STATUS_STYLES: Record<string, string> = {
  ACTIVE: 'bg-emerald-100 text-emerald-700',
  ON_LEAVE: 'bg-amber-100 text-amber-700',
  TERMINATED: 'bg-gray-100 text-gray-600',
  PENDING: 'bg-amber-100 text-amber-700',
  APPROVED: 'bg-emerald-100 text-emerald-700',
  REJECTED: 'bg-red-100 text-red-700',
  CANCELLED: 'bg-gray-100 text-gray-600',
  PRESENT: 'bg-emerald-100 text-emerald-700',
  LATE: 'bg-amber-100 text-amber-700',
};

export default function EmployeeDetailPage() {
  const params = useParams<{ id: string }>();
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [attendance, setAttendance] = useState<AttendanceRow[] | null>(null);
  const [leaves, setLeaves] = useState<LeaveRow[] | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [resumingId, setResumingId] = useState<string | null>(null);
  const [resumeAmount, setResumeAmount] = useState('');
  const [resumeNote, setResumeNote] = useState('');
  const [resumeBusy, setResumeBusy] = useState(false);

  const loadAttendance = () => {
    fetch(`/api/admin/hr/attendance?employeeId=${params.id}&from=2000-01-01&to=2100-01-01`)
      .then((r) => r.json())
      .then((data) => setAttendance(data.ok ? data.records.slice(0, 15) : []));
  };

  useEffect(() => {
    fetch(`/api/admin/hr/employees/${params.id}`)
      .then((r) => r.json())
      .then((data) => {
        if (!data.ok) {
          setNotFound(true);
          return;
        }
        setEmployee(data.employee);
      })
      .catch(() => setNotFound(true));

    loadAttendance();

    fetch(`/api/admin/hr/leave-requests?employeeId=${params.id}`)
      .then((r) => r.json())
      .then((data) => setLeaves(data.ok ? data.requests : []));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id]);

  const openResumeForm = (row: AttendanceRow) => {
    setResumingId(row.id);
    setResumeAmount(row.deductionAmount && row.deductionAmount !== '0' ? row.deductionAmount : '');
    setResumeNote(row.deductionNote ?? '');
  };

  const submitResume = async (id: string) => {
    setResumeBusy(true);
    const amount = Number(resumeAmount || 0);
    await fetch(`/api/admin/hr/attendance/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resume: true, deductionAmount: amount, deductionNote: resumeNote }),
    });
    setResumeBusy(false);
    setResumingId(null);
    loadAttendance();
  };

  if (notFound) return <p className="text-sm text-muted-foreground">Employee not found.</p>;
  if (!employee) return <p className="text-sm text-muted-foreground">Loading…</p>;

  return (
    <div className="space-y-6 max-w-3xl">
      <Link
        href="/admin/hr/employees"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Employees
      </Link>

      <div className="rounded-xl border bg-background p-5 flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          {employee.profileImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={employee.profileImage} alt="" className="w-16 h-16 rounded-full object-cover border" />
          ) : (
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-lg font-bold text-muted-foreground">
              {employee.name.charAt(0)}
            </div>
          )}
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold">{employee.name}</h1>
              <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${STATUS_STYLES[employee.status]}`}>
                {employee.status === 'ON_LEAVE' ? 'On Leave' : employee.status.charAt(0) + employee.status.slice(1).toLowerCase()}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-0.5">
              {employee.employeeCode} · {employee.department || 'No department'} · {employee.designation || 'No designation'}
            </p>
            <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground flex-wrap">
              <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {employee.email}</span>
              {employee.phone && <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {employee.phone}</span>}
              <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Joined {new Date(employee.joiningDate).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-4 mt-1.5 text-xs text-muted-foreground flex-wrap">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" /> {formatShiftWindow(employee.shiftStartHour ?? undefined)} PKT
              </span>
              <span className="flex items-center gap-1">
                <Wallet className="w-3 h-3" />
                {employee.salaryType === 'FIXED'
                  ? employee.fixedSalary
                    ? `Rs ${employee.fixedSalary} fixed / period`
                    : 'Fixed salary not set'
                  : employee.hourlyRate
                    ? `Rs ${employee.hourlyRate} / hour`
                    : 'Hourly rate not set'}
              </span>
            </div>
          </div>
        </div>
        <Link href={`/admin/hr/employees/${employee.id}/edit`} className="p-2 rounded-md border hover:bg-muted text-muted-foreground flex-shrink-0" aria-label="Edit">
          <Pencil className="w-4 h-4" />
        </Link>
      </div>

      <div className="rounded-xl border bg-background">
        <div className="px-5 py-4 border-b">
          <h2 className="font-semibold text-sm">Recent Attendance</h2>
        </div>
        <div className="divide-y">
          {!attendance ? (
            <p className="px-5 py-8 text-sm text-muted-foreground text-center">Loading…</p>
          ) : attendance.length === 0 ? (
            <p className="px-5 py-8 text-sm text-muted-foreground text-center">No attendance recorded yet.</p>
          ) : (
            attendance.map((r) => (
              <div key={r.id} className="px-5 py-3 text-sm">
                <div className="flex items-center justify-between">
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
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${STATUS_STYLES[r.status]}`}>
                      {r.status}
                    </span>
                    {Number(r.deductionAmount) > 0 && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide bg-red-100 text-red-700">
                        -Rs {r.deductionAmount}
                      </span>
                    )}
                    {r.checkOutAt && (
                      <button
                        onClick={() => (resumingId === r.id ? setResumingId(null) : openResumeForm(r))}
                        className="p-1 rounded hover:bg-muted text-muted-foreground"
                        aria-label="Resume check-in"
                        title="Resume check-in"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
                {resumingId === r.id && (
                  <div className="mt-3 flex flex-wrap items-end gap-3 bg-muted/30 rounded-lg p-3">
                    <div className="space-y-1">
                      <label className="text-xs text-muted-foreground block">Deduction (Rs, optional)</label>
                      <Input
                        type="number"
                        min="0"
                        value={resumeAmount}
                        onChange={(e) => setResumeAmount(e.target.value)}
                        className="w-28 h-8"
                      />
                    </div>
                    <div className="space-y-1 flex-1 min-w-[160px]">
                      <label className="text-xs text-muted-foreground block">Reason</label>
                      <Input value={resumeNote} onChange={(e) => setResumeNote(e.target.value)} className="h-8" placeholder="Optional" />
                    </div>
                    <Button size="sm" onClick={() => submitResume(r.id)} disabled={resumeBusy}>
                      {resumeBusy ? 'Saving…' : 'Confirm'}
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setResumingId(null)} disabled={resumeBusy}>
                      Cancel
                    </Button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      <div className="rounded-xl border bg-background">
        <div className="px-5 py-4 border-b">
          <h2 className="font-semibold text-sm">Leave Requests</h2>
        </div>
        <div className="divide-y">
          {!leaves ? (
            <p className="px-5 py-8 text-sm text-muted-foreground text-center">Loading…</p>
          ) : leaves.length === 0 ? (
            <p className="px-5 py-8 text-sm text-muted-foreground text-center">No leave requests yet.</p>
          ) : (
            leaves.map((l) => (
              <div key={l.id} className="px-5 py-3 flex items-center justify-between text-sm">
                <div>
                  <p className="font-medium">{l.type.replace(/_/g, ' ')}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(l.startDate).toLocaleDateString()} – {new Date(l.endDate).toLocaleDateString()}
                  </p>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${STATUS_STYLES[l.status]}`}>
                  {l.status}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
