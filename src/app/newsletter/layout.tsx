import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Newsletter — Digital Growth Insights from VareWeb',
  description:
    'Subscribe to the VareWeb newsletter. Get expert tips on web design, SEO, branding, and digital marketing delivered to your inbox. No spam, unsubscribe anytime.',
  alternates: {
    canonical: 'https://vareweb.com/newsletter',
  },
  openGraph: {
    title: 'VareWeb Newsletter — Digital Growth Insights',
    description:
      'Expert web design, SEO, and digital marketing insights from VareWeb — delivered straight to your inbox.',
    url: 'https://vareweb.com/newsletter',
    type: 'website',
    locale: 'en_US',
    siteName: 'VareWeb',
    images: [
      {
        url: '/vareweb-logo.png',
        width: 1200,
        height: 630,
        alt: 'VareWeb Newsletter',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VareWeb Newsletter — Digital Growth Insights',
    description:
      'Subscribe to VareWeb\'s newsletter for expert tips on web design, SEO, and digital marketing.',
  },
};

export default function NewsletterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
