'use client';

import { useEffect, useState } from 'react';
import { Eye, EyeOff, Trash2, Plus, KeyRound } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { SUGGESTED_CREDENTIAL_LABELS } from '@/lib/clientProjectFields';
import { useAccessibleMode, ACCESSIBLE_FIELD_CLASS } from '@/components/AccessibleModeContext';

// The access/credentials checklist — hosting, domain registrar, CRM, APIs,
// or any platform the team needs login access to. Admin curates which items
// are "needed" (isNeeded); the client only ever sees needed items and fills
// in the actual username/password. Real passwords — see
// src/lib/server/crypto.ts for the at-rest encryption this is backed by.

interface CredentialRow {
  id: string;
  label: string;
  isNeeded: boolean;
  username: string | null;
  password: string | null; // decrypted server-side, only ever sent to an authorized viewer
  notes: string | null;
  addedBy: 'ADMIN' | 'CLIENT';
}

export function ClientCredentialsManager({
  apiBase,
  role,
}: {
  apiBase: string;
  role: 'ADMIN' | 'CLIENT' | 'EMPLOYEE';
}) {
  const accessible = useAccessibleMode();
  const [items, setItems] = useState<CredentialRow[] | null>(null);
  const [newLabel, setNewLabel] = useState('');
  const [adding, setAdding] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);

  const load = () => {
    fetch(apiBase).then((r) => r.json()).then((d) => d.ok && setItems(d.credentials));
  };
  useEffect(load, [apiBase]);

  const visibleItems = role === 'CLIENT' ? (items ?? []).filter((i) => i.isNeeded) : items ?? [];
  const existingLabels = new Set((items ?? []).map((i) => i.label.toLowerCase()));

  const handleAdd = async (label: string) => {
    const trimmed = label.trim();
    if (!trimmed) return;
    setAdding(true);
    setAddError(null);
    const body: Record<string, unknown> = role === 'ADMIN' ? { label: trimmed, isNeeded: true } : { label: trimmed };
    const res = await fetch(apiBase, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await res.json();
    setAdding(false);
    if (!data.ok) {
      setAddError(data.error || 'Could not add item.');
      return;
    }
    setNewLabel('');
    load();
  };

  return (
    <div className="space-y-4">
      {role !== 'EMPLOYEE' && (
        <div className={accessible ? 'rounded-xl border-2 border-black dark:border-white bg-background p-5 space-y-3' : 'rounded-xl border bg-background p-5 space-y-3'}>
          <p className={accessible ? 'text-lg font-bold text-black dark:text-white' : 'text-sm font-semibold'}>
            {role === 'ADMIN' ? 'Add a Required Item' : 'Add a Custom Item'}
          </p>
          {role === 'ADMIN' && (
            <div className="flex flex-wrap gap-2">
              {SUGGESTED_CREDENTIAL_LABELS.filter((n) => !existingLabels.has(n.toLowerCase())).map((label) => (
                <button
                  key={label}
                  onClick={() => handleAdd(label)}
                  disabled={adding}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-muted hover:bg-muted/70 disabled:opacity-50"
                >
                  <Plus className="w-3 h-3" /> {label}
                </button>
              ))}
            </div>
          )}
          <div className="flex gap-2">
            <Input value={newLabel} onChange={(e) => setNewLabel(e.target.value)} placeholder="e.g. Shopify Admin" className={accessible ? ACCESSIBLE_FIELD_CLASS : undefined} />
            <Button onClick={() => handleAdd(newLabel)} disabled={adding || !newLabel.trim()}>{adding ? 'Adding…' : 'Add'}</Button>
          </div>
          {addError && <p className={accessible ? 'text-base text-destructive' : 'text-sm text-destructive'}>{addError}</p>}
        </div>
      )}

      {!items ? (
        <p className={accessible ? 'text-lg text-black dark:text-white' : 'text-sm text-muted-foreground'}>Loading…</p>
      ) : visibleItems.length === 0 ? (
        <div className={accessible ? 'rounded-xl border-2 border-black dark:border-white bg-background p-10 text-center' : 'rounded-xl border bg-background p-10 text-center'}>
          <p className={accessible ? 'text-lg text-black dark:text-white' : 'text-sm text-muted-foreground'}>
            {role === 'ADMIN' ? 'No items yet — add what this client needs to provide access for.' : 'Nothing needed from you here yet.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {visibleItems.map((item) => (
            <CredentialCard key={item.id} item={item} apiBase={apiBase} role={role} onChanged={load} />
          ))}
        </div>
      )}
    </div>
  );
}

