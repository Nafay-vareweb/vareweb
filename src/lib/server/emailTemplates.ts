/**
 * Renders a list of label/value pairs into the `.field`/`.label`/`.value`
 * markup that `generateEmailHTML` (src/lib/email.ts) already styles.
 * Empty/undefined values are skipped.
 */
export function renderFields(fields: Array<[label: string, value: string | undefined]>): string {
  return fields
    .filter(([, value]) => Boolean(value && value.trim()))
    .map(
      ([label, value]) => `
    <div class="field">
      <div class="label">${escapeHtml(label)}</div>
      <div class="value">${escapeHtml(value!)}</div>
    </div>`
    )
    .join('\n');
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
