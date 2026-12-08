import type { Metadata } from 'next';
import { ComplianceDemo } from './ComplianceDemo';
import { INTRO } from '@/lib/suite';

export const metadata: Metadata = {
  title: 'Compliance — six agents, one workflow · Cynea Demo',
  description:
    'A guided walkthrough of an EU importer’s compliance year across six Cynea agents: regulatory watch, KYC screening, EUDR due diligence, CBAM reporting, ESG data and audit trail.',
};

/**
 * Bare /compliance is the shareable entry point and opens on the suite's hero;
 * Enter goes to step 1. Each step lives at /compliance/<step>, prerendered by
 * [step]/page.tsx.
 */
export default function CompliancePage() {
  return <ComplianceDemo initialStep={INTRO} />;
}
