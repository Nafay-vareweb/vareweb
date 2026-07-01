import type { Metadata } from 'next';
import BlogListingClient from '@/app/blog/BlogListingClient';
import { getPublishedBlogPosts } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Blog — Web Design, SEO & Digital Marketing Insights | VareWeb',
  description:
    'Expert articles on web design, SEO, digital marketing, branding, and technology from the VareWeb team. Actionable insights to help your business grow online.',
  alternates: {
    canonical: 'https://vareweb.com/blog',
  },
  openGraph: {
    title: 'Blog — Web Design, SEO & Digital Marketing Insights | VareWeb',
    description:
      'Actionable web design, SEO, and digital marketing insights from the VareWeb team. Grow your business online.',
    url: 'https://vareweb.com/blog',
    type: 'website',
    locale: 'en_US',
    siteName: 'VareWeb',
    images: [
      {
        url: '/vareweb-logo.png',
        width: 1200,
        height: 630,
        alt: 'VareWeb Blog — Digital Insights',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog — Web Design, SEO & Digital Marketing Insights | VareWeb',
    description:
      'Expert insights on web design, SEO, and digital marketing from VareWeb.',
  },
};

export default async function BlogListingPage() {
  const blogs = await getPublishedBlogPosts(100);
  return <BlogListingClient blogs={blogs} />;
}
