import localFont from 'next/font/local';

/**
 * Display font option: Geist (NEXT_PUBLIC_FONT=geist).
 * Next 14.2 has no Geist in next/font/google, so the variable woff2 comes from the
 * `geist` npm package and is loaded with next/font/local: copied into /_next at build
 * time, no runtime CDN.
 */
export const displayFont = localFont({
  src: '../../node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-display',
});

export const displayKey = 'geist';
