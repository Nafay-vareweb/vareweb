import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { servicesData } from './data';
import ServiceDetailClient from './ServiceDetailClient';
import { jsonLdScript } from '@/lib/jsonLd';
import { BRAND_IMAGES } from '@/lib/brandImages';

export function generateStaticParams() {
  return servicesData.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return { title: 'Service Not Found | Vareweb', description: 'Service not found.' };
  }

  return {
    title: service.metaTitle,
    description: service.metaDesc,
    alternates: {
      canonical: `https://vareweb.com/services/${service.slug}`,
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDesc,
      url: `https://vareweb.com/services/${service.slug}`,
      type: 'website',
      locale: 'en_US',
      siteName: 'Vareweb',
      images: [
        {
          url: BRAND_IMAGES.ogImage,
          width: 1200,
          height: 630,
          alt: service.metaTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: service.metaTitle,
      description: service.metaDesc,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) notFound();

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.metaDesc,
    url: `https://vareweb.com/services/${service.slug}`,
    provider: {
      '@type': 'Organization',
      name: 'Vareweb',
      url: 'https://vareweb.com',
      '@id': 'https://vareweb.com/#organization',
    },
    areaServed: 'Worldwide',
    serviceType: service.title,
    offers: {
      '@type': 'Offer',
      url: `https://vareweb.com/services/${service.slug}`,
      availability: 'https://schema.org/InStock',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vareweb.com' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://vareweb.com/services' },
      { '@type': 'ListItem', position: 3, name: service.title, item: `https://vareweb.com/services/${service.slug}` },
    ],
  };

  const faqSchema = service.faqs && service.faqs.length > 0
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: service.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      }
    : null;

  // Some layouts ship a richer JSON-LD graph of their own; don't duplicate it.
  if (service.ownSchema) return <ServiceDetailClient slug={slug} />;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(faqSchema) }}
        />
      )}
      <ServiceDetailClient slug={slug} />
    </>
  );
}
