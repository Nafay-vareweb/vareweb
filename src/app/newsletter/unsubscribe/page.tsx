import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, MailX } from 'lucide-react';
import { lookupByUnsubscribeToken } from '@/lib/server/newsletter/subscribers';
import { UnsubscribeButton } from '@/components/newsletter/UnsubscribeButton';

export const metadata: Metadata = { title: { absolute: 'Unsubscribe - Vareweb' } };

// Server component: the lookup here is read-only (see
// lookupByUnsubscribeToken), so loading this page — including a mail
// client's link-scanner pre-fetching it — never unsubscribes anyone by
// itself. Only the client-side button click (UnsubscribeButton) does that.
export default async function NewsletterUnsubscribePage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  const subscriber = token ? await lookupByUnsubscribeToken(token) : null;

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-background overflow-hidden px-4">
      <div className="absolute inset-0 z-0 mesh-gradient-purple pointer-events-none" aria-hidden="true" />
      <div className="relative z-10 glass-card-accent rounded-[2.5rem] max-w-lg w-full mx-auto flex flex-col items-center gap-4 p-10 sm:p-16 text-center shadow-xl border border-white/10 backdrop-blur-xl">
        <MailX className="w-12 h-12 text-muted-foreground" aria-hidden />
        {!subscriber ? (
          <>
            <h1 className="text-2xl font-black text-foreground">That link didn't work</h1>
            <p className="text-muted-foreground">This unsubscribe link is invalid. If you're still receiving emails you don't want, reply to one and let us know.</p>
          </>
        ) : subscriber.alreadyUnsubscribed ? (
          <>
            <h1 className="text-2xl font-black text-foreground">Already unsubscribed</h1>
            <p className="text-muted-foreground">{subscriber.email} isn't receiving the Vareweb newsletter.</p>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-black text-foreground">Leaving so soon?</h1>
            <p className="text-muted-foreground">Click below to stop receiving the Vareweb newsletter. You can always sign up again later.</p>
            <UnsubscribeButton token={token!} email={subscriber.email} />
          </>
        )}
        <Link href="/" className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
      </div>
    </div>
  );
}
