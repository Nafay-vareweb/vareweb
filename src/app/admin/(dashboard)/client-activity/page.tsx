'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FileStack, Upload, KeyRound, MessageSquare, Settings2 } from 'lucide-react';

interface ActivityRow {
  id: string;
  actorType: 'CLIENT' | 'EMPLOYEE';
  actorName: string;
  action: string;
  detail: string | null;
  createdAt: string;
  client: { id: string; name: string; companyName: string | null };
}

const ACTION_LABELS: Record<string, string> = {
  'page.created': 'Created a page',
  'section.created': 'Added a section',
  'section.updated': 'Updated a section',
  'file.uploaded': 'Uploaded a file',
  'credential.created': 'Added an access item',
  'credential.filled': 'Filled in access details',
  'update.posted': 'Posted an update',
  'update.replied': 'Replied to an update',
  'project.updated': 'Updated project details',
};

const ACTION_ICONS: Record<string, typeof FileStack> = {
  'page.created': FileStack,
  'section.created': FileStack,
  'section.updated': FileStack,
  'file.uploaded': Upload,
  'credential.created': KeyRound,
  'credential.filled': KeyRound,
  'update.posted': MessageSquare,
  'update.replied': MessageSquare,
  'project.updated': Settings2,
};

type ActorFilter = 'ALL' | 'CLIENT' | 'EMPLOYEE';

// Polls like the Leads/Leave-Requests notifications elsewhere in the admin
// dashboard — this feed is meant to be checked passively, not refreshed by hand.
const POLL_MS = 20_000;

export default function ClientActivityPage() {
  const [activities, setActivities] = useState<ActivityRow[] | null>(null);
  const [actorFilter, setActorFilter] = useState<ActorFilter>('ALL');

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch('/api/admin/client-activity');
        const data = await res.json();
        if (!cancelled && data.ok) setActivities(data.activities);
      } catch {
        // retry on next poll tick
      }
    };
    load();
    const interval = setInterval(load, POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  const counts = (activities ?? []).reduce<Record<ActorFilter, number>>(
    (acc, a) => {
      acc[a.actorType] = (acc[a.actorType] ?? 0) + 1;
      return acc;
    },
    { ALL: activities?.length ?? 0, CLIENT: 0, EMPLOYEE: 0 }
  );

  const filtered = (activities ?? []).filter((a) => actorFilter === 'ALL' || a.actorType === actorFilter);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Client Activity</h1>
        <p className="text-sm text-muted-foreground mt-1">What clients and your team are doing across every client portal.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(['ALL', 'CLIENT', 'EMPLOYEE'] as ActorFilter[]).map((f) => (
          <button
            key={f}
            onClick={() => setActorFilter(f)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              actorFilter === f ? 'bg-vare-purple text-white' : 'bg-muted text-muted-foreground hover:bg-muted/70'
            }`}
          >
            {f === 'ALL' ? 'All' : f === 'CLIENT' ? 'Clients' : 'Team'}
            <span className={`ml-1.5 ${actorFilter === f ? 'text-white/70' : 'text-muted-foreground/70'}`}>{counts[f] ?? 0}</span>
          </button>
        ))}
      </div>

      <div className="rounded-xl border bg-background divide-y">
        {!activities ? (
          <p className="text-sm text-muted-foreground text-center py-10">Loading…</p>
        ) : filtered.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-10">No activity yet.</p>
        ) : (
          filtered.map((a) => {
            const Icon = ACTION_ICONS[a.action] ?? FileStack;
            return (
              <div key={a.id} className="p-4 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-muted-foreground flex-shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <p className="text-sm">
                      <span className="font-semibold">{a.actorName}</span>{' '}
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${
                          a.actorType === 'CLIENT'
                            ? 'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400'
                            : 'bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-400'
                        }`}
                      >
                        {a.actorType === 'CLIENT' ? 'Client' : 'Team'}
                      </span>{' '}
                      {ACTION_LABELS[a.action] ?? a.action} for{' '}
                      <Link href={`/admin/clients/${a.client.id}`} className="font-semibold text-vare-purple hover:underline">
                        {a.client.name}
                      </Link>
                    </p>
                    <p className="text-[11px] text-muted-foreground flex-shrink-0">{new Date(a.createdAt).toLocaleString()}</p>
                  </div>
                  {a.detail && <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{a.detail}</p>}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
