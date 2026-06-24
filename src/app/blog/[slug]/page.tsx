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

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { blog } = await getPublishedBlogBySlug(slug);

  if (!blog) {
    return { title: 'Post Not Found | VareWeb', description: 'The requested blog post could not be found.' };
  }

  return {
    title: blog.title,
    description: blog.excerpt || 'Expert insights on web design, development, and digital strategy from VareWeb.',
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      type: 'article',
      ...(blog.featuredImage && { images: [{ url: blog.featuredImage }] }),
    },
    twitter: {
      card: 'summary_large_image',
      title: blog.title,
      description: blog.excerpt,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { blog, recentBlogs } = await getPublishedBlogBySlug(slug);
  if (!blog) notFound();

  return <BlogPostClient blog={blog} recentBlogs={recentBlogs} />;
}
