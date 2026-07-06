import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service | Vareweb',
  description:
    'Read Vareweb\'s Terms of Service. Understand our service agreements, client responsibilities, payment terms, intellectual property rights, and legal conditions.',
  alternates: {
    canonical: 'https://Vareweb.com/terms',
  },
  openGraph: {
    title: 'Terms of Service | Vareweb',
    description:
      'Vareweb\'s Terms of Service — service agreements, payment terms, intellectual property rights, and conditions governing our digital services.',
    url: 'https://Vareweb.com/terms',
    type: 'website',
    locale: 'en_US',
    siteName: 'Vareweb',
  },
  robots: {
    index: true,
    follow: false,
  },
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
