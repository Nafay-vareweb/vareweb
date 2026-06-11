import { notFound } from 'next/navigation';
import { servicesData } from './data';
import ServiceDetailClient from './ServiceDetailClient';

export function generateStaticParams() {
  return servicesData.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const service = servicesData.find((s) => s.slug === params.slug);
  if (!service) {
    return { title: 'Service Not Found | VareWeb', description: 'Service not found.' };
  }

  return {
    title: service.metaTitle,
    description: service.metaDesc,
    openGraph: {
      title: service.metaTitle,
      description: service.metaDesc,
      type: 'website',
    },
  };
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = servicesData.find((s) => s.slug === params.slug);
  if (!service) notFound();

  return <ServiceDetailClient service={service} />;
}
