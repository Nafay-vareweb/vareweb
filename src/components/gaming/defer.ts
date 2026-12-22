import type { CSSProperties } from 'react';

/**
 * Style for a section marked .gx-defer: the browser skips its layout and paint until it
 * nears the screen (content-visibility: auto). Everything below the 420vh hero starts far
 * off screen, so this takes most of the page out of the first render.
 *
 * The numbers are the section's measured height on a phone, a tablet and a desktop. They
 * hold its place until it first renders (after that the browser remembers the real
 * height), so the scrollbar stays put. Re-measure if a section grows a lot.
 */
export function deferred(phone: number, tablet: number, desktop: number): CSSProperties {
  return { '--gx-h-sm': `${phone}px`, '--gx-h-md': `${tablet}px`, '--gx-h-lg': `${desktop}px` } as CSSProperties;
}
