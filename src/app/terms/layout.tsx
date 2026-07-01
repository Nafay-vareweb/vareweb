import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service | VareWeb',
  description:
    'Read VareWeb\'s Terms of Service. Understand our service agreements, client responsibilities, payment terms, intellectual property rights, and legal conditions.',
  alternates: {
    canonical: 'https://vareweb.com/terms',
  },
  openGraph: {
    title: 'Terms of Service | VareWeb',
    description:
      'VareWeb\'s Terms of Service — service agreements, payment terms, intellectual property rights, and conditions governing our digital services.',
    url: 'https://vareweb.com/terms',
    type: 'website',
    locale: 'en_US',
    siteName: 'VareWeb',
  },
  robots: {
    index: true,
    follow: false,
  },
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
