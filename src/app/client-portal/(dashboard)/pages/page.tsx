'use client';

import { ClientPagesManager } from '@/components/ClientPagesManager';

export default function ClientPortalPagesPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-black text-black dark:text-white">Pages</h1>
        <p className="text-lg text-black dark:text-white mt-1">
          Add each page your site needs, then write the content, describe what images it needs, and note any color/design preferences. This is what our team builds from.
        </p>
      </div>

      <ClientPagesManager pagesApiBase="/api/client-portal/pages" filesApiBase="/api/client-portal/files" canEdit />
    </div>
  );
}
