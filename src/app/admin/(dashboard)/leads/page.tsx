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

const LEAD_STATUSES = ['new', 'contacted', 'qualified', 'converted', 'won', 'lost', 'fake'];

// Fields already shown separately above the divider (name in the row header,
// email/phone in the expanded section) — hidden here to avoid repeating them.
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

// The contact form (src/app/contact/page.tsx) appends these as extra
// "Label: value" lines onto the free-text message — bolded here so they read
// as distinct fields instead of blending into the visitor's own text.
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

// Every /api form route stores its own free-form shape in `payload` (see
// src/lib/server/leads.ts) — this renders whatever keys are actually present
// instead of hardcoding a template per lead type.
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

// Keeps the list current without a manual refresh (see the "goes stale until
// I reload" issue this fixes) — a lead submitted while this page is open
// would otherwise never appear until the tab is reloaded.
const POLL_MS = 20_000;

export default function LeadsPage() {
  const [leads, setLeads] = useState<LeadRow[] | null>(null);
  const [filter, setFilter] = useState('ALL');
  const [expanded, setExpanded] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    // A transient failure (bad response, momentary DB hiccup, network error)
    // intentionally leaves the list as-is rather than clearing it to empty —
    // the next poll retries on its own.
    const load = async () => {
      try {
        const res = await fetch('/api/admin/leads');
        const data = await res.json();
        if (cancelled || !data.ok) return;
        setLeads(data.leads);
      } catch {
        // retry on the next poll tick
      }
    };
    load();
    const interval = setInterval(load, POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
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

  const handleStatusChange = async (id: string, status: string) => {
    setLeads((prev) => prev?.map((l) => (l.id === id ? { ...l, status } : l)) ?? null);
    await fetch(`/api/admin/leads/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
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
                  <select
                    value={lead.status}
                    onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    className="h-7 text-[11px] rounded-md border bg-background px-1.5 capitalize"
                  >
                    {LEAD_STATUSES.map((s) => (
                      <option key={s} value={s} className="capitalize">
                        {s}
                      </option>
                    ))}
                  </select>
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
                  <PayloadDetails payload={lead.payload} />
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
