import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with VareWeb for your next web design, development, or digital marketing project. Free consultations available.',
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
