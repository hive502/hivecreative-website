'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { locales, type Locale } from '@/i18n';

/**
 * EN / ES switch.
 *
 * Renders real <Link> elements rather than a router.push, so each option is a genuine
 * URL: crawlable, right-clickable, and openable in a new tab. That matters because on a
 * static export /en and /es are two separately prerendered pages, not one page with a
 * state flag.
 *
 * The current path is preserved across the switch by swapping only the first segment,
 * so a visitor deep in the page stays where they were.
 */
export default function LanguageToggle({ className = '' }: { className?: string }) {
  const pathname = usePathname();
  const active = useLocale() as Locale;
  const t = useTranslations('language');

  /** /es/pricing -> /en/pricing. Falls back to the locale root. */
  const hrefFor = (locale: Locale) => {
    const segments = (pathname || '/').split('/').filter(Boolean);
    if (segments.length && locales.includes(segments[0] as Locale)) {
      segments[0] = locale;
    } else {
      segments.unshift(locale);
    }
    return `/${segments.join('/')}`;
  };

  return (
    <div
      className={`inline-flex items-center gap-0.5 rounded-sm border border-line-ink p-0.5 ${className}`}
      role="group"
      aria-label={t('label')}
    >
      {locales.map((locale) => {
        const isActive = locale === active;
        return (
          <Link
            key={locale}
            href={hrefFor(locale)}
            /* No hrefLang here: next/link passes it through verbatim, so it emits the
               camelCase attribute, which is invalid HTML. The proper hreflang signals
               are the <link rel="alternate"> tags generated from metadata.alternates
               in app/[locale]/layout.tsx, which is what crawlers read anyway. */
            aria-current={isActive ? 'true' : undefined}
            className={[
              'rounded-[0.25rem] px-2.5 py-1.5 text-xs font-extrabold uppercase tracking-wider transition-colors',
              isActive
                ? 'bg-apricot text-apricot-ink'
                : 'text-on-ink-muted hover:text-apricot',
            ].join(' ')}
          >
            {locale}
          </Link>
        );
      })}
    </div>
  );
}
