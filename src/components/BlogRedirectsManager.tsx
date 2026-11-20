'use client';

import { useCallback, useEffect, useState } from 'react';
import { AlertTriangle, ArrowRight, Check, ExternalLink, Pencil, Plus, Trash2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Shared by /admin/blogs and /portal/blogs — `apiBase` points at the matching,
// separately-authorized API (…/api/admin/blogs/redirects or …/api/portal/…).

interface RedirectRow {
  id: string;
  fromPath: string;
  toUrl: string;
  createdBy: string | null;
  updatedAt: string;
  health: 'ok' | 'overrides' | 'broken';
  healthNote: string | null;
}

export default function BlogRedirectsManager({ apiBase }: { apiBase: string }) {
  const [rows, setRows] = useState<RedirectRow[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [fromPath, setFromPath] = useState('');
  const [toUrl, setToUrl] = useState('');
  const [adding, setAdding] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [rowError, setRowError] = useState<{ id: string; message: string } | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch(apiBase, { cache: 'no-store' });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not load redirects.');
      setRows(json.redirects);
      setLoadError(null);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Could not load redirects.');
    }
  }, [apiBase]);

  useEffect(() => {
    load();
  }, [load]);

  async function send(url: string, method: string, body?: unknown) {
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    const json = await res.json().catch(() => null);
    if (!res.ok || !json?.ok) throw new Error(json?.error || 'Something went wrong. Please try again.');
    return json;
  }

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdding(true);
    setAddError(null);
    try {
      await send(apiBase, 'POST', { fromPath, toUrl });
      setFromPath('');
      setToUrl('');
      await load();
    } catch (err) {
      setAddError(err instanceof Error ? err.message : 'Could not save the redirect.');
    } finally {
      setAdding(false);
    }
  };

  const saveEdit = async (id: string) => {
    setBusyId(id);
    setRowError(null);
    try {
      await send(`${apiBase}/${id}`, 'PATCH', { toUrl: editValue });
      setEditingId(null);
      await load();
    } catch (err) {
      setRowError({ id, message: err instanceof Error ? err.message : 'Could not save the redirect.' });
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (row: RedirectRow) => {
    if (!window.confirm(`Remove the redirect from ${row.fromPath}? Visitors to that URL will no longer be forwarded.`)) return;
    setBusyId(row.id);
    setRowError(null);
    try {
      await send(`${apiBase}/${row.id}`, 'DELETE');
      await load();
    } catch (err) {
      setRowError({ id: row.id, message: err instanceof Error ? err.message : 'Could not remove the redirect.' });
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground max-w-3xl">
        Send any old URL on the website (a blog post, a service page, a page you removed) to a new page so visitors and
        Google don&apos;t land on a &ldquo;Not found&rdquo; page. Renaming the URL of a published post adds a redirect
        here automatically.
      </p>

      <form onSubmit={add} className="rounded-xl border bg-background p-4 space-y-3">
        <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr_auto] md:items-end">
          <label className="space-y-1.5 text-sm font-medium">
            Old URL (the one to forward)
            <input
              value={fromPath}
              onChange={(e) => setFromPath(e.target.value)}
              placeholder="/services/old-page  or  /blogs/old-post"
              className="w-full h-9 rounded-md border bg-background px-3 text-sm font-normal"
              required
            />
          </label>
          <ArrowRight className="hidden md:block w-4 h-4 mb-2.5 text-muted-foreground" aria-hidden />
          <label className="space-y-1.5 text-sm font-medium">
            Send visitors to
            <input
              value={toUrl}
              onChange={(e) => setToUrl(e.target.value)}
              placeholder="/services/new-page  or  https://…"
              className="w-full h-9 rounded-md border bg-background px-3 text-sm font-normal"
              required
            />
          </label>
          <Button type="submit" disabled={adding}>
            <Plus className="w-4 h-4 mr-1.5" /> {adding ? 'Saving…' : 'Add redirect'}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Paste a full link or a path starting with /. The destination can also be just a post slug. Adding an old URL that already has a redirect updates it. Changes can take up to 15 seconds to reach every page.
        </p>
        {addError && <p className="text-sm text-destructive">{addError}</p>}
      </form>

      {loadError && <p className="text-sm text-destructive">{loadError}</p>}

      <div className="rounded-xl border bg-background overflow-hidden overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="text-left px-4 py-3 font-semibold">Old URL</th>
              <th className="text-left px-4 py-3 font-semibold">Redirects to</th>
              <th className="text-left px-4 py-3 font-semibold">Updated</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows?.map((row) => {
              const editing = editingId === row.id;
              const busy = busyId === row.id;
              return (
                <tr key={row.id} className="align-top hover:bg-muted/30">
                  <td className="px-4 py-3 font-mono text-xs break-all">{row.fromPath}</td>
                  <td className="px-4 py-3">
                    {editing ? (
                      <input
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') saveEdit(row.id);
                          if (e.key === 'Escape') setEditingId(null);
                        }}
                        autoFocus
                        className="w-full h-8 rounded-md border bg-background px-2 text-xs font-mono"
                        aria-label={`New destination for ${row.fromPath}`}
                      />
                    ) : (
                      <span className="font-mono text-xs break-all">{row.toUrl}</span>
                    )}
                    {row.health !== 'ok' && row.healthNote && (
                      <p className="text-xs text-amber-700 mt-1 flex items-start gap-1">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-px" aria-hidden />
                        {row.healthNote}
                      </p>
                    )}
                    {rowError?.id === row.id && <p className="text-xs text-destructive mt-1">{rowError.message}</p>}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                    {new Date(row.updatedAt).toLocaleDateString()}
                    {row.createdBy && <span className="block text-[11px]">by {row.createdBy}</span>}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      {editing ? (
                        <>
                          <button
                            onClick={() => saveEdit(row.id)}
                            disabled={busy}
                            className="p-1.5 rounded hover:bg-muted text-emerald-600 disabled:opacity-40"
                            aria-label="Save"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            disabled={busy}
                            className="p-1.5 rounded hover:bg-muted text-muted-foreground"
                            aria-label="Cancel"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </>
                      ) : (
                        <>
                          <a
                            href={row.fromPath}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1.5 rounded hover:bg-muted text-muted-foreground"
                            aria-label="Test this redirect"
                            title="Test this redirect"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                          <button
                            onClick={() => {
                              setEditingId(row.id);
                              setEditValue(row.toUrl);
                              setRowError(null);
                            }}
                            className="p-1.5 rounded hover:bg-muted text-muted-foreground"
                            aria-label="Change destination"
                            title="Change destination"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => remove(row)}
                            disabled={busy}
                            className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-destructive disabled:opacity-40"
                            aria-label="Remove redirect"
                            title="Remove redirect"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {rows && rows.length === 0 && <p className="text-center text-sm text-muted-foreground py-10">No redirects yet.</p>}
        {!rows && !loadError && <p className="text-center text-sm text-muted-foreground py-10">Loading…</p>}
      </div>
    </div>
  );
}
