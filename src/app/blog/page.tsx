import BlogListingClient from '@/app/blog/BlogListingClient';
import { getPublishedBlogPosts } from '@/lib/blog';

export default async function BlogListingPage() {
  const blogs = await getPublishedBlogPosts(100);
  return <BlogListingClient blogs={blogs} />;
}
