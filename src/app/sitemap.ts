import type { MetadataRoute } from 'next';
import { servicesData } from '@/app/services/[slug]/data';
import { portfolioItems } from '@/app/portfolio/data';
import { getPublishedBlogSummaries } from '@/lib/blog';
import { getAllAuthorSlugs } from '@/lib/authors';

// Refreshes daily as a safety net; publishing, editing or deleting a post
// refreshes it immediately (see blogRevalidate.ts). Blog/author lookups throw
// on DB failure, so a failed refresh keeps the last good sitemap instead of
// publishing one with every post missing.
export const revalidate = 86400;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://vareweb.com';
  const now = new Date().toISOString();

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/services`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/portfolio`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/services/game-development`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/blogs`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/careers`, lastModified: now, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${baseUrl}/mockup`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/newsletter`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${baseUrl}/terms`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
  ];

  const servicePages: MetadataRoute.Sitemap = servicesData.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const portfolioPages: MetadataRoute.Sitemap = portfolioItems.map((item) => ({
    url: `${baseUrl}/portfolio/${item.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  const posts = await getPublishedBlogSummaries(5000);
  const blogPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blogs/${post.slug}`,
    // Last real edit, so search engines recrawl updated articles.
    lastModified: post.updatedAt || post.publishedAt || now,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  const slugs = await getAllAuthorSlugs();
  const authorPages: MetadataRoute.Sitemap = slugs.map((slug) => ({
    url: `${baseUrl}/authors/${slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.4,
  }));

  return [...staticPages, ...servicePages, ...portfolioPages, ...blogPages, ...authorPages];
}
