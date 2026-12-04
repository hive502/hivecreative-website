import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { unstable_setRequestLocale } from 'next-intl/server';
import {
  ArrowRight,
} from 'lucide-react';

import HiveAssistantLanding from '@/components/HiveAssistantLanding';
import HiveProjectShowcase from '@/components/HiveProjectShowcase';
import SectionHeading from '@/components/SectionHeading';
import PricingCard from '@/components/PricingCard';
import CarePlanCard from '@/components/CarePlanCard';
import FaqAccordion from '@/components/FaqAccordion';
import { photos, site } from '@/lib/assets';
import { BUILD_CHECKOUT_URLS, CARE_CHECKOUT_URLS } from '@/lib/stripe';
import { locales, type Locale } from '@/i18n';


/** Types for the arrays pulled out of the message bundle with t.raw(). */
type BuildPlan = { name: string; price: string; tagline: string; features: string[]; cta: string };
type CarePlan = {
  name: string;
  monthly: string;
  yearly: string;
  saving: string;
  tagline: string;
  features: string[];
};
type Faq = { q: string; a: string };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function HomePage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale as Locale);

  const t = useTranslations();
  const buildPlans = t.raw('pricing.plans') as BuildPlan[];
  const carePlans = t.raw('care.plans') as CarePlan[];
  const faqs = (t.raw('faq.items') as Faq[]).map((f) => ({ question: f.q, answer: f.a }));

  return (
    <>
      <HiveAssistantLanding locale={locale === 'es' ? 'es' : 'en'} />
      <HiveProjectShowcase locale={locale === 'es' ? 'es' : 'en'} />

      <section id="pricing" className="border-y border-brand-navy/10 bg-paper-fade py-24 md:py-32 lg:py-40">
        <div className="container">
          <SectionHeading
            eyebrow={t('pricing.eyebrow')}
            title={t('pricing.title')}
            lede={t('pricing.lede')}
          />

          <div className="mt-20 grid items-stretch gap-10 lg:grid-cols-3 lg:gap-8">
            {buildPlans.map((plan, i) => (
              <PricingCard
                key={plan.name}
                name={plan.name}
                price={plan.price}
                tagline={plan.tagline}
                features={plan.features}
                ctaLabel={plan.cta}
                priceSuffix={t('pricing.priceSuffix')}
                footnote={t('pricing.cardFootnote')}
                badge={t('pricing.mostPopular')}
                featured={i === 1}
                checkoutUrl={BUILD_CHECKOUT_URLS[i]}
              />
            ))}
          </div>

          {/* Pricing integrity: the Care Plan is a separate, required charge. */}
          <p className="mx-auto mt-12 max-w-3xl rounded-2xl border border-brand-navy/10 bg-white px-6 py-5 text-center text-sm font-medium leading-relaxed text-brand-navy/70">
            {t('pricing.integrityNote')}{' '}
            <a
              href="#care"
              className="font-bold text-brand-tangerine underline-offset-4 hover:underline"
            >
              {t('pricing.seeCarePlans')}
            </a>
          </p>
        </div>
      </section>

      {/* ───────────────── 6. CARE PLANS ───────────────── */}
      <section id="care" className="bg-white py-24 md:py-32 lg:py-40">
        <div className="container">
          <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
            <div className="order-2 mx-auto w-full max-w-md overflow-hidden rounded-2xl shadow-xl lg:order-1 lg:max-w-none">
              <Image
                src={photos.about}
                alt={t('care.imageAlt')}
                width={1152}
                height={1728}
                loading="lazy"
                sizes="(max-width: 1024px) 90vw, 46vw"
                className="aspect-[4/5] h-full w-full rounded-2xl object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <SectionHeading
                eyebrow={t('care.eyebrow')}
                title={t('care.title')}
                lede={t('care.lede')}
                align="left"
              />
            </div>
          </div>

          <div className="mt-24 grid items-stretch gap-10 lg:grid-cols-3 lg:gap-8">
            {carePlans.map((plan, i) => (
              <CarePlanCard
                key={plan.name}
                name={plan.name}
                monthly={plan.monthly}
                yearly={plan.yearly}
                saving={plan.saving}
                tagline={plan.tagline}
                features={plan.features}
                perMonth={t('care.perMonth')}
                orLabel={t('care.orYearly')}
                chooseLabel={t('care.choose')}
                badge={i === 1 ? t('care.recommended') : undefined}
                featured={i === 1}
                checkoutUrl={CARE_CHECKOUT_URLS[i]}
              />
            ))}
          </div>

          <p className="mt-12 text-center text-sm font-medium text-brand-navy/55">
            {t('care.note')}
          </p>
        </div>
      </section>

      {/* ───────────────── 7. FAQ ───────────────── */}
      <section id="faq" className="border-t border-brand-navy/10 bg-brand-bg py-24 md:py-32 lg:py-40">
        <div className="container">
          <SectionHeading eyebrow={t('faq.eyebrow')} title={t('faq.title')} lede={t('faq.lede')} />

          <div className="mx-auto mt-20 max-w-3xl">
            <FaqAccordion items={faqs} defaultOpen={0} />

            <p className="mt-10 text-center text-[0.975rem] font-medium text-brand-navy/60">
              {t('faq.stillWondering')}{' '}
              <a
                href={`mailto:${site.email}`}
                className="font-bold text-brand-tangerine underline-offset-4 hover:underline"
              >
                {t('faq.emailUs')} {site.email}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
