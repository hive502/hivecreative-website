import { Check } from 'lucide-react';

export type PricingCardProps = {
  name: string;
  price: string;
  tagline: string;
  features: string[];
  ctaLabel: string;
  /** Copy shown under the price, e.g. "one-off build". */
  priceSuffix: string;
  /** Reminder that the Care Plan is a separate charge. */
  footnote: string;
  /** Badge text for the highlighted card. Omit on the others. */
  badge?: string;
  featured?: boolean;
  /**
   * Stripe Payment Link. When present the CTA opens it in a new tab; when absent it
   * falls back to the on-page contact anchor, so the card still works if a link is
   * being rotated.
   */
  checkoutUrl?: string;
};

/**
 * Website build pricing card, sitting on the ink band. Mirrors the AI plan cards: an
 * ink card by default and a sand card for the featured plan.
 */
export default function PricingCard({
  name,
  price,
  tagline,
  features,
  ctaLabel,
  priceSuffix,
  footnote,
  badge,
  featured = false,
  checkoutUrl,
}: PricingCardProps) {
  const href = checkoutUrl ?? '#contact';
  const external = checkoutUrl ? { target: '_blank', rel: 'noopener noreferrer' } : {};

  return (
    <article
      className={[
        'flex h-full flex-col rounded-md border p-6 sm:p-8',
        featured ? 'border-sand-2 bg-sand-2 text-text' : 'card-glass border-line-ink bg-ink-3 text-on-ink',
      ].join(' ')}
    >
      <div className="flex min-h-[1.75rem] items-center justify-between gap-3">
        <h3 className="text-[1.6rem] font-extrabold tracking-[-0.03em]">{name}</h3>
        {featured && badge && <span className="tag">{badge}</span>}
      </div>
      <p className={`mt-2 min-h-[3rem] leading-snug ${featured ? 'text-text-muted' : 'text-on-ink-muted'}`}>
        {tagline}
      </p>

      <p className="mt-6 flex items-baseline gap-2">
        <span className="text-[2.75rem] font-extrabold leading-none tracking-[-0.04em]">{price}</span>
        <span className={`text-sm font-bold ${featured ? 'text-text-muted' : 'text-on-ink-muted'}`}>
          {priceSuffix}
        </span>
      </p>

      <ul className={`my-7 flex-1 space-y-3 border-t pt-6 ${featured ? 'border-line' : 'border-line-ink'}`}>
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <Check
              className={`mt-0.5 h-4 w-4 shrink-0 stroke-[2.5] ${featured ? 'text-clay' : 'text-apricot'}`}
              aria-hidden
            />
            <span className="leading-snug">{feature}</span>
          </li>
        ))}
      </ul>

      <a href={href} {...external} className={featured ? 'btn-dark w-full' : 'btn-primary w-full'}>
        {ctaLabel}
      </a>
      <p className={`mt-3 text-center text-xs ${featured ? 'text-text-muted' : 'text-on-ink-muted'}`}>
        {footnote}
      </p>
    </article>
  );
}
