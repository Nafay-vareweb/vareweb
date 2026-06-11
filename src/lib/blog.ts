import { cookies } from 'next/headers';
import { createClient } from '@/utils/supabase/server';

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  category?: string;
  tags?: string;
  featuredImage?: string;
  authorName?: string;
  publishedAt?: string;
  createdAt?: string;
  status?: string;
};

const mapBlogRecord = (blog: any): BlogPost => ({
  id: blog.id,
  title: blog.title,
  slug: blog.slug,
  excerpt: blog.excerpt,
  content: blog.content,
  category: blog.category,
  tags: Array.isArray(blog.tags) ? blog.tags.join(', ') : blog.tags,
  featuredImage: blog.featured_image,
  authorName: blog.author_name,
  publishedAt: blog.published_at,
  createdAt: blog.created_at,
  status: blog.status,
});

export async function getPublishedBlogPosts(limit = 3): Promise<BlogPost[]> {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('status', 'PUBLISHED')
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching published blogs:', error);
    return [];
  }

  return (data || []).map(mapBlogRecord);
}

export async function getPublishedBlogBySlug(slug: string) {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const [blogResponse, recentResponse] = await Promise.all([
    supabase
      .from('blog_posts')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'PUBLISHED')
      .limit(1),
    supabase
      .from('blog_posts')
      .select('*')
      .eq('status', 'PUBLISHED')
      .order('created_at', { ascending: false })
      .limit(4),
  ]);

  if (blogResponse.error) {
    console.error('Error fetching blog post:', blogResponse.error);
    return { blog: null, recentBlogs: [] };
  }

  const blog = Array.isArray(blogResponse.data) && blogResponse.data.length > 0 ? mapBlogRecord(blogResponse.data[0]) : null;
  const recentBlogs = Array.isArray(recentResponse.data)
    ? recentResponse.data.map(mapBlogRecord).filter((post) => post.slug !== slug).slice(0, 3)
    : [];

  return { blog, recentBlogs };
}
