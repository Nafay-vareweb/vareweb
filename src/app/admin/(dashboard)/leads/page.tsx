'use client';

import { useEffect, useState } from 'react';
import { Mail, Phone, Trash2 } from 'lucide-react';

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

// One distinct color per form source, so the tag is actually scannable at a
// glance instead of blending into the muted date text next to it.
const TYPE_TAG_STYLES: Record<string, string> = {
  CONTACT: 'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400',
  APPOINTMENT: 'bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-400',
  NEWSLETTER: 'bg-teal-100 text-teal-700 dark:bg-teal-500/10 dark:text-teal-400',
  MOCKUP: 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400',
  CAREER: 'bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400',
};

const FILTERS = ['ALL', 'CONTACT', 'APPOINTMENT', 'NEWSLETTER', 'MOCKUP', 'CAREER'];

export default function LeadsPage() {
  const [leads, setLeads] = useState<LeadRow[] | null>(null);
  const [filter, setFilter] = useState('ALL');
  const [expanded, setExpanded] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const load = () => {
    fetch('/api/admin/leads')
      .then((r) => r.json())
      .then((d) => setLeads(d.ok ? d.leads : []));
  };

  useEffect(() => {
    load();
  }, []);

  const counts = (leads ?? []).reduce<Record<string, number>>((acc, l) => {
    acc[l.type] = (acc[l.type] ?? 0) + 1;
    return acc;
  }, {});

  const filtered = leads?.filter((l) => filter === 'ALL' || l.type === filter) ?? [];

  const handleDelete = async (id: string, label: string) => {
    if (!window.confirm(`Delete this ${label.toLowerCase()} submission? This can't be undone.`)) return;
    setDeletingId(id);
    await fetch(`/api/admin/leads/${id}`, { method: 'DELETE' });
    setLeads((prev) => prev?.filter((l) => l.id !== id) ?? null);
    setDeletingId(null);
  };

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
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              filter === t ? 'bg-vare-purple text-white' : 'bg-muted text-muted-foreground hover:bg-muted/70'
            }`}
          >
            {t === 'ALL' ? 'All' : TYPE_LABELS[t]}
            <span className={`ml-1.5 ${filter === t ? 'text-white/70' : 'text-muted-foreground/70'}`}>
              {t === 'ALL' ? leads?.length ?? 0 : counts[t] ?? 0}
            </span>
          </button>
        ))}
      </div>
      <div className="rounded-xl border bg-background divide-y">
        {filtered.map((lead) => {
          const label = TYPE_LABELS[lead.type] ?? lead.type;
          return (
            <div key={lead.id} className="p-4">
              <div className="flex items-center justify-between gap-3">
                <button
                  className="flex-1 min-w-0 flex items-center gap-3 text-left"
                  onClick={() => setExpanded(expanded === lead.id ? null : lead.id)}
                >
                  <span
                    className={`flex-shrink-0 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${
                      TYPE_TAG_STYLES[lead.type] ?? 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {label}
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium truncate">{lead.name || lead.email || 'Unknown'}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {new Date(lead.createdAt).toLocaleString()}
                    </p>
                  </div>
                </button>
                <div className="flex items-center gap-2 flex-shrink-0">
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
                  <button
                    onClick={() => handleDelete(lead.id, label)}
                    disabled={deletingId === lead.id}
                    className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-destructive disabled:opacity-40"
                    aria-label="Delete submission"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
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
          );
        })}
        {filtered.length === 0 && <p className="text-sm text-muted-foreground text-center py-10">No leads yet.</p>}
      </div>
    </div>
  );
}
