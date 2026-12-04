'use client';

import { useEffect } from 'react';

/**
 * Soft fade-up for section headings and cards as they scroll into view, once only.
 *
 * Progressive enhancement: the server HTML has no hidden state. This script tags the
 * targets with data-reveal after hydration, and only the ones still below the fold get
 * the pending (faded) state, so nothing on screen flashes. The CSS in globals.css only
 * hides [data-reveal='pending'] under prefers-reduced-motion: no-preference, and uses
 * transform and opacity only, so there is no layout shift. Without JS, without
 * IntersectionObserver, or with reduced motion, everything is simply visible.
 * The hero demo is excluded: its cards re-render and must never be hidden.
 */
const TARGETS = 'main h2, main article, main aside';

export default function ScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const fold = window.innerHeight * 0.92;
    const pending: HTMLElement[] = [];
    document.querySelectorAll<HTMLElement>(TARGETS).forEach((el) => {
      if (el.closest('#demo') || el.dataset.reveal) return;
      if (el.getBoundingClientRect().top < fold) {
        el.dataset.reveal = 'in';
        return;
      }
      // Small stagger between siblings in the same grid row.
      const index = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      if (el.tagName !== 'H2') el.style.setProperty('--reveal-delay', `${(index % 4) * 70}ms`);
      el.dataset.reveal = 'pending';
      pending.push(el);
    });
    if (!pending.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).dataset.reveal = 'in';
          io.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    pending.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
