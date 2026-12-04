import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Mail } from 'lucide-react';
import Logo from '@/components/Logo';
import { site } from '@/lib/assets';

export default function Footer() {
  const t = useTranslations();
  const locale = useLocale();

  const links = [
    { label: t('nav.aiPlans'), href: '#ai-plans' },
    { label: t('nav.pricing'), href: '#pricing' },
    { label: t('nav.work'), href: '#work' },
    { label: t('nav.faq'), href: '#faq' },
  ];

  return (
    <footer id="contact" className="band-ink">
      {/* Closing call to action */}
      <div className="shell section grid items-end gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <div>
          <p className="label">{t('nav.contact')}</p>
          <h2 className="h2 mt-3 max-w-3xl">{t('footer.ctaTitle')}</h2>
          <p className="intro mt-5">{t('footer.ctaBody')}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start">
          <a href={`mailto:${site.email}`} className="btn-primary">
            <Mail className="h-4 w-4" aria-hidden />
            {t('footer.ctaPrimary')}
          </a>
          <a href="#ai-plans" className="btn-secondary">
            {t('footer.ctaSecondary')}
          </a>
          <p className="fine mt-1">{site.email}</p>
        </div>
      </div>

      {/* Footer body */}
      <div className="border-t border-line-ink">
        <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo title={site.name} iconClassName="h-9 w-9" textClassName="text-[1.4rem]" />
            <p className="fine mt-5 max-w-sm">{t('footer.blurb')}</p>
          </div>

          <nav aria-label={t('nav.footerNav')}>
            <h3 className="label">{t('footer.explore')}</h3>
            <ul className="mt-5 space-y-3">
              <li>
                <Link href={`/${locale}/`} className="text-[0.95rem] text-on-ink-muted transition-colors hover:text-apricot">
                  {t('nav.home')}
                </Link>
              </li>
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.95rem] text-on-ink-muted transition-colors hover:text-apricot"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="label">{t('footer.getInTouch')}</h3>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="text-[0.95rem] text-on-ink-muted transition-colors hover:text-apricot"
                >
                  {site.email}
                </a>
              </li>
              <li className="text-[0.95rem] text-on-ink-muted">{site.domain}</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-line-ink">
        <div className="shell flex flex-col justify-between gap-2 py-6 text-sm text-on-ink-muted sm:flex-row">
          <p>
            © 2026 {site.name}. {t('footer.rights')}
          </p>
          <p>{t('footer.tagline')}</p>
        </div>
      </div>
    </footer>
  );
}
