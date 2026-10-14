import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { EMAIL_TEMPLATE_ROLES } from '@/lib/roles';
import { listTemplatesForEditor } from '@/lib/server/email/templateHandlers';
import { emailConfigured, emailTransportMode } from '@/lib/server/email/transport';
import { getSetting } from '@/lib/server/settings';

// Automated Emails role: templates only. Sender settings, team-alert
// recipients and the delivery log are not exposed here.
export const GET = withErrorHandling(async (req: NextRequest) => {
  const access = await requireEmployeeWithRole(req, EMAIL_TEMPLATE_ROLES);
  if (!access.employee) return noStoreJson({ ok: false, error: access.error }, { status: access.status });
  const [templates, settings] = await Promise.all([listTemplatesForEditor(), getSetting('email')]);
  return noStoreJson({
    ok: true,
    templates,
    autoRepliesEnabled: settings.autoRepliesEnabled,
    transport: { configured: emailConfigured(), mode: emailTransportMode() },
    testRecipient: access.employee.email,
  });
});
