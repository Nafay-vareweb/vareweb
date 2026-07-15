const WP_API_URL = process.env.NEXT_PUBLIC_WORDPRESS_API_URL || 'https://vareweb.com/Blogs/wp-json/wp/v2';

export type WPPost = {
  id: number;
  slug: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  date: string;
  modified: string;
  featured_media: number;
  categories: number[];
  tags: number[];
  _embedded?: {
    'wp:featuredmedia'?: Array<{ source_url: string; alt_text: string }>;
    'wp:term'?: Array<Array<{ id: number; name: string; slug: string }>>;
    author?: Array<{ name: string; avatar_urls?: Record<string, string> }>;
  };
  yoast_head_json?: {
    title?: string;
    description?: string;
    og_title?: string;
    og_description?: string;
    og_image?: Array<{ url: string }>;
  };
};

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string;
  featuredImage: string;
  authorName: string;
  publishedAt: string;
  createdAt: string;
  status: string;
};

function cleanWPContent(html: string): string {
  return html
    .replace(/loading="lazy"/g, '')
    .replace(/decoding="async"/g, '')
    .replace(/srcset="[^"]*"/g, '')
    .replace(/sizes="[^"]*"/g, '')
    .replace(/<img /g, '<img style="max-width:100%;height:auto;border-radius:8px" ')
    .replace(/width="\d+"/g, '')
    .replace(/height="\d+"/g, '')
    .replace(/<h([2-3])([^>]*)>/g, (_, level, attrs) => {
      const textMatch = html.match(new RegExp(`<h${level}${attrs.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}>(.*?)<\\/h${level}>`, 's'));
      const text = textMatch ? textMatch[1].replace(/<[^>]*>/g, '').trim() : '';
      const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');
      return `<h${level}${attrs} id="${id}">`;
    });
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').replace(/&hellip;/g, '...').replace(/&amp;/g, '&').replace(/&#8217;/g, "'").replace(/&#8220;/g, '"').replace(/&#8221;/g, '"').replace(/&nbsp;/g, ' ').trim();
}

function mapWPPost(post: WPPost): BlogPost {
  const featured = post._embedded?.['wp:featuredmedia']?.[0];
  const categories = post._embedded?.['wp:term']?.[0] || [];
  const tags = post._embedded?.['wp:term']?.[1] || [];
  const author = post._embedded?.author?.[0];

  return {
    id: String(post.id),
    title: post.title.rendered.replace(/&#8217;/g, "'").replace(/&#8220;/g, '"').replace(/&#8221;/g, '"').replace(/&amp;/g, '&'),
    slug: post.slug,
    excerpt: stripHtml(post.excerpt.rendered),
    content: cleanWPContent(post.content.rendered),
    category: categories.map((c) => c.name).join(', ') || 'Uncategorized',
    tags: tags.map((t) => t.name).join(', '),
    featuredImage: featured?.source_url || '',
    authorName: author?.name || 'VareWeb Team',
    publishedAt: post.date,
    createdAt: post.date,
    status: 'PUBLISHED',
  };
}

async function wpFetch<T>(endpoint: string, revalidate = 300): Promise<T> {
  const url = `${WP_API_URL}${endpoint}`;
  const res = await fetch(url, {
    next: { revalidate },
    headers: { 'Accept': 'application/json' },
  });

  if (!res.ok) {
    console.error(`WordPress API error: ${res.status} ${res.statusText} for ${url}`);
    throw new Error(`WP API ${res.status}`);
  }

  return res.json();
}

export async function getPublishedBlogPosts(limit = 10): Promise<BlogPost[]> {
  try {
    const posts = await wpFetch<WPPost[]>(
      `/posts?per_page=${limit}&status=publish&orderby=date&order=desc&_embed=true`,
      300
    );
    return posts.map(mapWPPost);
  } catch (error) {
    console.error('Failed to fetch WordPress posts:', error);
    return [];
  }
}

export async function getPublishedBlogBySlug(slug: string): Promise<{ blog: BlogPost | null; recentBlogs: BlogPost[] }> {
  try {
    const [postRes, recentRes] = await Promise.all([
      wpFetch<WPPost[]>(`/posts?slug=${encodeURIComponent(slug)}&status=publish&_embed=true`, 300),
      wpFetch<WPPost[]>(`/posts?per_page=4&status=publish&orderby=date&order=desc&_embed=true`, 300),
    ]);

    const blog = postRes.length > 0 ? mapWPPost(postRes[0]) : null;
    const recentBlogs = recentRes.map(mapWPPost).filter((p) => p.slug !== slug).slice(0, 3);

    return { blog, recentBlogs };
  } catch (error) {
    console.error('Failed to fetch WordPress post by slug:', error);
    return { blog: null, recentBlogs: [] };
  }
}

export async function getAllPostSlugs(): Promise<string[]> {
  try {
    let page = 1;
    const slugs: string[] = [];
    while (true) {
      const posts = await wpFetch<WPPost[]>(`/posts?per_page=100&page=${page}&status=publish&_fields=slug`, 600);
      if (posts.length === 0) break;
      slugs.push(...posts.map((p) => p.slug));
      if (posts.length < 100) break;
      page++;
    }
    return slugs;
  } catch {
    return [];
  }
}
