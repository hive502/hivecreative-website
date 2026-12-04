'use client';

import { useId, useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export type FaqItem = {
  question: string;
  answer: string;
};

type FaqAccordionProps = {
  items: readonly FaqItem[];
  /** Index of the row open on first paint. Pass `null` to start fully collapsed. */
  defaultOpen?: number | null;
  /** When false, multiple rows can sit open at once. */
  singleOpen?: boolean;
};

/**
 * Accessible FAQ accordion.
 *
 * Buttons carry aria-expanded / aria-controls, panels are labelled by their trigger,
 * and collapsed panels are removed from the a11y tree via `hidden`. Styled with
 * hairline dividers to match the process and services lists.
 */
export default function FaqAccordion({
  items,
  defaultOpen = 0,
  singleOpen = true,
}: FaqAccordionProps) {
  const baseId = useId();
  const [open, setOpen] = useState<number[]>(defaultOpen === null ? [] : [defaultOpen]);

  const toggle = (index: number) => {
    setOpen((current) => {
      const isOpen = current.includes(index);
      if (singleOpen) return isOpen ? [] : [index];
      return isOpen ? current.filter((i) => i !== index) : [...current, index];
    });
  };

  return (
    <div className="border-b border-line">
      {items.map((item, index) => {
        const isOpen = open.includes(index);
        const triggerId = `${baseId}-trigger-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div key={item.question} className="border-t border-line">
            <h3>
              <button
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="text-lg font-extrabold leading-snug tracking-[-0.01em] transition-colors group-hover:text-clay sm:text-xl">
                  {item.question}
                </span>
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-line text-clay"
                  aria-hidden
                >
                  {isOpen ? <Minus className="h-4 w-4 stroke-[2.5]" /> : <Plus className="h-4 w-4 stroke-[2.5]" />}
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="pb-7"
            >
              <p className="max-w-2xl leading-relaxed text-text-muted">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
