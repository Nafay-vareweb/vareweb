import { escapeHtml } from '@/lib/server/email/layout';

// The deliberately tiny syntax admins write email bodies in:
//   {{firstName}}                     — a variable (always HTML-escaped)
//   {{#preferredDate}}…{{/preferredDate}} — only if the variable has a value
//   {{^company}}…{{/company}}         — only if it's empty
//   **bold**                          — bold (template text only)
//   blank line                        — new paragraph
//   lines starting with "- "          — bullet list
// Template text is escaped before markup is applied and variable values
// are substituted last, so nothing a visitor typed can become markup.

export type TemplateVars = Record<string, string>;

const VAR_RE = /\{\{\s*([a-zA-Z][a-zA-Z0-9_]*)\s*\}\}/g;
// Innermost-first: the body may not contain another opening tag.
const SECTION_RE = /\{\{([#^])([a-zA-Z][a-zA-Z0-9_]*)\}\}((?:(?!\{\{[#^])[\s\S])*?)\{\{\/\2\}\}/;
const TAG_NAMES_RE = /\{\{\s*[#^/]?\s*([a-zA-Z][a-zA-Z0-9_]*)\s*\}\}/g;

export function resolveSections(template: string, vars: TemplateVars): string {
  let out = template;
  for (let guard = 0; guard < 100; guard++) {
    const m = SECTION_RE.exec(out);
    if (!m) break;
    const [whole, kind, name, inner] = m;
    const truthy = Boolean(vars[name]?.trim());
    const keep = kind === '#' ? truthy : !truthy;
    out = out.slice(0, m.index) + (keep ? inner : '') + out.slice(m.index + whole.length);
  }
  return out;
}

/** Plain interpolation (subjects, preheaders, headings, CTA labels). */
export function interpolate(template: string, vars: TemplateVars): string {
  return resolveSections(template, vars)
    .replace(VAR_RE, (_, name: string) => vars[name] ?? '')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

const P_STYLE = "margin:0 0 16px 0;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;font-size:15px;line-height:24px;color:#3f3f46;";
const UL_STYLE = "margin:0 0 16px 0;padding:0 0 0 20px;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;font-size:15px;line-height:24px;color:#3f3f46;";
const LI_STYLE = 'margin:0 0 6px 0;';
const BULLET_RE = /^\s*[-•]\s+/;

export function renderTemplateBody(template: string, vars: TemplateVars): { html: string; text: string } {
  const resolved = resolveSections(template.replace(/\r\n/g, '\n'), vars);
  const blocks = resolved
    .split(/\n{2,}/)
    .map((b) => b.replace(/^\n+|\n+$/g, ''))
    .filter((b) => b.trim().length > 0);

  const inlineHtml = (raw: string) =>
    escapeHtml(raw)
      .replace(/\*\*(.+?)\*\*/g, '<strong style="color:#18181b;font-weight:600;">$1</strong>')
      .replace(VAR_RE, (_, name: string) => escapeHtml(vars[name] ?? ''));

  const inlineText = (raw: string) => raw.replace(/\*\*(.+?)\*\*/g, '$1').replace(VAR_RE, (_, name: string) => vars[name] ?? '');

  const htmlParts: string[] = [];
  const textParts: string[] = [];

  for (const block of blocks) {
    // A block can mix a lead-in line with a list ("Next steps:\n- …\n- …").
    const lines = block.split('\n');
    let run: string[] = [];
    let runIsList = false;
    const flush = () => {
      if (run.length === 0) return;
      if (runIsList) {
        htmlParts.push(`<ul style="${UL_STYLE}">${run.map((l) => `<li style="${LI_STYLE}">${inlineHtml(l.replace(BULLET_RE, ''))}</li>`).join('')}</ul>`);
        textParts.push(run.map((l) => `- ${inlineText(l.replace(BULLET_RE, '')).trim()}`).join('\n'));
      } else {
        htmlParts.push(`<p style="${P_STYLE}">${run.map(inlineHtml).join('<br>')}</p>`);
        textParts.push(run.map((l) => inlineText(l).trim()).join('\n'));
      }
      run = [];
    };
    for (const line of lines) {
      const isList = BULLET_RE.test(line);
      if (run.length > 0 && isList !== runIsList) flush();
      runIsList = isList;
      run.push(line);
    }
    flush();
  }

  return { html: htmlParts.join('\n'), text: textParts.join('\n\n') };
}

/**
 * Template validation for the admin editor: every tag must name a known
 * variable and sections must be balanced. Returns human-readable problems.
 */
export function validateTemplate(source: string, allowed: string[]): string[] {
  const problems: string[] = [];
  const allowedSet = new Set(allowed);
  const unknown = new Set<string>();
  for (const m of source.matchAll(TAG_NAMES_RE)) {
    if (!allowedSet.has(m[1])) unknown.add(m[1]);
  }
  if (unknown.size > 0) {
    problems.push(`Unknown variable${unknown.size > 1 ? 's' : ''}: ${[...unknown].map((u) => `{{${u}}}`).join(', ')}`);
  }
  const allTruthy = Object.fromEntries(allowed.map((n) => [n, 'x']));
  const leftover = resolveSections(source, allTruthy);
  if (/\{\{\s*[#^/]/.test(leftover)) {
    problems.push('A conditional section is not closed properly — every {{#name}} or {{^name}} needs a matching {{/name}}.');
  }
  return problems;
}
