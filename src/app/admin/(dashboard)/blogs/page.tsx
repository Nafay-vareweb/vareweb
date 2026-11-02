'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Plus, Pencil, Trash2, ExternalLink, Copy, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import BlogRedirectsManager from '@/components/BlogRedirectsManager';

interface PostRow {
  id: string;
  title: string;
  slug: string;
  status: 'DRAFT' | 'PUBLISHED';
  category: string | null;
  updatedAt: string;
  author: { id: string; name: string } | null;
}

interface AuthorOption {
  id: string;
  name: string;
}

type StatusFilter = 'ALL' | 'PUBLISHED' | 'DRAFT';

// Bulk actions reuse the existing single-post PATCH/DELETE routes (already
// validated, already revalidate the right paths) instead of a dedicated
// bulk endpoint — simpler and no new backend surface for what's realistically
// a few dozen posts at a time, not thousands.
async function patchPost(id: string, body: Record<string, unknown>) {
  return fetch(`/api/admin/blogs/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

export default function BlogsListPage() {
  const router = useRouter();
  const [view, setView] = useState<'posts' | 'redirects'>('posts');
  const [posts, setPosts] = useState<PostRow[] | null>(null);
  const [authors, setAuthors] = useState<AuthorOption[]>([]);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [duplicatingId, setDuplicatingId] = useState<string | null>(null);
  const [bulkBusy, setBulkBusy] = useState(false);
  const [bulkError, setBulkError] = useState<string | null>(null);
  const [bulkAuthorId, setBulkAuthorId] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<Set<string>>(new Set());
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [authorFilterId, setAuthorFilterId] = useState('');
  const headerCheckboxRef = useRef<HTMLInputElement>(null);
  const categoryDropdownRef = useRef<HTMLDivElement>(null);

  const load = (status: StatusFilter = statusFilter) => {
    const qs = status === 'ALL' ? '' : `?status=${status}`;
    fetch(`/api/admin/blogs${qs}`)
      .then((res) => res.json())
      .then((data) => setPosts(data.ok ? data.posts : []));
  };

  useEffect(() => {
    load();
    fetch('/api/admin/authors')
      .then((r) => r.json())
      .then((d) => {
        if (d.ok) setAuthors(d.authors);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!headerCheckboxRef.current || !posts) return;
    const selectedOnPage = visiblePosts.filter((p) => selectedIds.has(p.id)).length;
    headerCheckboxRef.current.indeterminate = selectedOnPage > 0 && selectedOnPage < visiblePosts.length;
  }, [selectedIds, posts, categoryFilter, authorFilterId]);

  useEffect(() => {
    if (!categoryDropdownOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(e.target as Node)) setCategoryDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [categoryDropdownOpen]);

  // Category/author counts are computed from whatever `posts` currently
  // holds (i.e. within the active status filter) — same "counts reflect the
  // current view" approach as the status tabs' own counts.
  const categoryCounts = (posts ?? []).reduce<Record<string, number>>((acc, p) => {
    (p.category ?? '')
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean)
      .forEach((c) => {
        acc[c] = (acc[c] ?? 0) + 1;
      });
    return acc;
  }, {});
  const allCategories = Object.keys(categoryCounts).sort((a, b) => a.localeCompare(b));

  const authorCounts = (posts ?? []).reduce<Record<string, number>>((acc, p) => {
    const key = p.author?.id ?? '__none__';
    acc[key] = (acc[key] ?? 0) + 1;
    return acc;
  }, {});

  const toggleCategoryFilter = (category: string) => {
    setCategoryFilter((prev) => {
      const next = new Set(prev);
      if (next.has(category)) next.delete(category);
      else next.add(category);
      return next;
    });
  };

  const visiblePosts = (posts ?? []).filter((p) => {
    if (authorFilterId && (p.author?.id ?? '__none__') !== authorFilterId) return false;
    if (categoryFilter.size > 0) {
      const postCategories = (p.category ?? '').split(',').map((c) => c.trim());
      if (![...categoryFilter].some((c) => postCategories.includes(c))) return false;
    }
    return true;
  });

  const changeFilter = (status: StatusFilter) => {
    setStatusFilter(status);
    setSelectedIds(new Set());
    setBulkError(null);
    load(status);
  };

  const toggleOne = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (visiblePosts.length === 0) return;
    const allSelected = visiblePosts.every((p) => selectedIds.has(p.id));
    setSelectedIds(allSelected ? new Set() : new Set(visiblePosts.map((p) => p.id)));
  };

  const clearSelection = () => {
    setSelectedIds(new Set());
    setBulkError(null);
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Delete "${title}"? This can't be undone.`)) return;
    await fetch(`/api/admin/blogs/${id}`, { method: 'DELETE' });
    load();
  };

  const handleDuplicate = async (id: string) => {
    setDuplicatingId(id);
    try {
      const res = await fetch(`/api/admin/blogs/${id}/duplicate`, { method: 'POST' });
      const data = await res.json();
      if (data.ok) {
        router.push(`/admin/blogs/${data.post.id}/edit`);
      } else {
        window.alert(data.error || 'Failed to duplicate post.');
        setDuplicatingId(null);
      }
    } catch {
      window.alert('Failed to duplicate post.');
      setDuplicatingId(null);
    }
  };

  const runBulk = async (requests: (id: string) => Promise<Response>) => {
    setBulkBusy(true);
    setBulkError(null);
    try {
      const ids = Array.from(selectedIds);
      const results = await Promise.allSettled(ids.map(requests));
      const failed = results.filter((r) => r.status === 'rejected' || (r.status === 'fulfilled' && !r.value.ok)).length;
      if (failed > 0) {
        setBulkError(`${failed} of ${ids.length} post${ids.length === 1 ? '' : 's'} failed to update.`);
      }
      setSelectedIds(new Set());
      load();
    } finally {
      setBulkBusy(false);
    }
  };

  const bulkPublish = () => runBulk((id) => patchPost(id, { status: 'PUBLISHED' }));
  const bulkDraft = () => runBulk((id) => patchPost(id, { status: 'DRAFT' }));
  const bulkChangeAuthor = () => runBulk((id) => patchPost(id, { authorId: bulkAuthorId || null }));

  const bulkDelete = async () => {
    const count = selectedIds.size;
    if (!window.confirm(`Delete ${count} post${count === 1 ? '' : 's'}? This can't be undone.`)) return;
    await runBulk((id) => fetch(`/api/admin/blogs/${id}`, { method: 'DELETE' }));
  };

  const allOnPageSelected = visiblePosts.length > 0 && visiblePosts.every((p) => selectedIds.has(p.id));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Blog Posts</h1>
          <p className="text-sm text-muted-foreground mt-1">{posts?.length ?? '—'} posts</p>
        </div>
        <Button asChild>
          <Link href="/admin/blogs/new">
            <Plus className="w-4 h-4 mr-1.5" /> New Post
          </Link>
        </Button>
      </div>

      <div className="flex items-center gap-1 border-b">
        {(['posts', 'redirects'] as const).map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`px-3 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${
              view === v
                ? 'border-vare-purple text-vare-purple'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            {v === 'posts' ? 'Posts' : 'Redirects'}
          </button>
        ))}
      </div>

      {view === 'redirects' ? (
        <BlogRedirectsManager apiBase="/api/admin/blogs/redirects" />
      ) : (
        <>
      <div className="flex items-center gap-1 border-b">
        {(['ALL', 'PUBLISHED', 'DRAFT'] as StatusFilter[]).map((f) => (
          <button
            key={f}
            onClick={() => changeFilter(f)}
            className={`px-3 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${
              statusFilter === f
                ? 'border-vare-purple text-vare-purple'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            {f === 'ALL' ? 'All' : f === 'PUBLISHED' ? 'Published' : 'Drafts'}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative" ref={categoryDropdownRef}>
          <button
            type="button"
            onClick={() => setCategoryDropdownOpen((v) => !v)}
            className="h-8 px-3 rounded-md border bg-background text-sm flex items-center gap-1.5"
          >
            {categoryFilter.size === 0 ? 'Category' : `Category (${categoryFilter.size})`}
            <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
          </button>
          {categoryDropdownOpen && (
            <div className="absolute z-20 mt-1 w-56 rounded-md border bg-background shadow-lg p-2 space-y-1 max-h-64 overflow-y-auto">
              {allCategories.length === 0 ? (
                <p className="text-xs text-muted-foreground px-1.5 py-1">No categories yet.</p>
              ) : (
                allCategories.map((c) => (
                  <label key={c} className="flex items-center justify-between gap-2 px-1.5 py-1 rounded hover:bg-muted cursor-pointer text-xs">
                    <span className="flex items-center gap-2">
                      <input type="checkbox" checked={categoryFilter.has(c)} onChange={() => toggleCategoryFilter(c)} className="w-3.5 h-3.5 rounded accent-vare-purple" />
                      {c}
                    </span>
                    <span className="text-muted-foreground">{categoryCounts[c]}</span>
                  </label>
                ))
              )}
              {categoryFilter.size > 0 && (
                <button type="button" onClick={() => setCategoryFilter(new Set())} className="w-full text-left text-xs text-muted-foreground hover:text-foreground px-1.5 pt-1.5 border-t">
                  Clear
                </button>
              )}
            </div>
          )}
        </div>

        <select
          value={authorFilterId}
          onChange={(e) => setAuthorFilterId(e.target.value)}
          className="h-8 text-sm rounded-md border bg-background px-2"
        >
          <option value="">All authors ({posts?.length ?? 0})</option>
          {authors.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name} ({authorCounts[a.id] ?? 0})
            </option>
          ))}
          {authorCounts.__none__ > 0 && <option value="__none__">No author ({authorCounts.__none__})</option>}
        </select>
      </div>

      {selectedIds.size > 0 && (
        <div className="rounded-xl border bg-muted/40 p-3 flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium px-2">{selectedIds.size} selected</span>
          <select
            value={bulkAuthorId}
            onChange={(e) => setBulkAuthorId(e.target.value)}
            disabled={bulkBusy}
            className="h-8 text-sm rounded-md border bg-background px-2"
          >
            <option value="">— No author —</option>
            {authors.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
          <Button size="sm" variant="outline" disabled={bulkBusy} onClick={bulkChangeAuthor}>
            Set author
          </Button>
          <Button size="sm" variant="outline" disabled={bulkBusy} onClick={bulkPublish}>
            Publish
          </Button>
          <Button size="sm" variant="outline" disabled={bulkBusy} onClick={bulkDraft}>
            Move to draft
          </Button>
          <Button size="sm" variant="outline" disabled={bulkBusy} onClick={bulkDelete} className="text-destructive hover:text-destructive">
            Delete
          </Button>
          {bulkBusy && <span className="text-xs text-muted-foreground">Applying…</span>}
          <button onClick={clearSelection} disabled={bulkBusy} className="ml-auto p-1.5 rounded hover:bg-muted text-muted-foreground" aria-label="Clear selection">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
      {bulkError && <p className="text-sm text-destructive">{bulkError}</p>}

      <div className="rounded-xl border bg-background overflow-hidden overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3 w-10">
                <input
                  ref={headerCheckboxRef}
                  type="checkbox"
                  checked={allOnPageSelected}
                  onChange={toggleAll}
                  aria-label="Select all"
                  className="rounded border-input"
                />
              </th>
              <th className="text-left px-4 py-3 font-semibold">Title</th>
              <th className="text-left px-4 py-3 font-semibold">Category</th>
              <th className="text-left px-4 py-3 font-semibold">Author</th>
              <th className="text-left px-4 py-3 font-semibold">Status</th>
              <th className="text-left px-4 py-3 font-semibold">Updated</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y">
            {visiblePosts.map((post) => (
              <tr key={post.id} className={`hover:bg-muted/30 ${selectedIds.has(post.id) ? 'bg-vare-purple/[0.03]' : ''}`}>
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selectedIds.has(post.id)}
                    onChange={() => toggleOne(post.id)}
                    aria-label={`Select ${post.title}`}
                    className="rounded border-input"
                  />
                </td>
                <td className="px-4 py-3 font-medium">{post.title}</td>
                <td className="px-4 py-3 text-muted-foreground">
                  <div className="flex flex-wrap gap-1">
                    {(post.category ?? '')
                      .split(',')
                      .map((c) => c.trim())
                      .filter(Boolean)
                      .map((c) => (
                        <span key={c} className="px-1.5 py-0.5 rounded bg-muted text-[11px]">{c}</span>
                      ))}
                    {!post.category && '—'}
                  </div>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{post.author?.name ?? '—'}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                      post.status === 'PUBLISHED' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {post.status === 'PUBLISHED' ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{new Date(post.updatedAt).toLocaleDateString()}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    {post.status === 'PUBLISHED' && (
                      <Link
                        href={`/blogs/${post.slug}`}
                        target="_blank"
                        className="p-1.5 rounded hover:bg-muted text-muted-foreground"
                        aria-label="View"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                    )}
                    <Link href={`/admin/blogs/${post.id}/edit`} className="p-1.5 rounded hover:bg-muted text-muted-foreground" aria-label="Edit">
                      <Pencil className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      onClick={() => handleDuplicate(post.id)}
                      disabled={duplicatingId === post.id}
                      className="p-1.5 rounded hover:bg-muted text-muted-foreground disabled:opacity-40"
                      aria-label="Duplicate"
                      title="Duplicate"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(post.id, post.title)}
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
        {posts && posts.length === 0 && <p className="text-center text-sm text-muted-foreground py-10">No posts yet.</p>}
        {posts && posts.length > 0 && visiblePosts.length === 0 && (
          <p className="text-center text-sm text-muted-foreground py-10">No posts match the selected filters.</p>
        )}
      </div>
        </>
      )}
    </div>
  );
}
