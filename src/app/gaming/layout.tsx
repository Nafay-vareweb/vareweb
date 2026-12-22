import type { Metadata } from 'next';
import { GAMING_SEO } from '@/components/gaming/seo';

const { url, title, description, image } = GAMING_SEO;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: url,
  },
  openGraph: {
    title,
    description,
    url,
    type: 'website',
    locale: 'en_US',
    siteName: 'Vareweb',
    images: [image],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [image],
  },
};

export default function GamingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
