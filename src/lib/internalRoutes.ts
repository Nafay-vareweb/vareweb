// Signed-in internal areas (admin dashboard, employee portal, client
// portal). They get no marketing tags, chat widget, promo banner or public
// footer, and they're never indexed. Shared by client components and
// server-side code so the list can't drift between them.
export const INTERNAL_PATH_PREFIXES = ['/admin', '/portal', '/client-portal'] as const;

export function isInternalPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  return INTERNAL_PATH_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}
