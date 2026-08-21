'use client';

import { ClientCredentialsManager } from '@/components/ClientCredentialsManager';

export default function ClientPortalCredentialsPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-black text-black dark:text-white">Access &amp; Logins</h1>
        <p className="text-lg text-black dark:text-white mt-1">
          Only the items our team actually needs show up here. Fill in the login for each one — everything is stored encrypted.
        </p>
      </div>

      <ClientCredentialsManager apiBase="/api/client-portal/credentials" role="CLIENT" />
    </div>
  );
}
