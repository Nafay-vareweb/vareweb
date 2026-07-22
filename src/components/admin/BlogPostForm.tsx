'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Image as ImageIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import BlockEditor from '@/components/admin/BlockEditor/BlockEditor';
import type { Block } from '@/lib/blocks/types';

export interface BlogPostFormValue {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: Block[];
  featuredImage: string;
  category: string;
  tags: string;
  status: 'DRAFT' | 'PUBLISHED';
  metaTitle: string;
  metaDescription: string;
  authorId: string;
}

interface AuthorOption {
  id: string;
  name: string;
}

export default function BlogPostForm({ initial }: { initial: BlogPostFormValue }) {
  const router = useRouter();
  const [value, setValue] = useState<BlogPostFormValue>(initial);
  const [authors, setAuthors] = useState<AuthorOption[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadingFeatured, setUploadingFeatured] = useState(false);

  useEffect(() => {
    fetch('/api/admin/authors')
      .then((r) => r.json())
      .then((d) => {
        if (d.ok) setAuthors(d.authors);
      })
      .catch(() => {});
  }, []);

  const set = <K extends keyof BlogPostFormValue>(key: K, val: BlogPostFormValue[K]) =>
    setValue((v) => ({ ...v, [key]: val }));

  const handleFeaturedUpload = async (file: File) => {
    setUploadingFeatured(true);
    try {
      const form = new FormData();
      form.append('file', file);
      form.append('kind', 'featured');
      const res = await fetch('/api/admin/upload', { method: 'POST', body: form });
      const data = await res.json();
      if (data.ok) set('featuredImage', data.url);
    } finally {
      setUploadingFeatured(false);
    }
  };

  const save = async (status: 'DRAFT' | 'PUBLISHED') => {
    if (!value.title.trim()) {
      setError('Title is required.');
      return;
    }
    setSaving(true);
    setError(null);
    const payload = { ...value, status };
    const url = value.id ? `/api/admin/blogs/${value.id}` : '/api/admin/blogs';
    const method = value.id ? 'PATCH' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    setSaving(false);
    if (!data.ok) {
      setError(data.error || 'Failed to save.');
      return;
    }
    router.push('/admin/blogs');
  };

  return (
    <div className="max-w-5xl space-y-6">
      <Link href="/admin/blogs" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Blog Posts
      </Link>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-start">
        <div className="space-y-4 min-w-0">
          <Input
            value={value.title}
            onChange={(e) => set('title', e.target.value)}
            placeholder="Post title"
            className="text-xl font-bold h-12"
          />
          <Textarea
            value={value.excerpt}
            onChange={(e) => set('excerpt', e.target.value)}
            placeholder="Short excerpt shown in listings and search results"
            rows={2}
          />
          <div className="rounded-xl border bg-background p-4">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Content</p>
            <BlockEditor blocks={value.content} onChange={(blocks) => set('content', blocks)} />
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border bg-background p-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Publish</p>
            <div className="flex gap-2">
              <Button type="button" variant="outline" className="flex-1" disabled={saving} onClick={() => save('DRAFT')}>
                Save Draft
              </Button>
              <Button type="button" className="flex-1" disabled={saving} onClick={() => save('PUBLISHED')}>
                {value.status === 'PUBLISHED' ? 'Update' : 'Publish'}
              </Button>
            </div>
            {value.status === 'PUBLISHED' && value.slug && (
              <Link href={`/blogs/${value.slug}`} target="_blank" className="block text-xs text-vare-purple hover:underline">
                View live post →
              </Link>
            )}
          </div>

          <div className="rounded-xl border bg-background p-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Featured Image</p>
            {value.featuredImage ? (
              <img src={value.featuredImage} alt="" className="w-full h-32 object-cover rounded-lg border" />
            ) : (
              <div className="w-full h-32 rounded-lg border-2 border-dashed flex items-center justify-center text-muted-foreground">
                <ImageIcon className="w-6 h-6" />
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              disabled={uploadingFeatured}
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFeaturedUpload(f);
                e.target.value = '';
              }}
              className="text-xs"
            />
          </div>

          <div className="rounded-xl border bg-background p-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Details</p>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Slug</label>
              <Input
                value={value.slug}
                onChange={(e) => set('slug', e.target.value)}
                placeholder="auto-generated-from-title"
                className="text-xs"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Category</label>
              <Input value={value.category} onChange={(e) => set('category', e.target.value)} className="text-xs" />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Tags (comma separated)</label>
              <Input value={value.tags} onChange={(e) => set('tags', e.target.value)} className="text-xs" />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Author</label>
              <select
                value={value.authorId}
                onChange={(e) => set('authorId', e.target.value)}
                className="w-full h-9 rounded-md border border-input bg-transparent px-3 text-xs"
              >
                <option value="">— No author —</option>
                {authors.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="rounded-xl border bg-background p-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">SEO</p>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Meta title</label>
              <Input value={value.metaTitle} onChange={(e) => set('metaTitle', e.target.value)} className="text-xs" />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Meta description</label>
              <Textarea
                value={value.metaDescription}
                onChange={(e) => set('metaDescription', e.target.value)}
                rows={3}
                className="text-xs"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
