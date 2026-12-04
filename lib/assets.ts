/**
 * Central asset registry.
 *
 * The on-page logo is inline SVG (components/Logo.tsx). public/brand/logo-mark.svg is
 * the same mark as the favicon; public/brand/logo-icon.png survives only as the
 * apple-touch icon. Portfolio screenshots are referenced directly by
 * components/HiveProjectShowcase.tsx.
 *
 * scripts/fetch-assets.sh runs as `prebuild` and guarantees the social card exists in
 * public/images before next build, so the static export always self-hosts it.
 */

export const images = {
  /** Social share card. Never rendered on the page itself. */
  social: {
    remote:
      'https://d8j0ntlcm91z4.cloudfront.net/user_3HEB9Aj6pYwybMvL0c7StZffjFh/hf_20260809_004022_3527910b-1c76-4df9-9f86-7de47666b05d.png',
    local: '/images/geo-social.png',
  },
} as const;

type ImageSource = 'local' | 'remote';

/** 'local' always: the prebuild script guarantees these exist before next build. */
const IMAGE_SOURCE = 'local' as ImageSource;

export const src = (key: keyof typeof images) => images[key][IMAGE_SOURCE];

export const site = {
  name: 'Hive Creative',
  domain: 'hivecreative.site',
  url: 'https://hivecreative.site',
  email: 'info@hivecreative.site',
} as const;
