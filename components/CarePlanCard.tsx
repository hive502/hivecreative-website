import { Check } from 'lucide-react';

export type CarePlanCardProps = {
  name: string;
  monthly: string;
  yearly: string;
  saving: string;
  tagline: string;
  features: string[];
  /** e.g. "/mo" */
  perMonth: string;
  /** e.g. "or" placed before the annual price */
  orLabel: string;
  /** e.g. "Choose", combined with the plan name for the CTA */
  chooseLabel: string;
  badge?: string;
  featured?: boolean;
  /** Stripe Payment Link for the recurring subscription. */
  checkoutUrl?: string;
};

/**
 * Recurring Care Plan card, sitting on the paper band. Cream card by default, ink card
 * for the recommended plan. Same structure and type scale as PricingCard.
 */
export default function CarePlanCard({
  name,
  monthly,
  yearly,
  saving,
  tagline,
  features,
  perMonth,
  orLabel,
  chooseLabel,
  badge,
  featured = false,
  checkoutUrl,
}: CarePlanCardProps) {
  const href = checkoutUrl ?? '#contact';
  const external = checkoutUrl ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  const muted = featured ? 'text-on-ink-muted' : 'text-text-muted';

  return (
    <article
      className={[
        'flex h-full flex-col rounded-md border p-6 sm:p-8',
        featured ? 'border-ink bg-ink text-on-ink' : 'border-line bg-cream text-text',
      ].join(' ')}
    >
      <div className="flex min-h-[1.75rem] items-center justify-between gap-3">
        <h3 className="text-[1.6rem] font-extrabold tracking-[-0.03em]">{name}</h3>
        {badge && <span className="tag">{badge}</span>}
      </div>
      <p className={`mt-2 min-h-[3rem] leading-snug ${muted}`}>{tagline}</p>

      <p className="mt-6 flex items-baseline gap-1.5">
        <span className="text-[2.75rem] font-extrabold leading-none tracking-[-0.04em]">{monthly}</span>
        <span className={`font-bold ${muted}`}>{perMonth}</span>
      </p>
      <p className={`mt-3 text-sm ${muted}`}>
        {orLabel} <strong className={featured ? 'text-on-ink' : 'text-text'}>{yearly}</strong>
        <span className={`ml-2 font-bold ${featured ? 'text-apricot' : 'text-clay'}`}>{saving}</span>
      </p>

      <ul className={`my-7 flex-1 space-y-3 border-t pt-6 ${featured ? 'border-line-ink' : 'border-line'}`}>
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <Check
              className={`mt-0.5 h-4 w-4 shrink-0 stroke-[2.5] ${featured ? 'text-apricot' : 'text-clay'}`}
              aria-hidden
            />
            <span className="leading-snug">{feature}</span>
          </li>
        ))}
      </ul>

      <a href={href} {...external} className={featured ? 'btn-primary w-full' : 'btn-secondary w-full'}>
        {chooseLabel} {name}
      </a>
    </article>
  );
}
