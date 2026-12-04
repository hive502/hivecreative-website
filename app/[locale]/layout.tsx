import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { displayFont, displayKey } from '@display-font';
import { notFound } from 'next/navigation';
import ScrollReveal from '@/components/ScrollReveal';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, unstable_setRequestLocale } from 'next-intl/server';

import '../globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { site, src } from '@/lib/assets';
import { locales, isLocale, type Locale } from '@/i18n';

/**
 * Type: one display font for headings and UI, Plus Jakarta Sans for running text.
 *
 * The display font (Sora, Space Grotesk or Geist) is picked at build time by
 * NEXT_PUBLIC_FONT, resolved in next.config.mjs to one module in lib/fonts/. Plus
 * Jakarta Sans stays on paragraphs and list items: calmer than the display faces at
 * small sizes. Both are variable fonts (one file each), with Latin Extended so every
 * Spanish accent (á é í ó ú ñ ü ¿ ¡) is drawn by the font. next/font serves them from
 * /_next, so the static export makes no font request to Google at runtime.
 */
const body = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-sans',
});

/** Prerender both locales at build time. Required by output: 'export'. */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'meta' });

  return {
    metadataBase: new URL(site.url),
    title: { default: t('title'), template: `%s | ${site.name}` },
    description: t('description'),
    alternates: {
      canonical: `/${locale}/`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}/`])),
    },
    openGraph: {
      title: t('ogTitle'),
      description: t('ogDescription'),
      url: `${site.url}/${locale}/`,
      siteName: site.name,
      locale: locale === 'es' ? 'es_ES' : 'en_US',
      type: 'website',
      images: [{ url: src('social'), width: 2688, height: 1536, alt: site.name }],
    },
    twitter: {
      card: 'summary_large_image',
      images: [src('social')],
    },
    icons: { icon: '/brand/logo-mark.svg', apple: '/brand/logo-icon.png' },
  };
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: Readonly<{ children: React.ReactNode; params: { locale: string } }>) {
  if (!isLocale(locale)) notFound();

  // Opts this route into static rendering. Without it, next-intl treats the tree as
  // dynamic and the export step fails.
  unstable_setRequestLocale(locale as Locale);

  const messages = await getMessages();

  return (
    <html lang={locale} data-font={displayKey} className={`${body.variable} ${displayFont.variable}`}>
      <body className="font-sans">
        <NextIntlClientProvider messages={messages}>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60]
                       focus:rounded-sm focus:bg-apricot focus:px-4 focus:py-2 focus:font-bold focus:text-apricot-ink"
          >
            {locale === 'es' ? 'Ir al contenido' : 'Skip to content'}
          </a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <ScrollReveal />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
