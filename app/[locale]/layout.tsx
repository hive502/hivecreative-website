import type { Metadata } from 'next';
import { Instrument_Serif, Plus_Jakarta_Sans } from 'next/font/google';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, unstable_setRequestLocale } from 'next-intl/server';

import '../globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { site, src } from '@/lib/assets';
import { locales, isLocale, type Locale } from '@/i18n';

/**
 * Type pairing: Plus Jakarta Sans + Instrument Serif italic.
 *
 * Plus Jakarta Sans is a modern geometric grotesk: crisp at display sizes, calm in body
 * copy, with full Latin Extended so every Spanish accent (á é í ó ú ñ ü ¿ ¡) is drawn
 * by the font, not faked. Instrument Serif italic is the editorial accent for the
 * <em> words in headings and the logo, replacing Georgia.
 *
 * Only the weights in use are loaded; every extra weight is another file on the
 * critical path.
 *   400 body copy
 *   500 supporting labels and captions
 *   700 buttons and card titles
 *   800 display headings (font-extrabold)
 * Nothing uses 600, so font-semibold would be synthesised: add the weight here first.
 * next/font downloads both families at build time and serves them from /_next, so the
 * static export makes no request to Google at runtime.
 */
const sans = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  weight: ['400', '500', '700', '800'],
  variable: '--font-sans',
});

const serif = Instrument_Serif({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  weight: '400',
  style: 'italic',
  variable: '--font-accent',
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
    <html lang={locale} className={`${sans.variable} ${serif.variable}`}>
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
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
