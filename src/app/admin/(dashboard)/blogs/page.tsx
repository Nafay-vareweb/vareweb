'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Plus, Pencil, Trash2, ExternalLink, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PostRow {
  id: string;
  title: string;
  slug: string;
  status: 'DRAFT' | 'PUBLISHED';
  updatedAt: string;
  author: { id: string; name: string } | null;
}

export default function BlogsListPage() {
  const router = useRouter();
  const [posts, setPosts] = useState<PostRow[] | null>(null);
  const [duplicatingId, setDuplicatingId] = useState<string | null>(null);

  const load = () => {
    fetch('/api/admin/blogs')
      .then((res) => res.json())
      .then((data) => setPosts(data.ok ? data.posts : []));
  };

  useEffect(() => {
    load();
  }, []);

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
        {posts?.length === 0 && <p className="text-center text-sm text-muted-foreground py-10">No posts yet.</p>}
      </div>
    </div>
  );
}
