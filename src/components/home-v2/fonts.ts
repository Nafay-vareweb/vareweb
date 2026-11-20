import { Bricolage_Grotesque, Instrument_Serif } from 'next/font/google';

// Display + accent faces for the homepage redesign only (the rest of the site
// keeps Inter). Self-hosted by next/font, so no third-party font request.
export const displayFont = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--hv-font-display',
  display: 'swap',
  axes: ['opsz', 'wdth'],
});

export const serifFont = Instrument_Serif({
  subsets: ['latin'],
  variable: '--hv-font-serif',
  display: 'swap',
  weight: '400',
  style: ['normal', 'italic'],
});
