'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import BlogPostForm, { type BlogPostFormValue } from '@/components/admin/BlogPostForm';
import { isoToDatetimeLocal } from '@/lib/datetimeLocal';

export default function EditBlogPostPage() {
  const params = useParams<{ id: string }>();
  const [value, setValue] = useState<BlogPostFormValue | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    fetch(`/api/admin/blogs/${params.id}`)
      .then(async (res) => {
        const data = await res.json();
        if (!data.ok) {
          setNotFound(true);
          return;
        }
        const p = data.post;
        setValue({
          id: p.id,
          title: p.title,
          slug: p.slug,
          excerpt: p.excerpt ?? '',
          content: Array.isArray(p.content) ? p.content : [],
          featuredImage: p.featuredImage ?? '',
          featuredImageAlt: p.featuredImageAlt ?? '',
          featuredImageDecorative: Boolean(p.featuredImageDecorative),
          featuredImageWidth: p.featuredImageWidth ?? null,
          featuredImageHeight: p.featuredImageHeight ?? null,
          category: p.category ?? '',
          tags: p.tags ?? '',
          status: p.status,
          metaTitle: p.metaTitle ?? '',
          metaDescription: p.metaDescription ?? '',
          authorId: p.authorId ?? '',
          publishedAt: isoToDatetimeLocal(p.publishedAt),
        });
      })
      .catch(() => setNotFound(true));
  }, [params.id]);

  if (notFound) return <p className="text-sm text-muted-foreground">Post not found.</p>;
  if (!value) return <p className="text-sm text-muted-foreground">Loading…</p>;
  return <BlogPostForm initial={value} />;
}
