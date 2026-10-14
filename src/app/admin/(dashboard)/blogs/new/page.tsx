'use client';

import BlogPostForm from '@/components/admin/BlogPostForm';

export default function NewBlogPostPage() {
  return (
    <BlogPostForm
      initial={{
        title: '',
        slug: '',
        excerpt: '',
        content: [],
        featuredImage: '',
        featuredImageAlt: '',
        featuredImageDecorative: false,
        featuredImageWidth: null,
        featuredImageHeight: null,
        category: '',
        tags: '',
        status: 'DRAFT',
        metaTitle: '',
        metaDescription: '',
        authorId: '',
        publishedAt: '',
      }}
    />
  );
}
