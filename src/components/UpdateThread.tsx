'use client';

import { useState } from 'react';
import { CheckCircle2, CornerDownRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useAccessibleMode, ACCESSIBLE_FIELD_CLASS } from '@/components/AccessibleModeContext';

// One ClientUpdate plus its reply thread — shared by the client portal, the
// admin client detail page, and the employee portal's client detail page.
// All three can post a reply here (see /api/client-portal/updates/[id]/reply
// and its admin/portal equivalents); only Admin/Employee can post the
// original update itself.

export interface ReplyRow {
  id: string;
  actorType: 'ADMIN' | 'EMPLOYEE' | 'CLIENT';
  actorName: string;
  message: string;
  createdAt: string;
}

export interface UpdateWithReplies {
  id: string;
  title: string;
  message: string;
  actorName: string;
  actorType: string;
  createdAt: string;
  replies: ReplyRow[];
}

const ACTOR_LABEL: Record<string, string> = { ADMIN: 'Admin', EMPLOYEE: 'Team', CLIENT: 'You' };

export function UpdateThread({
  update,
  replyApiBase,
  onReplied,
}: {
  update: UpdateWithReplies;
  replyApiBase: string;
  onReplied: () => void;
}) {
  const accessible = useAccessibleMode();
  const [replyText, setReplyText] = useState('');
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    setPosting(true);
    setError(null);
    const res = await fetch(replyApiBase, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: replyText }),
    });
    const data = await res.json();
    setPosting(false);
    if (!data.ok) {
      setError(data.error || 'Could not send reply.');
      return;
    }
    setReplyText('');
    onReplied();
  };

  return (
    <div className={accessible ? 'rounded-xl border-2 border-black dark:border-white bg-background p-5' : 'rounded-xl border bg-background p-5'}>
      <div className="flex items-start gap-3">
        <div
          className={
            accessible
              ? 'w-10 h-10 rounded-lg bg-emerald-500/10 border-2 border-emerald-600 flex items-center justify-center text-emerald-600 dark:text-emerald-400 flex-shrink-0'
              : 'w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500 flex-shrink-0'
          }
        >
          <CheckCircle2 className={accessible ? 'w-5 h-5' : 'w-4 h-4'} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <p className={accessible ? 'text-lg font-bold text-black dark:text-white' : 'text-sm font-semibold'}>{update.title}</p>
            <p className={accessible ? 'text-sm text-black dark:text-white flex-shrink-0' : 'text-[11px] text-muted-foreground flex-shrink-0'}>
              {new Date(update.createdAt).toLocaleString()}
            </p>
          </div>
          <p className={accessible ? 'text-base text-black dark:text-white mt-1 whitespace-pre-wrap' : 'text-sm text-muted-foreground mt-1 whitespace-pre-wrap'}>
            {update.message}
          </p>
          <p className={accessible ? 'text-sm font-semibold text-black dark:text-white mt-2' : 'text-[11px] text-muted-foreground mt-2'}>— {update.actorName}</p>
        </div>
      </div>

      {update.replies.length > 0 && (
        <div className={accessible ? 'mt-4 ml-12 space-y-3 border-l-2 border-black dark:border-white pl-4' : 'mt-4 ml-11 space-y-3 border-l-2 pl-4'}>
          {update.replies.map((r) => (
            <div key={r.id}>
              <div className="flex items-center gap-2 flex-wrap">
                <CornerDownRight className={accessible ? 'w-4 h-4 text-black dark:text-white flex-shrink-0' : 'w-3 h-3 text-muted-foreground flex-shrink-0'} />
                <p className={accessible ? 'text-sm font-bold text-black dark:text-white' : 'text-xs font-semibold'}>{r.actorName}</p>
                <span
                  className={
                    accessible
                      ? 'text-[11px] font-bold px-1.5 py-0.5 rounded-full border border-black dark:border-white text-black dark:text-white'
                      : 'text-[10px] px-1.5 py-0.5 rounded-full bg-muted text-muted-foreground'
                  }
                >
                  {ACTOR_LABEL[r.actorType] ?? r.actorType}
                </span>
                <p className={accessible ? 'text-sm text-black dark:text-white ml-auto flex-shrink-0' : 'text-[11px] text-muted-foreground ml-auto flex-shrink-0'}>
                  {new Date(r.createdAt).toLocaleString()}
                </p>
              </div>
              <p className={accessible ? 'text-base text-black dark:text-white mt-0.5 whitespace-pre-wrap' : 'text-sm text-muted-foreground mt-0.5 whitespace-pre-wrap'}>
                {r.message}
              </p>
            </div>
          ))}
        </div>
      )}

      <form onSubmit={handleReply} className={accessible ? 'mt-4 ml-12 flex gap-2' : 'mt-4 ml-11 flex gap-2'}>
        <Input
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          placeholder="Reply…"
          className={accessible ? `flex-1 ${ACCESSIBLE_FIELD_CLASS}` : 'flex-1'}
        />
        <Button type="submit" size={accessible ? 'default' : 'sm'} disabled={posting || !replyText.trim()}>{posting ? 'Sending…' : 'Reply'}</Button>
      </form>
      {error && <p className={accessible ? 'text-base text-destructive mt-1 ml-12' : 'text-sm text-destructive mt-1 ml-11'}>{error}</p>}
    </div>
  );
}
