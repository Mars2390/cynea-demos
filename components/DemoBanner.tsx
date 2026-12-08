import type { ReactNode } from 'react';
import { CHROME_TOP } from '@/lib/scroll';

/** Chip style for the banner's single action, as Leads' "Talk to Irene →". */
export const bannerChip =
  'demo-tap ml-2 inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 font-sans text-[11px] normal-case tracking-normal text-accent transition-colors hover:bg-accent/20';

/**
 * The sticky "Demo mode" strip, identical on every screen of every suite and
 * matching the Leads demo: near-black glass (#050505 at 90% + blur), a 1px
 * cyan hairline below, centred mono caption with a pulsing dot.
 *
 * It carries data-chrome="top-strip" because guided scrolling measures it to
 * keep spotlit targets from parking underneath.
 */
export function DemoBanner({ action }: { action?: ReactNode }) {
  return (
    <div
      role="status"
      data-chrome={CHROME_TOP}
      className="sticky top-0 z-40 border-b border-accent/25 bg-background/90 backdrop-blur"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-3 px-4 py-1.5 font-mono text-[11px] uppercase tracking-eyebrow text-accent">
        <span
          aria-hidden
          className="demo-pulse-dot h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
        />
        <span className="truncate">Demo mode · sample data · nothing is sent</span>
        {action}
      </div>
    </div>
  );
}
