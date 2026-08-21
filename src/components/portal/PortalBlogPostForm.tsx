'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Image as ImageIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import BlockEditor from '@/components/admin/BlockEditor/BlockEditor';
import { CategoryMultiSelect } from '@/components/CategoryMultiSelect';
import { emptyBlock, type Block, type HtmlBlock } from '@/lib/blocks/types';
import { sanitizeBlockHtml } from '@/lib/blocks/sanitize';
import { datetimeLocalToIso } from '@/lib/datetimeLocal';

// Adapted from src/components/admin/BlogPostForm.tsx — same shape, but every
// endpoint points at /api/portal/* (role-gated, employee session) instead of
// /api/admin/*. Kept as its own copy rather than parameterizing the admin
// component: this is the only other place it's used, and the surface area
// (redirect target, three different API bases) isn't worth threading
// through half a dozen conditional props for one reuse site.
export interface PortalBlogPostFormValue {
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
  publishedAt: string;
}

interface AuthorOption {
  id: string;
  name: string;
}

export default function PortalBlogPostForm({ initial }: { initial: PortalBlogPostFormValue }) {
  const router = useRouter();
  const [value, setValue] = useState<PortalBlogPostFormValue>(initial);
  const [authors, setAuthors] = useState<AuthorOption[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadingFeatured, setUploadingFeatured] = useState(false);
  const [contentTab, setContentTab] = useState<'content' | 'html'>('content');
  const [htmlDraft, setHtmlDraft] = useState('');

  useEffect(() => {
    fetch('/api/portal/authors')
      .then((r) => r.json())
      .then((d) => {
        if (d.ok) setAuthors(d.authors);
      })
      .catch(() => {});
  }, []);

  const set = <K extends keyof PortalBlogPostFormValue>(key: K, val: PortalBlogPostFormValue[K]) =>
    setValue((v) => ({ ...v, [key]: val }));

  const handleFeaturedUpload = async (file: File) => {
    setUploadingFeatured(true);
    try {
      const form = new FormData();
      form.append('file', file);
      form.append('kind', 'featured');
      const res = await fetch('/api/portal/upload', { method: 'POST', body: form });
      const data = await res.json();
      if (data.ok) set('featuredImage', data.url);
    } finally {
      setUploadingFeatured(false);
    }
  };

  const insertHtmlBlock = () => {
    if (!htmlDraft.trim()) return;
    const block = emptyBlock('html') as HtmlBlock;
    block.html = htmlDraft;
    set('content', [...value.content, block]);
    setHtmlDraft('');
    setContentTab('content');
  };

  const save = async (status: 'DRAFT' | 'PUBLISHED') => {
    if (!value.title.trim()) {
      setError('Title is required.');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const { publishedAt, ...rest } = value;
      const publishedAtIso = datetimeLocalToIso(publishedAt);
      const payload = { ...rest, status, ...(publishedAtIso ? { publishedAt: publishedAtIso } : {}) };
      const url = value.id ? `/api/portal/blogs/${value.id}` : '/api/portal/blogs';
      const method = value.id ? 'PATCH' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const raw = await res.text();
      let data: { ok?: boolean; error?: string } = {};
      try {
        data = raw ? JSON.parse(raw) : {};
      } catch {
        setError(
          `Server rejected the request (${res.status}). This usually means a security/proxy layer in ` +
            `front of the site blocked it, not the app itself — try again, or shorten the content if it persists.`
        );
        return;
      }

      if (!res.ok || !data.ok) {
        setError(data.error || `Failed to save (${res.status}).`);
        return;
      }
      router.push('/portal/blogs');
    } catch {
      setError('Network error — the request never reached the server. Check your connection and try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-5xl space-y-6">
      <Link href="/portal/blogs" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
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
            <div className="flex items-center gap-1 mb-3 border-b">
              <button
                type="button"
                onClick={() => setContentTab('content')}
                className={`px-3 py-1.5 text-xs font-bold uppercase tracking-widest border-b-2 -mb-px transition-colors ${
                  contentTab === 'content'
                    ? 'border-vare-purple text-foreground'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                Content
              </button>
              <button
                type="button"
                onClick={() => setContentTab('html')}
                className={`px-3 py-1.5 text-xs font-bold uppercase tracking-widest border-b-2 -mb-px transition-colors ${
                  contentTab === 'html'
                    ? 'border-vare-purple text-foreground'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                HTML
              </button>
            </div>

            {contentTab === 'content' ? (
              <BlockEditor
                blocks={value.content}
                onChange={(blocks) => set('content', blocks)}
                uploadEndpoint="/api/portal/upload"
              />
            ) : (
              <div className="space-y-2">
                <textarea
                  value={htmlDraft}
                  onChange={(e) => setHtmlDraft(e.target.value)}
                  placeholder="<div>Paste or write raw HTML here…</div>"
                  rows={8}
                  spellCheck={false}
                  className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm font-mono leading-relaxed focus:outline-none focus:ring-1 focus:ring-ring resize-y"
                />
                {htmlDraft.trim() && (
                  <div
                    className="rounded-md border border-dashed border-input px-3 py-2 prose prose-sm dark:prose-invert max-w-none overflow-x-auto"
                    dangerouslySetInnerHTML={{ __html: sanitizeBlockHtml(htmlDraft) }}
                  />
                )}
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10px] text-muted-foreground">
                    Inserts as a new block at the end of Content, formatted with the post's normal typography.
                  </span>
                  <Button type="button" size="sm" onClick={insertHtmlBlock} disabled={!htmlDraft.trim()} className="flex-shrink-0">
                    Insert into content
                  </Button>
                </div>
              </div>
            )}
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
            <div className="space-y-1 pt-1 border-t">
              <label className="text-xs text-muted-foreground">Published date</label>
              <Input
                type="datetime-local"
                value={value.publishedAt}
                onChange={(e) => set('publishedAt', e.target.value)}
                className="text-xs"
              />
              <p className="text-[10px] text-muted-foreground">
                Leave blank to use the moment you publish. Set it to backdate or schedule the displayed date.
              </p>
            </div>
          </div>

          <div className="rounded-xl border bg-background p-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Featured Image</p>
            {value.featuredImage ? (
              // eslint-disable-next-line @next/next/no-img-element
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
              <CategoryMultiSelect value={value.category} onChange={(v) => set('category', v)} categoriesApiUrl="/api/portal/blogs/categories" />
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
