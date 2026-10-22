import { emailConfigured, getTransport, headerSafe, primaryAlertEmail, senderMailbox } from '@/lib/server/email/transport';
import { BRAND_IMAGES } from '@/lib/brandImages';

// Direct (non-queued) sender, kept for the client-portal notifications in
// src/lib/server/clientNotify.ts and as the last-resort path in
// src/lib/server/leads.ts when the database is unreachable. Form
// confirmations and lead alerts go through the tracked outbox instead
// (src/lib/server/email/outbox.ts).

interface EmailPayload {
  subject: string;
  html: string;
  // Defaults to the primary alert inbox (contact@vareweb.com) for team
  // notifications. Pass an explicit address to reach someone else
  // instead — e.g. a client's own email for client-portal activity (see
  // src/lib/server/clientNotify.ts).
  to?: string;
}

export const sendNotificationEmail = async ({ subject, html, to }: EmailPayload) => {
  try {
    if (!emailConfigured()) {
      console.warn('⚠️ SMTP credentials not found in environment variables. Skipping email notification.');
      return false;
    }

    const info = await getTransport().sendMail({
      from: { name: 'VareWeb Notifications', address: senderMailbox() },
      to: to || primaryAlertEmail(),
      subject: headerSafe(subject),
      html,
    });

    console.log('Message sent: %s', info.messageId);
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
};

// Common HTML wrapper for emails
export const generateEmailHTML = (title: string, content: string) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      background-color: #f4f4f5;
      margin: 0;
      padding: 0;
    }
    .container {
      max-width: 600px;
      margin: 40px auto;
      background-color: #ffffff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
    }
    .header {
      background-color: #0a0612;
      padding: 32px 24px;
      text-align: center;
      border-bottom: 4px solid #EC008C;
    }
    .logo {
      font-size: 28px;
      font-weight: 900;
      color: #ffffff;
      letter-spacing: 1px;
      margin: 0;
    }
    .logo span {
      color: #EC008C;
    }
    .content {
      padding: 32px 24px;
    }
    .title {
      color: #18181b;
      font-size: 20px;
      font-weight: 700;
      margin-top: 0;
      margin-bottom: 24px;
      padding-bottom: 12px;
      border-bottom: 1px solid #e4e4e7;
    }
    .field {
      margin-bottom: 16px;
    }
    .label {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #71717a;
      font-weight: 600;
      margin-bottom: 4px;
    }
    .value {
      font-size: 16px;
      color: #27272a;
      background-color: #f8fafc;
      padding: 12px;
      border-radius: 6px;
      border: 1px solid #f1f5f9;
      white-space: pre-wrap;
    }
    .footer {
      background-color: #fafafa;
      padding: 24px;
      text-align: center;
      font-size: 13px;
      color: #a1a1aa;
      border-top: 1px solid #f4f4f5;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <img src="${BRAND_IMAGES.hoverLogo}" alt="VareWeb" style="max-height: 50px; width: auto;" />
    </div>
    <div class="content">
      <h2 class="title">${title}</h2>
      ${content}
    </div>
    <div class="footer">
      This is an automated notification from your VareWeb platform.
    </div>
  </div>
</body>
</html>
`;
