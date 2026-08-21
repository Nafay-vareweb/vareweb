'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Eye, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { projectStatusLabel, projectStatusColor } from '@/lib/clientProjectFields';

interface ClientRow {
  id: string;
  name: string;
  email: string;
  companyName: string | null;
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
  project: { status: string } | null;
}

type StatusFilter = 'ALL' | 'ACTIVE' | 'INACTIVE';

const STATUS_STYLES: Record<string, string> = {
  ACTIVE: 'bg-emerald-100 text-emerald-700',
  INACTIVE: 'bg-gray-100 text-gray-600',
};

export default function ClientsListPage() {
  const [clients, setClients] = useState<ClientRow[] | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');

  const load = (status: StatusFilter = statusFilter) => {
    const qs = status === 'ALL' ? '' : `?status=${status}`;
    fetch(`/api/admin/clients${qs}`)
      .then((res) => res.json())
      .then((data) => setClients(data.ok ? data.clients : []));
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
    if (!window.confirm(`Delete "${name}"? This permanently removes their Website Info, updates, and files too — for an ended engagement, use "Inactive" status instead.`)) return;
    await fetch(`/api/admin/clients/${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Clients</h1>
          <p className="text-sm text-muted-foreground mt-1">{clients?.length ?? '—'} clients</p>
        </div>
        <Button asChild>
          <Link href="/admin/clients/new">
            <Plus className="w-4 h-4 mr-1.5" /> New Client
          </Link>
        </Button>
      </div>

      <div className="flex items-center gap-1 border-b overflow-x-auto">
        {(['ALL', 'ACTIVE', 'INACTIVE'] as StatusFilter[]).map((f) => (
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

      <div className="rounded-xl border bg-background overflow-hidden overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="text-left px-4 py-3 font-semibold">Name</th>
              <th className="text-left px-4 py-3 font-semibold">Company</th>
              <th className="text-left px-4 py-3 font-semibold">Email</th>
              <th className="text-left px-4 py-3 font-semibold">Project Status</th>
              <th className="text-left px-4 py-3 font-semibold">Account</th>
              <th className="text-left px-4 py-3 font-semibold">Created</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y">
            {clients?.map((c) => (
              <tr key={c.id} className="hover:bg-muted/30">
                <td className="px-4 py-3 font-medium">{c.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{c.companyName ?? '—'}</td>
                <td className="px-4 py-3 text-muted-foreground">{c.email}</td>
                <td className="px-4 py-3">
                  {c.project && (
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${projectStatusColor(c.project.status)}`}>
                      {projectStatusLabel(c.project.status)}
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${STATUS_STYLES[c.status]}`}>
                    {c.status.charAt(0) + c.status.slice(1).toLowerCase()}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{new Date(c.createdAt).toLocaleDateString()}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <Link href={`/admin/clients/${c.id}`} className="p-1.5 rounded hover:bg-muted text-muted-foreground" aria-label="View">
                      <Eye className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      onClick={() => handleDelete(c.id, c.name)}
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
        {clients?.length === 0 && <p className="text-center text-sm text-muted-foreground py-10">No clients yet.</p>}
      </div>
    </div>
  );
}
