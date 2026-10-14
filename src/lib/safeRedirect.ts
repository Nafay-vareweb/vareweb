/**
 * Where to go after signing in. Only a same-site path inside the area being
 * signed into is accepted; anything else (another site, "//evil.com",
 * "/\evil.com", "javascript:", encoded tricks) falls back to the area's
 * home. Stops the ?redirect= parameter being used as an open redirect.
 */
export function safeRedirectPath(value: string | null | undefined, home: string): string {
  if (!value || value.length > 2048) return home;
  if (!value.startsWith('/') || value.startsWith('//')) return home;
  // Backslashes and control characters are normalized into "//" or
  // stripped by browsers — refuse them outright.
  if (/[\\\u0000-\u001f\u007f]/.test(value)) return home;
  let url: URL;
  try {
    url = new URL(value, 'https://placeholder.invalid');
  } catch {
    return home;
  }
  if (url.origin !== 'https://placeholder.invalid') return home;
  const path = url.pathname;
  if (path !== home && !path.startsWith(`${home}/`)) return home;
  if (path === `${home}/login`) return home;
  return `${path}${url.search}${url.hash}`;
}
