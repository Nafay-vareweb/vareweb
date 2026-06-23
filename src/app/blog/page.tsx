import type { Metadata } from 'next';
import BlogListingClient from '@/app/blog/BlogListingClient';
import { getPublishedBlogPosts } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Latest insights on web design, SEO, digital marketing, and technology from the VareWeb team.',
};

export default function BlogListingPage() {
  const blogs = getPublishedBlogPosts(100);
  return <BlogListingClient blogs={blogs} />;
}
