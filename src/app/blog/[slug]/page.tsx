import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPublishedBlogBySlug } from '@/lib/blog';
import { getAllPostSlugs } from '@/lib/wordpress';
import BlogPostClient from '@/app/blog/BlogPostClient';

export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { blog } = await getPublishedBlogBySlug(slug);

  if (!blog) {
    return {
      title: 'Post Not Found | VareWeb',
      description: 'The requested blog post could not be found.',
    };
  }

  const description =
    blog.excerpt || 'Expert insights on web design, development, and digital strategy from VareWeb.';

  return {
    title: blog.title,
    description,
    authors: [{ name: (blog as any).authorName || 'VareWeb Team', url: 'https://vareweb.com' }],
    alternates: {
      canonical: `https://vareweb.com/blog/${slug}`,
    },
    openGraph: {
      title: blog.title,
      description,
      url: `https://vareweb.com/blog/${slug}`,
      type: 'article',
      locale: 'en_US',
      siteName: 'VareWeb',
      ...(blog.featuredImage && {
        images: [{ url: blog.featuredImage, width: 1200, height: 630, alt: blog.title }],
      }),
      ...((blog as any).publishedAt && {
        publishedTime: new Date((blog as any).publishedAt).toISOString(),
      }),
    },
    twitter: {
      card: 'summary_large_image',
      title: blog.title,
      description,
      ...(blog.featuredImage && { images: [blog.featuredImage] }),
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { blog, recentBlogs } = await getPublishedBlogBySlug(slug);
  if (!blog) notFound();

  const blogPostSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: blog.title,
    description: blog.excerpt || '',
    url: `https://vareweb.com/blog/${slug}`,
    ...(blog.featuredImage && {
      image: { '@type': 'ImageObject', url: blog.featuredImage },
    }),
    ...((blog as any).publishedAt && {
      datePublished: new Date((blog as any).publishedAt).toISOString(),
    }),
    ...((blog as any).updatedAt && {
      dateModified: new Date((blog as any).updatedAt).toISOString(),
    }),
    author: {
      '@type': 'Person',
      name: (blog as any).authorName || 'VareWeb Team',
      url: 'https://vareweb.com',
    },
    publisher: {
      '@type': 'Organization',
      '@id': 'https://vareweb.com/#organization',
      name: 'VareWeb',
      logo: { '@type': 'ImageObject', url: 'https://vareweb.com/logo.png' },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://vareweb.com/blog/${slug}`,
    },
    isPartOf: {
      '@type': 'Blog',
      '@id': 'https://vareweb.com/blog',
      name: 'VareWeb Blog',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vareweb.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://vareweb.com/blog' },
      { '@type': 'ListItem', position: 3, name: blog.title, item: `https://vareweb.com/blog/${slug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <BlogPostClient blog={blog} recentBlogs={recentBlogs} />
    </>
  );
}
