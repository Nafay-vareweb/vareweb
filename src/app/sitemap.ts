import type { MetadataRoute } from 'next';
import { servicesData } from '@/app/services/[slug]/data';
import { portfolioItems } from '@/app/portfolio/data';
import { getBlogSitemapEntries } from '@/lib/blog';
import { getAllAuthorSlugs } from '@/lib/authors';

// Previously this had no revalidate, so the sitemap was frozen at build time
// (new posts / slug changes never appeared until a redeploy). It now refreshes
// hourly, and the admin blog API revalidates it instantly on publish/edit/delete.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://vareweb.com';

  // No lastModified on static/service/portfolio pages: stamping them with
  // "now" on every build makes lastmod meaningless, and Google ignores lastmod
  // values it can't trust — which then devalues the real blog dates too.
  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/about`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/services`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/portfolio`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/contact`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/blogs`, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/pricing`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/careers`, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${baseUrl}/mockup`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/newsletter`, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/privacy`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${baseUrl}/terms`, changeFrequency: 'yearly', priority: 0.2 },
  ];

  const servicePages: MetadataRoute.Sitemap = servicesData.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const portfolioPages: MetadataRoute.Sitemap = portfolioItems.map((item) => ({
    url: `${baseUrl}/portfolio/${item.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  // Deliberately NOT wrapped in try/catch: if the DB is unreachable we want
  // this regeneration to fail so the last good sitemap stays live, rather
  // than publishing a sitemap with every blog post silently dropped.
  const posts = await getBlogSitemapEntries();
  const blogPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blogs/${post.slug}`,
    lastModified: post.updatedAt.toISOString(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  const authorSlugs = await getAllAuthorSlugs();
  const authorPages: MetadataRoute.Sitemap = authorSlugs.map((slug) => ({
    url: `${baseUrl}/authors/${slug}`,
    changeFrequency: 'weekly' as const,
    priority: 0.4,
  }));

  return [...staticPages, ...servicePages, ...portfolioPages, ...blogPages, ...authorPages];
}
