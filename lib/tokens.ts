/**
 * Single source of truth for design tokens — the "Cynea Dark" palette, the
 * one palette for the hub and every suite. Value for value it matches the
 * Leads demo (leads.cynea.ai/demo).
 *
 * The CSS custom properties in app/globals.css are the runtime source. These
 * constants exist for canvas drawing and inline styles, where reading a CSS
 * variable is awkward. Never hardcode a colour outside these two files.
 *
 * Measured contrast (WCAG 2.1), on --background #050505 / on --card #0e0e0e:
 *   foreground 18.7 / 17.7 · accent 11.5 / 10.9 · success 8.0 / 7.6
 *   warning 9.5 / 9.0 · error 5.4 / 5.1 · accent-secondary 6.8 / 6.5
 *   muted 5.9 / 5.6 · dim 4.6 / 4.3 · #050505 on accent 11.5
 * Dim on a card is just under AA for small text; it is the Leads value, kept
 * as-is so the two demos match.
 */

export const colors = {
  background: '#050505',
  card: '#0E0E0E',
  cardHover: '#151515',
  border: '#1E1E1E',
  borderHi: '#2A2A2A',
  foreground: '#F5F5F5',
  muted: '#8A8A8A',
  dim: '#777777',
  accent: '#00D4FF',
  accentHover: '#00B8E6',
  /** Informational second accent; Leads has none (see globals.css). */
  accentSecondary: '#818CF8',
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  /** Text on filled accent surfaces. */
  onAccent: '#050505',
  /** Guide bubble ground. */
  guide: 'rgba(11,15,20,0.9)',
} as const;

/**
 * Space-separated channel triplets, matching the `--*-ch` custom properties.
 * Compose with alpha() rather than interpolating by hand.
 */
export const ch = {
  background: '5 5 5',
  card: '14 14 14',
  border: '30 30 30',
  foreground: '245 245 245',
  muted: '138 138 138',
  accent: '0 212 255',
  accentSecondary: '129 140 248',
  success: '16 185 129',
  warning: '245 158 11',
} as const;

/** `alpha(ch.accent, 0.3)` → "rgb(216 180 92 / 0.3)". Valid in CSS and canvas. */
export const alpha = (channels: string, a: number) =>
  `rgb(${channels} / ${a})`;

export const fonts = {
  display: 'var(--font-syne)',
  body: 'var(--font-dm-sans)',
  mono: 'var(--font-jetbrains-mono)',
} as const;

export const radii = {
  button: '14px',
  card: '14px',
  panel: '14px',
  pill: '999px',
  chip: '8px',
} as const;

/** The easing curve used across the entire demo engine. */
export const easing = 'cubic-bezier(.2,.8,.2,1)';

/**
 * Ambient mesh hue per step. One palette for every suite: cyan always leads,
 * and its companion walks from indigo while the work is in progress, through
 * emerald once evidence is in and checks pass, to cyan alone at the close.
 * Values are channel triplets assigned to --mesh-a / --mesh-b.
 */
const CI = { a: ch.accent, b: ch.accentSecondary };
const CS = { a: ch.accent, b: ch.success };
const CC = { a: ch.accent, b: ch.accent };

export const meshByStep: Record<string, { a: string; b: string }> = {
  /* Compliance. */
  sentinel: CI,
  screen: CI,
  diligence: CS,
  carbon: CS,
  ledger: CI,
  registrar: CC,

  /* Finance. */
  capture: CI,
  reconcile: CI,
  examine: CS,
  anomaly: CS,
  forecast: CI,
  reporter: CC,
  'finance-ready': CC,

  /* Legal. */
  intake: CI,
  precedent: CI,
  counsel: CS,
  redact: CS,
  docket: CI,
  'legal-ready': CC,

  /* SEO. */
  keyword: CI,
  brief: CI,
  onpage: CS,
  crawler: CS,
  serp: CI,
  'seo-ready': CC,

  /* EdTech (keyed with the suite prefix: Compliance already owns `registrar`). */
  'edtech-assessor': CI,
  'edtech-marker': CI,
  'edtech-mapper': CS,
  'edtech-signal': CS,
  'edtech-tutor': CI,
  'edtech-registrar': CC,
  'edtech-ready': CC,

  /* Diligence, standalone. */
  consignment: CI,
  collect: CI,
  assess: CS,
  statement: CS,
  ready: CC,
};

/** Particle background tuning for ParticleBackground.tsx. */
export const particles = {
  count: 22,
  minRadius: 60,
  maxRadius: 180,
  maxSpeed: 0.045,
  blur: 30,
  /** Cyan-led, with a little indigo and a touch of emerald. */
  palette: [
    alpha(ch.accent, 0.07),
    alpha(ch.accent, 0.045),
    alpha(ch.accentSecondary, 0.05),
    alpha(ch.success, 0.035),
  ],
} as const;
