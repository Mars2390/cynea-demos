import type { Metadata } from 'next';
import { LegalDemo } from './LegalDemo';
import { INTRO } from '@/lib/suite';

export const metadata: Metadata = {
  title: 'Legal — five agents, one matter · Cynea Demo',
  description:
    'The document work behind the judgement calls. A guided walkthrough of one client matter across five Cynea agents: matter intake, legal research, contract review, document redaction and deadline tracking.',
};

/**
 * Bare /legal is the shareable entry point and opens on the suite's hero;
 * Enter goes to step 1. Each step lives at /legal/<step>, prerendered by
 * [step]/page.tsx.
 */
export default function LegalPage() {
  return <LegalDemo initialStep={INTRO} />;
}
