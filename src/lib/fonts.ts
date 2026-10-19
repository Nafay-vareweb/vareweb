import { Fraunces } from 'next/font/google';

// Display serif for the console sign-in page and its loading screen.
// Loaded only by the components that import it, so the public site and
// the dashboards don't pay for it.
export const displaySerif = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  display: 'swap',
});
