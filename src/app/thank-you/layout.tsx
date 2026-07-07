import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Thank You - Vareweb',
  description:
    'Thank you for contacting Vareweb. Our team will review your submission and get back to you within 24 hours.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouLayout({ children }: { children: React.ReactNode }) {
  return children;
}
