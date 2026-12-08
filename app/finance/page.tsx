import type { Metadata } from 'next';
import { FinanceDemo } from './FinanceDemo';
import { INTRO } from '@/lib/suite';

export const metadata: Metadata = {
  title: 'Finance — six agents, one workflow · Cynea Demo',
  description:
    'The numbers, handled, from bookkeeping to board pack. A guided walkthrough of one financial month across six Cynea agents: invoice capture, reconciliation, expense audit, anomaly detection, cash forecasting and board reporting.',
};

/**
 * Bare /finance is the shareable entry point and opens on the suite's hero;
 * Enter goes to step 1. Each step lives at /finance/<step>, prerendered by
 * [step]/page.tsx.
 */
export default function FinancePage() {
  return <FinanceDemo initialStep={INTRO} />;
}
