'use client';

import { useEffect, useState } from 'react';
import { UpdateThread, type UpdateWithReplies } from '@/components/UpdateThread';

// The update itself is posted by Admin or a Development/Designing-role
// Employee (see /admin/clients/[id] and /portal/clients/[id]) — the client
// can reply in the thread underneath, though, via UpdateThread.
export default function ClientPortalUpdatesPage() {
  const [updates, setUpdates] = useState<UpdateWithReplies[] | null>(null);

  const load = () => {
    fetch('/api/client-portal/updates').then((r) => r.json()).then((d) => d.ok && setUpdates(d.updates));
  };
  useEffect(load, []);

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-black text-black dark:text-white">Updates</h1>
        <p className="text-lg text-black dark:text-white mt-1">Progress from our team on your project, newest first. Reply if you have questions.</p>
      </div>

      {!updates ? (
        <p className="text-lg text-black dark:text-white">Loading…</p>
      ) : updates.length === 0 ? (
        <div className="rounded-xl border-2 border-black dark:border-white bg-background p-10 text-center">
          <p className="text-lg text-black dark:text-white">No updates yet — check back soon.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {updates.map((u) => (
            <UpdateThread key={u.id} update={u} replyApiBase={`/api/client-portal/updates/${u.id}/reply`} onReplied={load} />
          ))}
        </div>
      )}
    </div>
  );
}
