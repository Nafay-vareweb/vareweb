import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = { title: { absolute: 'Subscription confirmed - Vareweb' } };

export default async function NewsletterConfirmedPage({ searchParams }: { searchParams: Promise<{ ok?: string }> }) {
  const { ok } = await searchParams;
  const confirmed = ok !== '0';

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-background overflow-hidden px-4">
      <div className="absolute inset-0 z-0 mesh-gradient-purple pointer-events-none" aria-hidden="true" />
      <div className="relative z-10 glass-card-accent rounded-[2.5rem] max-w-lg w-full mx-auto flex flex-col items-center gap-4 p-10 sm:p-16 text-center shadow-xl border border-white/10 backdrop-blur-xl">
        {confirmed ? (
          <>
            <CheckCircle2 className="w-12 h-12 text-primary" aria-hidden />
            <h1 className="text-3xl font-black text-foreground">You're confirmed</h1>
            <p className="text-muted-foreground">
              Thanks for confirming. Your first email is on its way, with six more over the next week — then two emails a week after that.
            </p>
          </>
        ) : (
          <>
            <XCircle className="w-12 h-12 text-muted-foreground" aria-hidden />
            <h1 className="text-3xl font-black text-foreground">That link didn't work</h1>
            <p className="text-muted-foreground">
              This confirmation link is invalid or has expired. You can sign up again below and we'll send a fresh one.
            </p>
          </>
        )}
        <Button asChild className="mt-2">
          <Link href={confirmed ? '/' : '/newsletter'}>
            <ArrowLeft className="w-4 h-4" /> {confirmed ? 'Back to Home' : 'Try again'}
          </Link>
        </Button>
      </div>
    </div>
  );
}
