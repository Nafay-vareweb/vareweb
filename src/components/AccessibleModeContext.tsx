'use client';

import { createContext, useContext } from 'react';

// Client-portal pages are built for clients aged 60-70: solid black text,
// thick borders, big icons. The shared components (ClientProjectForm,
// ClientWebsiteForm, ClientPagesManager, ClientCredentialsManager) are also
// reused by the compact admin/employee views, so rather than threading an
// `accessible` prop through every call site, this Context lets the
// client-portal dashboard layout switch the theme on once for its whole
// subtree — admin/employee trees never provide it, so they stay compact by
// default (useContext falls back to `false`).
const AccessibleModeContext = createContext(false);

export function AccessibleModeProvider({ children }: { children: React.ReactNode }) {
  return <AccessibleModeContext.Provider value={true}>{children}</AccessibleModeContext.Provider>;
}

export function useAccessibleMode(): boolean {
  return useContext(AccessibleModeContext);
}

// Small class-string helper so call sites read as one line instead of a
// ternary soup: accessibleCx(accessible, 'compact classes', 'big classes').
export function accessibleCx(accessible: boolean, compact: string, big: string): string {
  return accessible ? big : compact;
}

// Applied to every editable Input/Textarea/select in accessible mode — solid
// black border (not the shadcn default's faint `border-input`) and larger
// text, so the field itself is as legible as its label.
export const ACCESSIBLE_FIELD_CLASS = 'border-2 border-black dark:border-white text-lg';
