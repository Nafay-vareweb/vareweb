import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact VareWeb — Free Consultation | Dallas Web Design Agency',
  description:
    'Get in touch with VareWeb for your next web design, SEO, branding, or app project. Free consultations available. Based in Dallas, TX — serving clients worldwide.',
  alternates: {
    canonical: 'https://vareweb.com/contact',
  },
  openGraph: {
    title: 'Contact VareWeb — Free Consultation | Dallas Web Design Agency',
    description:
      'Ready to grow your business online? Contact VareWeb for a free digital strategy consultation. Dallas-based, globally focused.',
    url: 'https://vareweb.com/contact',
    type: 'website',
    locale: 'en_US',
    siteName: 'VareWeb',
    images: [
      {
        url: '/vareweb-logo.png',
        width: 1200,
        height: 630,
        alt: 'Contact VareWeb',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact VareWeb — Free Consultation | Dallas Web Design Agency',
    description:
      'Start your project with a free consultation from VareWeb, Dallas TX. Web design, SEO, branding, and more.',
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
