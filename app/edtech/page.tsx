import type { Metadata } from 'next';
import { EdtechDemo } from './EdtechDemo';
import { INTRO } from '@/lib/suite';

export const metadata: Metadata = {
  title: 'EdTech — six agents, one term · Cynea Demo',
  description:
    'Teachers keep the judgement. Agents take the busywork. A guided walkthrough of one school term across six Cynea agents: assessment generation, marking and feedback, curriculum mapping, learner progress, study support and school communications.',
};

/**
 * Bare /edtech is the shareable entry point and opens on the suite's hero;
 * Enter goes to step 1. Each step lives at /edtech/<step>, prerendered by
 * [step]/page.tsx.
 */
export default function EdtechPage() {
  return <EdtechDemo initialStep={INTRO} />;
}
