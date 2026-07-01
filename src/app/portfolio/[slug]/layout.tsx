import type { Metadata } from 'next';
import { portfolioItems } from '../data';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = portfolioItems.find((p) => p.slug === slug);

  if (!item) {
    return {
      title: 'Case Study Not Found | VareWeb',
      description: 'The requested portfolio case study could not be found.',
    };
  }

  const title = `${item.title} — Case Study | VareWeb`;
  const description =
    item.description && item.description.length > 10
      ? item.description
      : (item.challenge || '').substring(0, 160);

  return {
    title,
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
      siteName: 'VareWeb',
      images: item.gallery && item.gallery.length > 0
        ? [{ url: item.gallery[0], width: 1200, height: 630, alt: item.title }]
        : [{ url: '/vareweb-logo.png', width: 1200, height: 630, alt: item.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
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
