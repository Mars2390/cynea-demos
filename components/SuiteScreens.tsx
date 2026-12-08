'use client';

import Link from 'next/link';
import type { SuiteIntro, SuiteReady } from '@/lib/types';
import { Button } from './ui/Button';
import { Pill } from './ui/Pill';
import { DemoBanner } from './DemoBanner';
import { HubLink } from './HubLink';

/**
 * Both full-screen bookends of a suite share the Leads hero layout: a centred
 * 640px column reading mono label → H1 → subtitle → chips → main button and
 * ghost link → small print, each line rising in on a stagger.
 *
 * Backdrops (mesh, particles, look switch) are the caller's, so each suite
 * keeps control of its own ambient hue.
 */

/** Stagger for the hero lines, in ms — the same steps as Leads. */
const at = (ms: number) => ({ animationDelay: `${ms}ms` });

const h1 =
  'font-display text-4xl font-semibold tracking-display text-foreground text-balance sm:text-5xl md:text-6xl';
const subtitle = 'mx-auto max-w-md text-lg text-muted text-pretty';

function HeroColumn({ children }: { children: React.ReactNode }) {
  return (
    <div className="demo-stage relative flex min-h-screen flex-col">
      <DemoBanner />
      <HubLink corner />
      <main className="relative z-10 flex flex-1 flex-col">
        <div className="demo-step-in flex flex-1 items-center justify-center overflow-hidden px-6 py-16">
          <div className="relative w-full max-w-[640px] text-center">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}

/** The suite's opening screen. Enter starts step 1; the link skips to the end. */
export function SuiteIntroScreen({
  intro,
  bookHref,
  onEnter,
  onSkip,
}: {
  intro: SuiteIntro;
  bookHref: string;
  onEnter: () => void;
  onSkip: () => void;
}) {
  return (
    <HeroColumn>
      <p
        className="demo-rise font-mono text-[10px] uppercase tracking-[0.2em] text-accent"
        style={at(80)}
      >
        Cynea AI · guided demo
      </p>

      <h1 className={`demo-rise mt-4 ${h1}`} style={at(180)}>
        {intro.heading}
        <span className="block text-accent">{intro.headingAccent}</span>
      </h1>

      <p className={`demo-rise mt-5 ${subtitle}`} style={at(300)}>
        {intro.sub}
      </p>

      <div
        className="demo-rise mt-8 flex flex-wrap items-center justify-center gap-2"
        style={at(400)}
      >
        {intro.chips.map((c) => (
          <Pill key={c} tone="muted">
            {c}
          </Pill>
        ))}
      </div>

      <div
        className="demo-rise mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        style={at(520)}
      >
        <Button large autoFocus onClick={onEnter}>
          Enter demo
        </Button>
        <button
          type="button"
          onClick={onSkip}
          className="rounded text-sm text-muted underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          Skip straight to the results
        </button>
      </div>

      <p className="demo-rise mt-12 text-xs text-dim" style={at(700)}>
        Want this on your own work?{' '}
        <a
          href={bookHref}
          className="text-accent underline-offset-4 hover:underline"
        >
          Book a demo with Irene
        </a>{' '}
        — set up on your own data.
      </p>
    </HeroColumn>
  );
}

/** The suite's closing screen, in the same layout as the opening one. */
export function SuiteReadyScreen({
  ready,
  onReplay,
}: {
  ready: SuiteReady;
  onReplay: () => void;
}) {
  return (
    <HeroColumn>
      <span
        aria-hidden
        className="demo-rise relative mx-auto mb-8 flex h-14 w-14 items-center justify-center"
      >
        <span className="demo-orb-ring absolute h-14 w-14 rounded-full bg-accent/25" />
        <span className="demo-orb flex h-10 w-10 items-center justify-center rounded-full border border-accent/50 bg-accent/15 shadow-glow-accent">
          <span className="h-2.5 w-2.5 rounded-full bg-accent" />
        </span>
      </span>

      <p
        className="demo-rise font-mono text-[10px] uppercase tracking-[0.2em] text-accent"
        style={at(80)}
      >
        Demo complete
      </p>

      <h1 className={`demo-rise mt-4 ${h1}`} style={at(180)}>
        {ready.heading}
      </h1>

      <p className={`demo-rise mt-5 ${subtitle}`} style={at(300)}>
        {ready.sub}
      </p>

      <div
        className="demo-rise mt-8 flex flex-wrap items-center justify-center gap-2"
        style={at(400)}
      >
        {ready.trustPills.map((t) => (
          <Pill key={t} tone="muted">
            {t}
          </Pill>
        ))}
      </div>

      <div
        className="demo-rise mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        style={at(520)}
      >
        <Button href={ready.bookHref} large pulse>
          {ready.bookLabel}
        </Button>
        <Button variant="ghost" large onClick={onReplay}>
          {ready.replayLabel}
        </Button>
      </div>

      <p
        className="demo-rise mx-auto mt-12 max-w-xl text-xs leading-relaxed text-dim"
        style={at(700)}
      >
        {ready.disclaimer}
      </p>

      <Link
        href="/"
        className="demo-rise mt-8 inline-block font-mono text-[10px] uppercase tracking-eyebrow text-muted transition-colors hover:text-accent"
        style={at(800)}
      >
        ← All Cynea demos
      </Link>
    </HeroColumn>
  );
}
