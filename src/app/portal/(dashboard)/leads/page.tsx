'use client';

import { useEffect, useState } from 'react';
import { Mail, Phone } from 'lucide-react';
import LeadsStatusChart from '@/components/portal/LeadsStatusChart';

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

const TYPE_TAG_STYLES: Record<string, string> = {
  CONTACT: 'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400',
  APPOINTMENT: 'bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-400',
  NEWSLETTER: 'bg-teal-100 text-teal-700 dark:bg-teal-500/10 dark:text-teal-400',
  MOCKUP: 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400',
  CAREER: 'bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400',
};

const FILTERS = ['ALL', 'CONTACT', 'APPOINTMENT', 'NEWSLETTER', 'MOCKUP', 'CAREER'];
const LEAD_STATUSES = ['new', 'contacted', 'qualified', 'converted', 'lost', 'fake'];

const OMIT_KEYS = new Set(['name', 'email', 'phone']);

function humanizeKey(key: string): string {
  const spaced = key.replace(/([A-Z])/g, ' $1').replace(/[_-]+/g, ' ').trim();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

function formatValue(value: unknown): string {
  if (value === null || value === undefined) return '';
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  return JSON.stringify(value);
}

const KNOWN_LINE_LABELS = ['Current Website', 'Approximate Budget', 'Ideal Start Timeline', 'How They Found Us'];
const LABELED_LINE = new RegExp(`^(${KNOWN_LINE_LABELS.join('|')}):\\s?(.*)$`);

function FormattedValue({ value }: { value: string }) {
  const lines = value.split('\n');
  return (
    <p className="text-sm break-words">
      {lines.map((line, i) => {
        const match = line.match(LABELED_LINE);
        return (
          <span key={i}>
            {match ? (
              <>
                <strong>{match[1]}:</strong> {match[2]}
              </>
            ) : (
              line
            )}
            {i < lines.length - 1 && <br />}
          </span>
        );
      })}
    </p>
  );
}

function PayloadDetails({ payload }: { payload: Record<string, unknown> }) {
  const entries = Object.entries(payload).filter(
    ([key, value]) => !OMIT_KEYS.has(key) && formatValue(value).trim() !== ''
  );
  if (entries.length === 0) return null;

  return (
    <div className="mt-2 p-3 rounded-lg bg-muted space-y-2">
      {entries.map(([key, value]) => (
        <div key={key}>
          <p className="text-xs font-semibold text-muted-foreground">{humanizeKey(key)}</p>
          <FormattedValue value={formatValue(value)} />
        </div>
      ))}
    </div>
  );
}

const POLL_MS = 20_000;

export default function PortalLeadsPage() {
  const [leads, setLeads] = useState<LeadRow[] | null>(null);
  const [forbidden, setForbidden] = useState(false);
  const [filter, setFilter] = useState('ALL');
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch('/api/portal/leads');
        if (res.status === 403) {
          if (!cancelled) setForbidden(true);
          return;
        }
        const data = await res.json();
        if (!cancelled && data.ok) setLeads(data.leads);
      } catch {
        // Transient error — next poll retries.
      }
    };
    load();
    const interval = setInterval(load, POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  const handleStatusChange = async (id: string, status: string) => {
    setLeads((prev) => prev?.map((l) => (l.id === id ? { ...l, status } : l)) ?? null);
    await fetch(`/api/portal/leads/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
  };

  if (forbidden) {
    return <p className="text-sm text-muted-foreground">You don&apos;t have access to Leads.</p>;
  }

  const counts = (leads ?? []).reduce<Record<string, number>>((acc, l) => {
    acc[l.type] = (acc[l.type] ?? 0) + 1;
    return acc;
  }, {});

  const filtered = leads?.filter((l) => filter === 'ALL' || l.type === filter) ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Leads</h1>
        <p className="text-sm text-muted-foreground mt-1">{leads?.length ?? '—'} submissions</p>
      </div>

      {leads && leads.length > 0 && <LeadsStatusChart leads={leads} />}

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
              <div className="flex items-center justify-between gap-3 flex-wrap">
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
                <select
                  value={lead.status}
                  onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                  className="h-7 text-[11px] rounded-md border bg-background px-1.5 capitalize flex-shrink-0"
                >
                  {LEAD_STATUSES.map((s) => (
                    <option key={s} value={s} className="capitalize">
                      {s}
                    </option>
                  ))}
                </select>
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
                  <PayloadDetails payload={lead.payload} />
                </div>
              )}
            </div>
          );
        })}
        {leads && filtered.length === 0 && <p className="text-sm text-muted-foreground text-center py-10">No leads yet.</p>}
      </div>
    </div>
  );
}
