const LINE_SEPARATOR = new RegExp(String.fromCharCode(0x2028), 'g');
const PARAGRAPH_SEPARATOR = new RegExp(String.fromCharCode(0x2029), 'g');

/**
 * JSON for an inline <script type="application/ld+json">. JSON.stringify
 * alone leaves "</script>" and "<!--" intact, so a blog title or FAQ answer
 * containing them could close the tag and inject markup. Escaping < > & as
 * < etc. keeps the JSON identical for parsers while making the text
 * inert for the HTML parser.
 */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(LINE_SEPARATOR, '\\u2028')
    .replace(PARAGRAPH_SEPARATOR, '\\u2029');
}
