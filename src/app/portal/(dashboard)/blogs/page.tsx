'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Pencil, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import BlogRedirectsManager from '@/components/BlogRedirectsManager';

interface PostRow {
  id: string;
  title: string;
  slug: string;
  status: 'DRAFT' | 'PUBLISHED';
  updatedAt: string;
  author: { id: string; name: string } | null;
}

type StatusFilter = 'ALL' | 'PUBLISHED' | 'DRAFT';

export default function PortalBlogsListPage() {
  const [view, setView] = useState<'posts' | 'redirects'>('posts');
  const [posts, setPosts] = useState<PostRow[] | null>(null);
  const [forbidden, setForbidden] = useState(false);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');

  const load = async (status: StatusFilter = statusFilter) => {
    const qs = status === 'ALL' ? '' : `?status=${status}`;
    const res = await fetch(`/api/portal/blogs${qs}`);
    if (res.status === 403) {
      setForbidden(true);
      return;
    }
    const data = await res.json();
    setPosts(data.ok ? data.posts : []);
  };

  useEffect(() => {
    load();
  }, []);

  const changeFilter = (status: StatusFilter) => {
    setStatusFilter(status);
    load(status);
  };

  if (forbidden) {
    return <p className="text-sm text-muted-foreground">You don&apos;t have access to Blog Posts.</p>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Blog Posts</h1>
          <p className="text-sm text-muted-foreground mt-1">{posts?.length ?? '—'} posts</p>
        </div>
        <Button asChild>
          <Link href="/portal/blogs/new">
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
        <BlogRedirectsManager apiBase="/api/portal/blogs/redirects" />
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

      <div className="rounded-xl border bg-background overflow-hidden overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="text-left px-4 py-3 font-semibold">Title</th>
              <th className="text-left px-4 py-3 font-semibold">Author</th>
              <th className="text-left px-4 py-3 font-semibold">Status</th>
              <th className="text-left px-4 py-3 font-semibold">Updated</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y">
            {posts?.map((post) => (
              <tr key={post.id} className="hover:bg-muted/30">
                <td className="px-4 py-3 font-medium">{post.title}</td>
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
                    <Link href={`/portal/blogs/${post.id}/edit`} className="p-1.5 rounded hover:bg-muted text-muted-foreground" aria-label="Edit">
                      <Pencil className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {posts?.length === 0 && <p className="text-center text-sm text-muted-foreground py-10">No posts yet.</p>}
      </div>
        </>
      )}
    </div>
  );
}
