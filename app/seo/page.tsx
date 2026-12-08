import type { Metadata } from 'next';
import { SeoDemo } from './SeoDemo';
import { INTRO } from '@/lib/suite';

export const metadata: Metadata = {
  title: 'SEO — five agents, one month · Cynea Demo',
  description:
    'Rankings built on process, not luck. A guided walkthrough of one SEO month across five Cynea agents: keyword research, content briefs, on-page optimisation, technical crawling and rank tracking.',
};

/**
 * Bare /seo is the shareable entry point and opens on the suite's hero;
 * Enter goes to step 1. Each step lives at /seo/<step>, prerendered by
 * [step]/page.tsx.
 */
export default function SeoPage() {
  return <SeoDemo initialStep={INTRO} />;
}
