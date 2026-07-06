import type { Metadata } from 'next';
import BlogListingClient from '@/app/blog/BlogListingClient';
import { getPublishedBlogPosts } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Blog — Web Design, SEO & Digital Marketing Insights | Vareweb',
  description:
    'Expert articles on web design, SEO, digital marketing, branding, and technology from the Vareweb team. Actionable insights to help your business grow online.',
  alternates: {
    canonical: 'https://Vareweb.com/blog',
  },
  openGraph: {
    title: 'Blog — Web Design, SEO & Digital Marketing Insights | Vareweb',
    description:
      'Actionable web design, SEO, and digital marketing insights from the Vareweb team. Grow your business online.',
    url: 'https://Vareweb.com/blog',
    type: 'website',
    locale: 'en_US',
    siteName: 'Vareweb',
    images: [
      {
        url: '/Vareweb-logo.png',
        width: 1200,
        height: 630,
        alt: 'Vareweb Blog — Digital Insights',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog — Web Design, SEO & Digital Marketing Insights | Vareweb',
    description:
      'Expert insights on web design, SEO, and digital marketing from Vareweb.',
  },
};

export default async function BlogListingPage() {
  const blogs = await getPublishedBlogPosts(100);
  return <BlogListingClient blogs={blogs} />;
}
