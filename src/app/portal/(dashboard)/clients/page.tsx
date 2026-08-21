'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Eye } from 'lucide-react';
import { projectStatusLabel, projectStatusColor } from '@/lib/clientProjectFields';

interface ClientRow {
  id: string;
  name: string;
  companyName: string | null;
  email: string;
  project: { status: string } | null;
}

export default function PortalClientsListPage() {
  const [clients, setClients] = useState<ClientRow[] | null>(null);

  useEffect(() => {
    fetch('/api/portal/clients').then((r) => r.json()).then((d) => setClients(d.ok ? d.clients : []));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Clients</h1>
        <p className="text-sm text-muted-foreground mt-1">{clients?.length ?? '—'} active clients</p>
      </div>

      <div className="rounded-xl border bg-background overflow-hidden overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="text-left px-4 py-3 font-semibold">Name</th>
              <th className="text-left px-4 py-3 font-semibold">Company</th>
              <th className="text-left px-4 py-3 font-semibold">Project Status</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y">
            {clients?.map((c) => (
              <tr key={c.id} className="hover:bg-muted/30">
                <td className="px-4 py-3 font-medium">{c.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{c.companyName ?? '—'}</td>
                <td className="px-4 py-3">
                  {c.project && (
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${projectStatusColor(c.project.status)}`}>
                      {projectStatusLabel(c.project.status)}
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end">
                    <Link href={`/portal/clients/${c.id}`} className="p-1.5 rounded hover:bg-muted text-muted-foreground" aria-label="View">
                      <Eye className="w-3.5 h-3.5" />
                    </Link>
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
