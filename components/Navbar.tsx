'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowRight, Menu, X } from 'lucide-react';
import Logo from '@/components/Logo';
import LanguageToggle from '@/components/LanguageToggle';

/**
 * The one site header. There is no other nav anywhere in the tree: layout.tsx renders
 * this once, above every page.
 *
 * Always visible (sticky). It keeps the scroll behaviour of the original bar, restyled
 * for the ink design:
 *   top        h-20, solid ink, larger mark, no hairline
 *   scrolled   h-16, translucent ink with backdrop blur, smaller mark, hairline
 * Both states come from one `scrolled` flag and a shared 300ms transition.
 *
 * If you change the heights, update `scroll-padding-top` in app/globals.css so anchor
 * jumps (#pricing, #faq) do not land under the header.
 */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = useTranslations('nav');
  const locale = useLocale();
  const home = `/${locale}/`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Anchors are prefixed with the locale root so they also work from any future subpage.
  const links = [
    { label: t('home'), href: home },
    { label: t('aiPlans'), href: `${home}#ai-plans` },
    { label: t('pricing'), href: `${home}#pricing` },
    { label: t('work'), href: `${home}#work` },
    { label: t('faq'), href: `${home}#faq` },
    { label: t('contact'), href: `${home}#contact` },
  ];

  const compact = scrolled || open;

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b text-on-ink transition-all duration-300 ${
        open
          ? 'border-[color-mix(in_srgb,var(--line-ink)_70%,transparent)] bg-ink'
          : scrolled
            ? 'border-[color-mix(in_srgb,var(--line-ink)_70%,transparent)] bg-[color-mix(in_srgb,var(--ink)_82%,transparent)] shadow-[0_0.5rem_2rem_#060f1960] backdrop-blur-md'
            : 'border-transparent bg-ink'
      }`}
    >
      <nav
        className={`shell flex items-center justify-between gap-4 transition-all duration-300 ${
          compact ? 'h-16' : 'h-16 md:h-20'
        }`}
      >
        <Link href={home} className="flex shrink-0 items-center" aria-label={t('homeAria')}>
          <Logo
            title=""
            className="!gap-2.5"
            iconClassName={`shrink-0 transition-all duration-300 ${
              compact ? 'h-8 w-8' : 'h-8 w-8 md:h-10 md:w-10'
            }`}
            textClassName={`transition-all duration-300 ${
              compact ? 'text-xl' : 'text-xl md:text-[1.55rem]'
            }`}
          />
        </Link>

        <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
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
          <Link href={`${home}#contact`} className="btn-primary">
            {t('cta')}
            <ArrowRight className="h-4 w-4" aria-hidden />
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
            className="flex h-11 w-11 items-center justify-center rounded-sm border border-line-ink text-on-ink transition-colors hover:border-apricot hover:text-apricot"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-nav" className="border-t border-[color-mix(in_srgb,var(--line-ink)_70%,transparent)] lg:hidden">
          <div className="shell pb-7 pt-2">
            <ul className="flex flex-col">
              {links.map((link) => (
                <li key={link.href} className="border-b border-[color-mix(in_srgb,var(--line-ink)_50%,transparent)]">
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 text-lg font-bold text-on-ink transition-colors hover:text-apricot"
                  >
                    {link.label}
                    <ArrowRight className="h-4 w-4 text-on-ink-muted" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={`${home}#contact`}
              onClick={() => setOpen(false)}
              className="btn-primary mt-6 w-full"
            >
              {t('cta')}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
