import path from 'node:path';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n.ts');

/**
 * Display font switch, the ONE place it is decided.
 * NEXT_PUBLIC_FONT = sora | space-grotesk | geist (default sora; anything else falls back
 * to sora). The import '@display-font' resolves to lib/fonts/<choice>.ts, so only the
 * chosen font is compiled, emitted and preloaded.
 */
const DISPLAY_FONTS = ['sora', 'space-grotesk', 'geist'];
const requestedFont = (process.env.NEXT_PUBLIC_FONT || '').trim().toLowerCase();
const displayFont = DISPLAY_FONTS.includes(requestedFont) ? requestedFont : 'sora';
if (requestedFont && requestedFont !== displayFont) {
  console.warn(`NEXT_PUBLIC_FONT="${requestedFont}" is not one of ${DISPLAY_FONTS.join(', ')}; using sora.`);
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  /**
   * Static export: `next build` emits a complete static site to ./out with no Node
   * server required. This is what Cloudflare serves.
   *
   * Constraints this puts on the codebase (all currently satisfied):
   *   - no API routes, route handlers, or server actions
   *   - middleware.ts is inert (see the note at the top of that file)
   *   - every dynamic segment needs generateStaticParams, which app/[locale] provides
   *   - no ISR / revalidate, no cookies() or headers()
   */
  output: 'export',

  images: {
    /**
     * REQUIRED for output: 'export'. The default next/image loader optimises on demand
     * via a Node server, which a static host doesn't have. With this, next/image
     * renders a plain <img> and serves the source file as-is, so keep files in /public
     * reasonably sized.
     */
    unoptimized: true,
  },

  /** Emits /en/index.html rather than /en.html, keeping directory-style URLs stable. */
  trailingSlash: true,

  typescript: { ignoreBuildErrors: false },

  webpack(config) {
    config.resolve.alias['@display-font$'] = path.resolve(process.cwd(), 'lib/fonts', `${displayFont}.ts`);
    // Key the persistent build cache on the font, or a switch would reuse the old one.
    if (config.cache && typeof config.cache === 'object') {
      config.cache.version = `${config.cache.version || ''}|font:${displayFont}`;
    }
    return config;
  },
};

export default withNextIntl(nextConfig);
