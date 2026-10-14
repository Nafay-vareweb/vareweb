import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { listTemplatesForEditor } from '@/lib/server/email/templateHandlers';
import { emailConfigured, emailTransportMode, primaryAlertEmail, senderMailbox } from '@/lib/server/email/transport';
import { getSetting } from '@/lib/server/settings';

// Gated by src/proxy.ts (admin session).
export const GET = withErrorHandling(async () => {
  const [templates, settings] = await Promise.all([listTemplatesForEditor(), getSetting('email')]);
  return noStoreJson({
    ok: true,
    templates,
    settings,
    transport: {
      configured: emailConfigured(),
      mode: emailTransportMode(),
      // The mailbox address only — never the password or host credentials.
      sender: senderMailbox(),
      primaryAlertEmail: primaryAlertEmail(),
    },
  });
});
