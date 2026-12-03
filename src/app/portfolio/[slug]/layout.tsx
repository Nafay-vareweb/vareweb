import type { Metadata } from 'next';
import { portfolioItems } from '../data';
import { BRAND_IMAGES } from '@/lib/brandImages';

// Every case study is known at build time — prerender them all as static
// pages instead of rendering each request on the server.
export function generateStaticParams() {
  return portfolioItems.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = portfolioItems.find((p) => p.slug === slug);

  if (!item) {
    return {
      title: { absolute: 'Case Study Not Found | Vareweb' },
      description: 'The requested portfolio case study could not be found.',
    };
  }

  const seo = item.seo;
  const title = seo?.title ?? `${item.title} - Case Study | Vareweb`;
  const description =
    seo?.description ??
    (item.description && item.description.length > 10
      ? item.description
      : (item.challenge || '').substring(0, 160));

  return {
    // An override title is already complete, so skip the root "%s | Vareweb" template.
    title: seo?.title ? { absolute: seo.title } : title,
    description,
    alternates: {
      canonical: `https://vareweb.com/portfolio/${item.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://vareweb.com/portfolio/${item.slug}`,
      type: 'article',
      locale: 'en_US',
      siteName: 'Vareweb',
      ...(seo?.publishedTime ? { publishedTime: seo.publishedTime } : {}),
      images: seo?.ogImage
        ? [seo.ogImage]
        : item.gallery && item.gallery.length > 0
          ? [{ url: item.gallery[0], width: 1200, height: 630, alt: item.title }]
          : [{ url: BRAND_IMAGES.ogImage, width: 1200, height: 630, alt: item.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(seo?.ogImage ? { images: [seo.ogImage.url] } : {}),
    },
  };
}

export default function PortfolioDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
