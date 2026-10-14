'use client';

import { Suspense } from 'react';
import { LeadsWorkspace } from '@/components/leads/LeadsWorkspace';

export default function PortalLeadsPage() {
  return (
    <Suspense fallback={null}>
      <LeadsWorkspace mode="portal" />
    </Suspense>
  );
}
