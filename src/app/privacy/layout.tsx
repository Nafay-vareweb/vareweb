import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'Privacy Policy | Vareweb' },
  description:
    'Read Vareweb\'s Privacy Policy. Learn how we collect, use, and protect your personal information, cookie usage, third-party services, and your data rights.',
  alternates: {
    canonical: 'https://vareweb.com/privacy',
  },
  openGraph: {
    title: 'Privacy Policy | Vareweb',
    description:
      'Vareweb\'s Privacy Policy - how we handle your data, cookies, and personal information.',
    url: 'https://vareweb.com/privacy',
    type: 'website',
    locale: 'en_US',
    siteName: 'Vareweb',
  },
  robots: {
    index: true,
    follow: false,
  },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
