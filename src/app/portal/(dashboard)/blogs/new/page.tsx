'use client';

import PortalBlogPostForm from '@/components/portal/PortalBlogPostForm';

export default function NewPortalBlogPostPage() {
  return (
    <PortalBlogPostForm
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
