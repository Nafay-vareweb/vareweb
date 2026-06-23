import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPublishedBlogBySlug, getPublishedBlogPosts } from '@/lib/blog';
import BlogPostClient from '@/app/blog/BlogPostClient';

export function generateStaticParams() {
  const posts = getPublishedBlogPosts(100);
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { blog } = getPublishedBlogBySlug(slug);

  if (!blog) {
    return {
      title: 'Post Not Found | VareWeb',
      description: 'The requested blog post could not be found.',
    };
  }

  return {
    title: `${blog.title} | VareWeb`,
    description: blog.excerpt || 'Explore expert insights on web design, development, and conversion-driven strategy from VareWeb.',
    openGraph: {
      title: blog.title,
      description: blog.excerpt || 'Explore expert insights on web design, development, and conversion-driven strategy from VareWeb.',
      type: 'article',
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { blog, recentBlogs } = getPublishedBlogBySlug(slug);
  if (!blog) notFound();

  return <BlogPostClient blog={blog} recentBlogs={recentBlogs} />;
}
