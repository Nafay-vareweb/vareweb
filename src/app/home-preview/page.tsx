import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import AnimatedMockupPopup from '@/components/AnimatedMockupPopup';
import MockupReopenButton from '@/components/MockupReopenButton';
import HomeV2 from '@/components/home-v2/HomeV2';
import { getPublishedBlogSummaries } from '@/lib/blog';

// Review copy of the homepage redesign. Not linked from anywhere, kept out of
// search results, and its canonical points at the real homepage. Once the
// design is approved, src/app/page.tsx renders <HomeV2> and this route goes.
export const metadata: Metadata = {
  title: 'Homepage Preview',
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  alternates: { canonical: 'https://vareweb.com' },
};
 
// Safety-net refresh once a day. Publishing, editing or deleting a post (or
// author) refreshes affected pages immediately (see blogRevalidate.ts), and a
// failed refresh keeps the last good page.
export const revalidate = 86400;

export default async function HomePreviewPage() {
  const posts = await getPublishedBlogSummaries(3);

  return (
    <main className="relative w-full">
      <Navigation />
      <AnimatedMockupPopup />
      <MockupReopenButton />
      <HomeV2 posts={posts} />
    </main>
  );
}
