'use client';

import { useEffect, useState } from 'react';
import { Mail, Phone } from 'lucide-react';

interface LeadRow {
  id: string;
  type: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  payload: Record<string, unknown>;
  ghlSynced: boolean;
  emailSent: boolean;
  status: string;
  createdAt: string;
}

const TYPE_LABELS: Record<string, string> = {
  CONTACT: 'Contact',
  APPOINTMENT: 'Appointment',
  NEWSLETTER: 'Newsletter',
  MOCKUP: 'Mockup',
  CAREER: 'Career',
};

const FILTERS = ['ALL', 'CONTACT', 'APPOINTMENT', 'NEWSLETTER', 'MOCKUP', 'CAREER'];

export default function LeadsPage() {
  const [leads, setLeads] = useState<LeadRow[] | null>(null);
  const [filter, setFilter] = useState('ALL');
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/admin/leads')
      .then((r) => r.json())
      .then((d) => setLeads(d.ok ? d.leads : []));
  }, []);

  const filtered = leads?.filter((l) => filter === 'ALL' || l.type === filter) ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Leads</h1>
        <p className="text-sm text-muted-foreground mt-1">{leads?.length ?? '—'} submissions</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
              filter === t ? 'bg-vare-purple text-white' : 'bg-muted text-muted-foreground'
            }`}
          >
            {t === 'ALL' ? 'All' : TYPE_LABELS[t]}
          </button>
        ))}
      </div>
      <div className="rounded-xl border bg-background divide-y">
        {filtered.map((lead) => (
          <div key={lead.id} className="p-4">
            <button
              className="w-full flex items-center justify-between text-left"
              onClick={() => setExpanded(expanded === lead.id ? null : lead.id)}
            >
              <div className="min-w-0">
                <p className="font-medium truncate">{lead.name || lead.email || 'Unknown'}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {TYPE_LABELS[lead.type] ?? lead.type} · {new Date(lead.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0 ml-3">
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    lead.ghlSynced ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                  }`}
                >
                  GHL
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    lead.emailSent ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                  }`}
                >
                  Email
                </span>
              </div>
            </button>
            {expanded === lead.id && (
              <div className="mt-3 pt-3 border-t space-y-1.5 text-sm">
                {lead.email && (
                  <p className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="w-3.5 h-3.5" /> {lead.email}
                  </p>
                )}
                {lead.phone && (
                  <p className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="w-3.5 h-3.5" /> {lead.phone}
                  </p>
                )}
                <pre className="mt-2 p-3 rounded-lg bg-muted text-xs overflow-x-auto whitespace-pre-wrap">
                  {JSON.stringify(lead.payload, null, 2)}
                </pre>
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && <p className="text-sm text-muted-foreground text-center py-10">No leads yet.</p>}
      </div>
    </div>
  );
}