function CredentialCard({
  item,
  apiBase,
  role,
  onChanged,
}: {
  item: CredentialRow;
  apiBase: string;
  role: 'ADMIN' | 'CLIENT' | 'EMPLOYEE';
  onChanged: () => void;
}) {
  const accessible = useAccessibleMode();
  const [username, setUsername] = useState(item.username ?? '');
  const [password, setPassword] = useState(item.password ?? '');
  const [notes, setNotes] = useState(item.notes ?? '');
  const [showPassword, setShowPassword] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canEditValues = role === 'ADMIN' || role === 'CLIENT';
  const dirty = username !== (item.username ?? '') || password !== (item.password ?? '') || notes !== (item.notes ?? '');

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    const res = await fetch(`${apiBase}/${item.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password, notes }),
    });
    const data = await res.json();
    setSaving(false);
    if (!data.ok) {
      setError(data.error || 'Could not save.');
      return;
    }
    onChanged();
  };

  const handleToggleNeeded = async () => {
    await fetch(`${apiBase}/${item.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isNeeded: !item.isNeeded }),
    });
    onChanged();
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${item.label}"?`)) return;
    await fetch(`${apiBase}/${item.id}`, { method: 'DELETE' });
    onChanged();
  };

  return (
    <div className={accessible ? 'rounded-xl border-2 border-black dark:border-white bg-background p-5 space-y-3' : 'rounded-xl border bg-background p-5 space-y-3'}>
      <div className="flex items-center gap-2">
        <div
          className={
            accessible
              ? 'w-11 h-11 rounded-lg bg-muted border-2 border-black dark:border-white flex items-center justify-center text-black dark:text-white flex-shrink-0'
              : 'w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-muted-foreground flex-shrink-0'
          }
        >
          <KeyRound className={accessible ? 'w-6 h-6' : 'w-4 h-4'} />
        </div>
        <p className={accessible ? 'text-xl font-bold text-black dark:text-white flex-1' : 'text-sm font-semibold flex-1'}>{item.label}</p>
        {role === 'ADMIN' && (
          <label className={accessible ? 'flex items-center gap-1.5 text-sm font-bold text-black dark:text-white cursor-pointer' : 'flex items-center gap-1.5 text-xs text-muted-foreground cursor-pointer'}>
            <input type="checkbox" checked={item.isNeeded} onChange={handleToggleNeeded} className={accessible ? 'w-4 h-4 accent-vare-purple' : 'w-3.5 h-3.5 accent-vare-purple'} />
            Needed
          </label>
        )}
        {(role === 'ADMIN' || (role === 'CLIENT' && item.addedBy === 'CLIENT')) && (
          <button
            onClick={handleDelete}
            className={accessible ? 'p-2 text-black dark:text-white hover:text-destructive flex-shrink-0' : 'p-1 text-muted-foreground hover:text-destructive flex-shrink-0'}
            aria-label="Delete"
          >
            <Trash2 className={accessible ? 'w-5 h-5' : 'w-3.5 h-3.5'} />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className={accessible ? 'text-base font-bold text-black dark:text-white' : 'text-xs text-muted-foreground'}>Username / Email</label>
          {canEditValues ? (
            <Input value={username} onChange={(e) => setUsername(e.target.value)} className={accessible ? ACCESSIBLE_FIELD_CLASS : undefined} />
          ) : (
            <p className={accessible ? 'text-lg text-black dark:text-white' : 'text-sm'}>{item.username || '—'}</p>
          )}
        </div>
        <div className="space-y-1">
          <label className={accessible ? 'text-base font-bold text-black dark:text-white' : 'text-xs text-muted-foreground'}>Password</label>
          {canEditValues ? (
            <div className="relative">
              <Input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={accessible ? `pr-9 ${ACCESSIBLE_FIELD_CLASS}` : 'pr-9'}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                tabIndex={-1}
                className={accessible ? 'absolute inset-y-0 right-0 flex items-center px-2.5 text-black dark:text-white hover:text-vare-purple' : 'absolute inset-y-0 right-0 flex items-center px-2.5 text-muted-foreground hover:text-foreground'}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className={accessible ? 'w-5 h-5' : 'w-3.5 h-3.5'} /> : <Eye className={accessible ? 'w-5 h-5' : 'w-3.5 h-3.5'} />}
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <p className={accessible ? 'text-lg font-mono text-black dark:text-white' : 'text-sm font-mono'}>{item.password ? (showPassword ? item.password : '••••••••') : '—'}</p>
              {item.password && (
                <button
                  onClick={() => setShowPassword((v) => !v)}
                  className={accessible ? 'text-black dark:text-white hover:text-vare-purple' : 'text-muted-foreground hover:text-foreground'}
                  aria-label={showPassword ? 'Hide' : 'Show'}
                >
                  {showPassword ? <EyeOff className={accessible ? 'w-5 h-5' : 'w-3.5 h-3.5'} /> : <Eye className={accessible ? 'w-5 h-5' : 'w-3.5 h-3.5'} />}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="space-y-1">
        <label className={accessible ? 'text-base font-bold text-black dark:text-white' : 'text-xs text-muted-foreground'}>
          Notes {role !== 'CLIENT' ? '(API keys, extra instructions...)' : ''}
        </label>
        {canEditValues ? (
          <Textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} className={accessible ? ACCESSIBLE_FIELD_CLASS : undefined} />
        ) : (
          <p className={accessible ? 'text-lg text-black dark:text-white whitespace-pre-wrap' : 'text-sm text-muted-foreground whitespace-pre-wrap'}>{item.notes || '—'}</p>
        )}
      </div>

      {canEditValues && (
        <>
          <Button size={accessible ? 'default' : 'sm'} onClick={handleSave} disabled={saving || !dirty}>{saving ? 'Saving…' : 'Save'}</Button>
          {error && <p className={accessible ? 'text-base text-destructive' : 'text-sm text-destructive'}>{error}</p>}
        </>
      )}
    </div>
  );
}
