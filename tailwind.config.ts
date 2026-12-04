import type { Config } from 'tailwindcss';

/**
 * Colours, radii and fonts map onto the CSS variables in app/globals.css, which is the
 * single source of truth for the design tokens.
 */
const v = (name: string) => `var(--${name})`;

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: v('ink'), 2: v('ink-2'), 3: v('ink-3'), 4: v('ink-4') },
        paper: v('paper'),
        cream: v('cream'),
        sand: { DEFAULT: v('sand'), 2: v('sand-2') },
        line: { DEFAULT: v('line'), ink: v('line-ink') },
        text: { DEFAULT: v('text'), muted: v('text-muted') },
        'on-ink': { DEFAULT: v('on-ink'), muted: v('on-ink-muted') },
        apricot: { DEFAULT: v('apricot'), hover: v('apricot-hover'), ink: v('apricot-ink') },
        clay: { DEFAULT: v('clay'), dark: v('clay-dark') },
      },
      borderRadius: {
        sm: v('radius-sm'),
        md: v('radius-md'),
        lg: v('radius-lg'),
      },
      fontFamily: {
        // Wired to the CSS variables exposed by next/font in app/[locale]/layout.tsx.
        // sans = headings and UI (display font chosen by NEXT_PUBLIC_FONT);
        // body = running text (Plus Jakarta Sans).
        sans: ['var(--font-display)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
