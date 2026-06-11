import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPublishedBlogBySlug } from '@/lib/blog';
import BlogPostClient from '@/app/blog/BlogPostClient';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const { blog } = await getPublishedBlogBySlug(params.slug);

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

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const { blog, recentBlogs } = await getPublishedBlogBySlug(params.slug);
  if (!blog) notFound();

  return <BlogPostClient blog={blog} recentBlogs={recentBlogs} />;
}
