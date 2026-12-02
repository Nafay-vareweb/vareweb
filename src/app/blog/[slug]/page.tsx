import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { getPublishedBlogBySlug, getAllPostSlugs } from '@/lib/blog';
import { getBlogRedirectTarget } from '@/lib/server/blogRedirects';
import BlogPostClient from '@/app/blog/BlogPostClient';
import { jsonLdScript } from '@/lib/jsonLd';
import { BRAND_IMAGES } from '@/lib/brandImages';

// Safety-net refresh once a day. Publishing, editing or deleting a post (or
// author) refreshes affected pages immediately (see blogRevalidate.ts), and a
// failed refresh keeps the last good page.
export const revalidate = 86400;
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
      title: { absolute: 'Post Not Found | Vareweb' },
      description: 'The requested blog post could not be found.',
    };
  }

  const description =
    blog.excerpt || 'Expert insights on web design, development, and digital strategy from Vareweb.';

  return {
    title: blog.title,
    description,
    authors: [{ name: blog.authorName || 'Vareweb Team', url: 'https://vareweb.com' }],
    alternates: {
      canonical: `https://vareweb.com/blogs/${slug}`,
    },
    openGraph: {
      title: blog.title,
      description,
      url: `https://vareweb.com/blogs/${slug}`,
      type: 'article',
      locale: 'en_US',
      siteName: 'Vareweb',
      ...(blog.featuredImage && {
        images: [
          {
            url: blog.featuredImage,
            // Real dimensions when the upload recorded them (they used to be
            // hard-coded to 1200x630 regardless of the actual image).
            ...(blog.featuredImageWidth && blog.featuredImageHeight
              ? { width: blog.featuredImageWidth, height: blog.featuredImageHeight }
              : {}),
            alt: blog.featuredImageAlt || blog.title,
          },
        ],
      }),
      ...(blog.publishedAt && {
        publishedTime: new Date(blog.publishedAt).toISOString(),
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
  if (!blog) {
    // Managed from the dashboard (Blog Posts → Redirects).
    const target = await getBlogRedirectTarget(slug);
    if (target) permanentRedirect(target);
    notFound();
  }

  const blogPostSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: blog.title,
    description: blog.excerpt || '',
    url: `https://vareweb.com/blogs/${slug}`,
    ...(blog.featuredImage && {
      image: {
        '@type': 'ImageObject',
        url: blog.featuredImage,
        ...(blog.featuredImageWidth && blog.featuredImageHeight
          ? { width: blog.featuredImageWidth, height: blog.featuredImageHeight }
          : {}),
        ...(blog.featuredImageAlt && !blog.featuredImageDecorative ? { caption: blog.featuredImageAlt } : {}),
      },
    }),
    ...(blog.publishedAt && {
      datePublished: new Date(blog.publishedAt).toISOString(),
    }),
    ...(blog.updatedAt && {
      dateModified: new Date(blog.updatedAt).toISOString(),
    }),
    author: {
      '@type': 'Person',
      name: blog.authorName || 'Vareweb Team',
      url: 'https://vareweb.com',
    },
    publisher: {
      '@type': 'Organization',
      '@id': 'https://vareweb.com/#organization',
      name: 'Vareweb',
      logo: { '@type': 'ImageObject', url: BRAND_IMAGES.logo },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://vareweb.com/blogs/${slug}`,
    },
    isPartOf: {
      '@type': 'Blog',
      '@id': 'https://vareweb.com/blogs',
      name: 'Vareweb Blog',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vareweb.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://vareweb.com/blogs' },
      { '@type': 'ListItem', position: 3, name: blog.title, item: `https://vareweb.com/blogs/${slug}` },
    ],
  };

  const faqSchema =
    blog.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: blog.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(blogPostSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(faqSchema) }}
        />
      )}
      <BlogPostClient blog={blog} recentBlogs={recentBlogs} />
    </>
  );
}
