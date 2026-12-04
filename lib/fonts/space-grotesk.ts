import { Space_Grotesk } from 'next/font/google';

/**
 * Display font option: Space Grotesk (NEXT_PUBLIC_FONT=space-grotesk).
 * Variable font (300 to 700). Requests for 800 resolve to the 700 face, never a faux bold.
 */
export const displayFont = Space_Grotesk({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-display',
});

export const displayKey = 'space-grotesk';
