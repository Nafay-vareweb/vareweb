import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free Mockup Design',
  description:
    'Request a free custom mockup design from VareWeb. Tell us about your project and get a tailored design concept within 48 hours.',
};

export default function MockupLayout({ children }: { children: React.ReactNode }) {
  return children;
}
