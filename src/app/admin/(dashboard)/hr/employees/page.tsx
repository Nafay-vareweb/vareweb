'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Pencil, Trash2, Eye, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EmployeeRow {
  id: string;
  employeeCode: string;
  name: string;
  department: string | null;
  designation: string | null;
  status: 'ACTIVE' | 'ON_LEAVE' | 'TERMINATED';
  joiningDate: string;
}

type StatusFilter = 'ALL' | 'ACTIVE' | 'ON_LEAVE' | 'TERMINATED';

const STATUS_STYLES: Record<string, string> = {
  ACTIVE: 'bg-emerald-100 text-emerald-700',
  ON_LEAVE: 'bg-amber-100 text-amber-700',
  TERMINATED: 'bg-gray-100 text-gray-600',
};

export default function EmployeesListPage() {
  const [employees, setEmployees] = useState<EmployeeRow[] | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');

  const load = (status: StatusFilter = statusFilter) => {
    const qs = status === 'ALL' ? '' : `?status=${status}`;
    fetch(`/api/admin/hr/employees${qs}`)
      .then((res) => res.json())
      .then((data) => setEmployees(data.ok ? data.employees : []));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const changeFilter = (status: StatusFilter) => {
    setStatusFilter(status);
    load(status);
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete "${name}"? This permanently removes their attendance and leave history too — for offboarding, use "Terminated" status on the edit page instead.`)) return;
    await fetch(`/api/admin/hr/employees/${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Employees</h1>
          <p className="text-sm text-muted-foreground mt-1">{employees?.length ?? '—'} employees</p>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild variant="outline">
            <Link href="/admin/hr/employees/import">
              <Upload className="w-4 h-4 mr-1.5" /> Import
            </Link>
          </Button>
          <Button asChild>
            <Link href="/admin/hr/employees/new">
              <Plus className="w-4 h-4 mr-1.5" /> New Employee
            </Link>
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-1 border-b overflow-x-auto">
        {(['ALL', 'ACTIVE', 'ON_LEAVE', 'TERMINATED'] as StatusFilter[]).map((f) => (
          <button
            key={f}
            onClick={() => changeFilter(f)}
            className={`px-3 py-2 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap ${
              statusFilter === f
                ? 'border-vare-purple text-vare-purple'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            {f === 'ALL' ? 'All' : f === 'ON_LEAVE' ? 'On Leave' : f.charAt(0) + f.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      <div className="rounded-xl border bg-background overflow-hidden overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="text-left px-4 py-3 font-semibold">Code</th>
              <th className="text-left px-4 py-3 font-semibold">Name</th>
              <th className="text-left px-4 py-3 font-semibold">Department</th>
              <th className="text-left px-4 py-3 font-semibold">Designation</th>
              <th className="text-left px-4 py-3 font-semibold">Status</th>
              <th className="text-left px-4 py-3 font-semibold">Joined</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y">
            {employees?.map((emp) => (
              <tr key={emp.id} className="hover:bg-muted/30">
                <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{emp.employeeCode}</td>
                <td className="px-4 py-3 font-medium">{emp.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{emp.department ?? '—'}</td>
                <td className="px-4 py-3 text-muted-foreground">{emp.designation ?? '—'}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${STATUS_STYLES[emp.status]}`}>
                    {emp.status === 'ON_LEAVE' ? 'On Leave' : emp.status.charAt(0) + emp.status.slice(1).toLowerCase()}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{new Date(emp.joiningDate).toLocaleDateString()}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <Link href={`/admin/hr/employees/${emp.id}`} className="p-1.5 rounded hover:bg-muted text-muted-foreground" aria-label="View">
                      <Eye className="w-3.5 h-3.5" />
                    </Link>
                    <Link href={`/admin/hr/employees/${emp.id}/edit`} className="p-1.5 rounded hover:bg-muted text-muted-foreground" aria-label="Edit">
                      <Pencil className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      onClick={() => handleDelete(emp.id, emp.name)}
                      className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-destructive"
                      aria-label="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {employees?.length === 0 && <p className="text-center text-sm text-muted-foreground py-10">No employees yet.</p>}
      </div>
    </div>
  );
}
