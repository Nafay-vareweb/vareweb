'use client';

import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  MinusCircle,
  UserPlus,
  UserCog,
  UserX,
  Trash2,
  Wallet,
  Megaphone,
  Users,
  History,
  Mail,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ActivityEntry {
  id: string;
  actorType: string;
  actorName: string;
  action: string;
  targetType: string | null;
  detail: Record<string, unknown> | null;
  createdAt: string;
}

const ACTION_META: Record<string, { label: string; icon: typeof History }> = {
  'leave.approved': { label: 'approved a leave request', icon: CheckCircle2 },
  'leave.rejected': { label: 'rejected a leave request', icon: XCircle },
  'attendance.resumed': { label: 'resumed a check-in', icon: RotateCcw },
  'attendance.deduction_applied': { label: 'applied an attendance deduction', icon: MinusCircle },
  'employee.created': { label: 'created an employee', icon: UserPlus },
  'employee.updated': { label: 'updated an employee', icon: UserCog },
  'employee.terminated': { label: 'terminated an employee', icon: UserX },
  'employee.roles_changed': { label: "changed an employee's roles", icon: UserCog },
  'employee.deleted': { label: 'deleted an employee', icon: Trash2 },
  'employee.bulk_imported': { label: 'bulk-imported employees', icon: Users },
  'payroll.generated': { label: 'generated payroll', icon: Wallet },
  'payroll.edited': { label: 'edited a payroll sheet', icon: Wallet },
  'payroll.finalized': { label: 'finalized a payroll sheet', icon: Wallet },
  'announcement.created': { label: 'posted an announcement', icon: Megaphone },
  'announcement.deleted': { label: 'deleted an announcement', icon: Trash2 },
  'email_template.updated': { label: 'edited a confirmation email', icon: Mail },
  'email_template.enabled': { label: 'turned on a confirmation email', icon: Mail },
  'email_template.disabled': { label: 'turned off a confirmation email', icon: Mail },
  'email_template.reset': { label: 'reset a confirmation email to default', icon: Mail },
};

function describe(entry: ActivityEntry): string {
  const meta = ACTION_META[entry.action];
  if (!meta) return entry.action;
  const detailBits: string[] = [];
  if (entry.detail?.name) detailBits.push(String(entry.detail.name));
  if (entry.detail?.title) detailBits.push(String(entry.detail.title));
  if (entry.detail?.count) detailBits.push(`${entry.detail.count} record(s)`);
  return detailBits.length > 0 ? `${meta.label} — ${detailBits.join(', ')}` : meta.label;
}

const FILTERS = ['ALL', ...Object.keys(ACTION_META)];

export default function AdminActivityPage() {
  const [entries, setEntries] = useState<ActivityEntry[] | null>(null);
  const [filter, setFilter] = useState('ALL');
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [clearing, setClearing] = useState(false);

  const load = (action: string = filter) => {
    const qs = action === 'ALL' ? '' : `?action=${action}`;
    fetch(`/api/admin/hr/activity${qs}`)
      .then((r) => r.json())
      .then((data) => setEntries(data.ok ? data.entries : []));
  };

  useEffect(() => {
    load();
  }, []);

  const changeFilter = (action: string) => {
    setFilter(action);
    load(action);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this activity entry? This can\'t be undone.')) return;
    setDeletingId(id);
    await fetch(`/api/admin/hr/activity/${id}`, { method: 'DELETE' });
    setEntries((prev) => prev?.filter((e) => e.id !== id) ?? null);
    setDeletingId(null);
  };

  const handleClearAll = async () => {
    const scope = filter === 'ALL' ? 'all activity' : `all "${ACTION_META[filter]?.label ?? filter}" activity`;
    if (!window.confirm(`Clear ${scope}? This can't be undone.`)) return;
    setClearing(true);
    const qs = filter === 'ALL' ? '' : `?action=${filter}`;
    await fetch(`/api/admin/hr/activity${qs}`, { method: 'DELETE' });
    setClearing(false);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Activity</h1>
          <p className="text-sm text-muted-foreground mt-1">Who did what — leave decisions, attendance corrections, employee and payroll changes.</p>
        </div>
        {entries && entries.length > 0 && (
          <Button variant="outline" size="sm" onClick={handleClearAll} disabled={clearing} className="flex-shrink-0">
            {clearing ? 'Clearing…' : filter === 'ALL' ? 'Clear All' : 'Clear Filtered'}
          </Button>
        )}
      </div>

      <div className="flex items-center gap-1 border-b overflow-x-auto">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => changeFilter(f)}
            className={`px-3 py-2 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap ${
              filter === f ? 'border-vare-purple text-vare-purple' : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            {f === 'ALL' ? 'All' : ACTION_META[f]?.label ?? f}
          </button>
        ))}
      </div>

      <div className="rounded-xl border bg-background divide-y">
        {!entries ? (
          <p className="text-center text-sm text-muted-foreground py-10">Loading…</p>
        ) : entries.length === 0 ? (
          <p className="text-center text-sm text-muted-foreground py-10">No activity yet.</p>
        ) : (
          entries.map((entry) => {
            const Icon = ACTION_META[entry.action]?.icon ?? History;
            return (
              <div key={entry.id} className="p-4 flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-vare-purple/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-vare-purple" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm">
                    <span className="font-medium">{entry.actorName}</span> {describe(entry)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{new Date(entry.createdAt).toLocaleString()}</p>
                </div>
                <button
                  onClick={() => handleDelete(entry.id)}
                  disabled={deletingId === entry.id}
                  className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-destructive disabled:opacity-40 flex-shrink-0"
                  aria-label="Delete entry"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
