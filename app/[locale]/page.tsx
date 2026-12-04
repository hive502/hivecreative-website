import { useTranslations } from 'next-intl';
import { unstable_setRequestLocale } from 'next-intl/server';

import HiveAssistantLanding from '@/components/HiveAssistantLanding';
import HiveProjectShowcase from '@/components/HiveProjectShowcase';
import SectionHeading from '@/components/SectionHeading';
import PricingCard from '@/components/PricingCard';
import CarePlanCard from '@/components/CarePlanCard';
import FaqAccordion from '@/components/FaqAccordion';
import { site } from '@/lib/assets';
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

      {/* Website builds: the web design offer, on the same ink band as the AI plans. */}
      <section id="pricing" className="band-ink section" aria-labelledby="pricing-title">
        <div className="shell">
          <SectionHeading
            id="pricing-title"
            label={t('pricing.eyebrow')}
            title={t('pricing.title')}
            intro={t('pricing.lede')}
          />

          <div className="mt-10 grid items-stretch gap-5 md:mt-12 lg:grid-cols-3">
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
          <p className="fine mt-8 max-w-3xl">
            {t('pricing.integrityNote')}{' '}
            <a href="#care" className="text-link text-on-ink">
              {t('pricing.seeCarePlans')}
            </a>
          </p>
        </div>
      </section>

      {/* Care Plans */}
      <section id="care" className="band-paper section" aria-labelledby="care-title">
        <div className="shell">
          <SectionHeading
            id="care-title"
            label={t('care.eyebrow')}
            title={t('care.title')}
            intro={t('care.lede')}
          />

          <div className="mt-10 grid items-stretch gap-5 md:mt-12 lg:grid-cols-3">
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

          <p className="fine mt-8">{t('care.note')}</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="band-cream section" aria-labelledby="faq-title">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            id="faq-title"
            label={t('faq.eyebrow')}
            title={t('faq.title')}
            intro={t('faq.lede')}
          />

          <div>
            <FaqAccordion items={faqs} defaultOpen={0} />
            <p className="fine mt-8">
              {t('faq.stillWondering')}{' '}
              <a href={`mailto:${site.email}`} className="text-link text-text">
                {t('faq.emailUs')} {site.email}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
