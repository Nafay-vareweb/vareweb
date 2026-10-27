// Branded HTML + plain-text email layout. Table-based with inline styles so
// it renders consistently in Gmail, Outlook (incl. desktop/Word engine),
// Apple Mail and mobile clients; 600px max, single column, fluid below that.
// Every interpolated value is escaped here — callers pass plain text,
// except `bodyHtml`, which must come from renderTemplateBody (already safe).

export interface EmailBranding {
  companyName: string;
  supportEmail: string;
  supportPhone: string;
  address: string;
  websiteUrl: string;
}

export interface EmailLayoutInput {
  branding: EmailBranding;
  preheader?: string;
  /** Small uppercase label top-right, e.g. "Consultation request". */
  label?: string;
  heading: string;
  bodyHtml: string;
  bodyText: string;
  cta?: { label: string; url: string } | null;
  summary?: { title: string; rows: Array<[string, string]> } | null;
  signoff?: string | null;
  footerNote?: string;
  /** Rendered as a footer link/line — set only for NEWSLETTER-kind sends. */
  unsubscribeUrl?: string;
}

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const BRAND = '#633585';
const ACCENT = '#EC008C';
const INK = '#18181b';
const BODY = '#3f3f46';
const MUTED = '#71717a';

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Only http(s), mailto: and tel: links ever make it into an email. */
export function safeUrl(url: string): string | null {
  const trimmed = url.trim();
  if (/^(https?:\/\/|mailto:|tel:)/i.test(trimmed) && !/[\s"'<>]/.test(trimmed)) return trimmed;
  return null;
}

function hostOf(url: string): string {
  try {
    return new URL(url).host.replace(/^www\./, '');
  } catch {
    return url;
  }
}

function wordmark(companyName: string): string {
  const first = escapeHtml(companyName.charAt(0));
  const rest = escapeHtml(companyName.slice(1));
  return `<span style="color:${ACCENT};">${first}</span>${rest}`;
}

export function renderEmailLayout(input: EmailLayoutInput): { html: string; text: string } {
  const { branding } = input;
  const ctaUrl = input.cta ? safeUrl(input.cta.url) : null;
  const preheader = input.preheader ? escapeHtml(input.preheader) : '';

  const summaryHtml =
    input.summary && input.summary.rows.length > 0
      ? `
        <tr>
          <td class="px" style="padding:4px 40px 12px 40px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#fafafb;border:1px solid #ececf0;border-radius:10px;">
              <tr><td style="padding:16px 20px 4px 20px;font-family:${FONT};font-size:11px;line-height:16px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:${MUTED};">${escapeHtml(input.summary.title)}</td></tr>
              ${input.summary.rows
                .map(
                  ([label, value], i, all) => `
              <tr><td style="padding:8px 20px ${i === all.length - 1 ? '16px' : '4px'} 20px;font-family:${FONT};">
                <div style="font-size:12px;line-height:18px;color:${MUTED};">${escapeHtml(label)}</div>
                <div style="font-size:14px;line-height:21px;color:${INK};white-space:pre-wrap;word-break:break-word;">${escapeHtml(value)}</div>
              </td></tr>`
                )
                .join('')}
            </table>
          </td>
        </tr>`
      : '';

  const ctaHtml = ctaUrl
    ? `
        <tr>
          <td class="px" style="padding:12px 40px 20px 40px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td style="border-radius:8px;background:${BRAND};" bgcolor="${BRAND}">
                  <a href="${escapeHtml(ctaUrl)}" target="_blank" style="display:inline-block;padding:12px 22px;font-family:${FONT};font-size:14px;line-height:20px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:8px;">${escapeHtml(input.cta!.label)}</a>
                </td>
              </tr>
            </table>
          </td>
        </tr>`
    : '';

  const contactLine = [branding.supportPhone, branding.supportEmail, hostOf(branding.websiteUrl)].filter(Boolean);
  const unsubUrl = input.unsubscribeUrl ? safeUrl(input.unsubscribeUrl) : null;

  const html = `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${escapeHtml(input.heading)}</title>
<style>
  @media only screen and (max-width: 620px) {
    .container { width: 100% !important; border-radius: 0 !important; }
    .px { padding-left: 24px !important; padding-right: 24px !important; }
  }
  a { color: ${BRAND}; }
</style>
</head>
<body style="margin:0;padding:0;background:#f4f4f6;-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;max-width:0;overflow:hidden;opacity:0;mso-hide:all;">${preheader}${'&#8203;&nbsp;'.repeat(40)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f4f4f6;">
  <tr>
    <td align="center" style="padding:32px 12px;">
      <table role="presentation" class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;background:#ffffff;border:1px solid #e7e7ec;border-radius:12px;">
        <tr><td style="height:4px;line-height:4px;font-size:0;background:${BRAND};border-radius:12px 12px 0 0;" bgcolor="${BRAND}">&nbsp;</td></tr>
        <tr>
          <td class="px" style="padding:26px 40px 0 40px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td style="font-family:${FONT};font-size:20px;line-height:26px;font-weight:800;letter-spacing:-0.02em;color:${INK};">${wordmark(branding.companyName)}</td>
                ${input.label ? `<td align="right" style="font-family:${FONT};font-size:11px;line-height:16px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:${MUTED};">${escapeHtml(input.label)}</td>` : ''}
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td class="px" style="padding:28px 40px 4px 40px;font-family:${FONT};">
            <h1 style="margin:0 0 18px 0;font-family:${FONT};font-size:22px;line-height:30px;font-weight:700;letter-spacing:-0.01em;color:${INK};">${escapeHtml(input.heading)}</h1>
            ${input.bodyHtml}
          </td>
        </tr>
        ${summaryHtml}
        ${ctaHtml}
        ${
          input.signoff
            ? `<tr><td class="px" style="padding:4px 40px 30px 40px;font-family:${FONT};font-size:15px;line-height:24px;color:${BODY};">${escapeHtml(input.signoff)}</td></tr>`
            : '<tr><td style="height:14px;line-height:14px;font-size:0;">&nbsp;</td></tr>'
        }
        <tr>
          <td class="px" style="padding:20px 40px 26px 40px;border-top:1px solid #efeff2;font-family:${FONT};font-size:12px;line-height:19px;color:${MUTED};">
            <strong style="color:${BODY};">${escapeHtml(branding.companyName)}</strong>${branding.address ? ` · ${escapeHtml(branding.address)}` : ''}<br>
            ${contactLine.map(escapeHtml).join(' · ')}
            ${input.footerNote ? `<br><br>${escapeHtml(input.footerNote)}` : ''}
            ${unsubUrl ? `<br><br><a href="${escapeHtml(unsubUrl)}" style="color:${MUTED};text-decoration:underline;">Unsubscribe</a>` : ''}
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;

  const textParts: string[] = [input.heading, '', input.bodyText.trim()];
  if (input.summary && input.summary.rows.length > 0) {
    textParts.push('', `${input.summary.title}:`);
    for (const [label, value] of input.summary.rows) textParts.push(`- ${label}: ${value}`);
  }
  if (ctaUrl && input.cta) textParts.push('', `${input.cta.label}: ${ctaUrl}`);
  if (input.signoff) textParts.push('', input.signoff);
  textParts.push('', '—', `${branding.companyName}${branding.address ? ` · ${branding.address}` : ''}`, contactLine.join(' · '));
  if (input.footerNote) textParts.push('', input.footerNote);
  if (unsubUrl) textParts.push('', `Unsubscribe: ${unsubUrl}`);

  return { html, text: textParts.join('\n') };
}
