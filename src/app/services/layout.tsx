import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Web Design & Digital Services | VareWeb — Dallas, TX',
  description:
    'Explore VareWeb\'s full suite of digital services: custom web design, responsive design, UI/UX, SEO, eCommerce, mobile apps, brand identity, GHL automation, and more.',
  alternates: {
    canonical: 'https://vareweb.com/services',
  },
  openGraph: {
    title: 'Web Design & Digital Services | VareWeb Dallas',
    description:
      'Custom web design, SEO, eCommerce, mobile apps, branding, and automation — all under one roof at VareWeb, Dallas, TX.',
    url: 'https://vareweb.com/services',
    type: 'website',
    locale: 'en_US',
    siteName: 'VareWeb',
    images: [
      {
        url: '/vareweb-logo.png',
        width: 1200,
        height: 630,
        alt: 'VareWeb Digital Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web Design & Digital Services | VareWeb Dallas',
    description:
      'Custom web design, SEO, eCommerce, mobile apps, branding, and GoHighLevel automation services from VareWeb.',
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
