'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Menu, X } from 'lucide-react';
import Logo from '@/components/Logo';
import LanguageToggle from '@/components/LanguageToggle';

/**
 * Site header. An ink bar that continues straight into the ink hero, so the top of the
 * page reads as one surface. It gains a hairline once the page scrolls.
 *
 * If you change its height, update `scroll-padding-top` in app/globals.css so anchor
 * jumps (#pricing, #faq) do not land under the header.
 */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = useTranslations('nav');
  const locale = useLocale();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Section anchors stay relative so they work on whichever locale page is rendered.
  const links = [
    { label: t('aiPlans'), href: '#ai-plans' },
    { label: t('pricing'), href: '#pricing' },
    { label: t('work'), href: '#work' },
    { label: t('faq'), href: '#faq' },
    { label: t('contact'), href: '#contact' },
  ];

  return (
    <header
      className={`band-ink sticky top-0 z-50 w-full border-b transition-colors duration-300 ${
        scrolled || open ? 'border-line-ink' : 'border-transparent'
      }`}
    >
      <nav className="shell flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
        <Link href={`/${locale}/`} className="flex shrink-0 items-center" aria-label={t('homeAria')}>
          <Logo
            title=""
            className="!gap-2.5"
            iconClassName="h-8 w-8 shrink-0 md:h-9 md:w-9"
            textClassName="text-xl md:text-[1.4rem]"
          />
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-[0.95rem] font-bold text-on-ink-muted transition-colors hover:text-apricot"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageToggle />
          <Link href="#contact" className="btn-primary">
            {t('cta')}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t('closeMenu') : t('openMenu')}
            className="flex h-11 w-11 items-center justify-center rounded-sm text-on-ink transition-colors hover:text-apricot"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-nav" className="band-ink border-t border-line-ink lg:hidden">
          <div className="shell pb-6 pt-3">
            <ul className="flex flex-col">
              {links.map((link) => (
                <li key={link.href} className="border-b border-line-ink/60">
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3.5 text-lg font-bold text-on-ink transition-colors hover:text-apricot"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="#contact" onClick={() => setOpen(false)} className="btn-primary mt-5 w-full">
              {t('cta')}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
