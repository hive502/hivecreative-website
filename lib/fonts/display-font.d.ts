/**
 * '@display-font' is a webpack alias set in next.config.mjs from NEXT_PUBLIC_FONT.
 * It points at one of lib/fonts/{sora,space-grotesk,geist}.ts, which all export this shape.
 */
declare module '@display-font' {
  import type { NextFontWithVariable } from 'next/dist/compiled/@next/font';
  export const displayFont: NextFontWithVariable;
  export const displayKey: 'sora' | 'space-grotesk' | 'geist';
}
