import { Sora } from 'next/font/google';

/**
 * Display font option: Sora (NEXT_PUBLIC_FONT=sora, the default).
 * Variable font, so one file covers every weight. How the switch works: README.md.
 */
export const displayFont = Sora({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-display',
});

export const displayKey = 'sora';
