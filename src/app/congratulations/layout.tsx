import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Congratulations — VareWeb',
  description:
    'Your submission has been received. VareWeb will reach out within 24 to 48 hours with your exclusive offer.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function CongratulationsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
