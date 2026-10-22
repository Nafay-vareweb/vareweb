import type { Metadata } from 'next';
import BlogListingClient from '@/app/blog/BlogListingClient';
import { getPublishedBlogSummaries } from '@/lib/blog';
import { BRAND_IMAGES } from '@/lib/brandImages';

// Without this the listing page is fully static (built once, cached forever)
// while the admin API's revalidatePath calls cover instant updates on
// publish/edit/delete — this is just the periodic safety net.
export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: 'Blog - Web Design, SEO & Digital Marketing Insights | Vareweb' },
  description:
    'Expert articles on web design, SEO, digital marketing, branding, and technology from the Vareweb team. Actionable insights to help your business grow online.',
  alternates: {
    canonical: 'https://vareweb.com/blogs',
  },
  openGraph: {
    title: 'Blog - Web Design, SEO & Digital Marketing Insights | Vareweb',
    description:
      'Actionable web design, SEO, and digital marketing insights from the Vareweb team. Grow your business online.',
    url: 'https://vareweb.com/blogs',
    type: 'website',
    locale: 'en_US',
    siteName: 'Vareweb',
    images: [
      {
        url: BRAND_IMAGES.ogImage,
        width: 1200,
        height: 630,
        alt: 'Vareweb Blog - Digital Insights',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog - Web Design, SEO & Digital Marketing Insights | Vareweb',
    description:
      'Expert insights on web design, SEO, and digital marketing from Vareweb.',
  },
};

export default async function BlogListingPage() {
  const blogs = await getPublishedBlogSummaries(100);
  return <BlogListingClient blogs={blogs} />;
}
