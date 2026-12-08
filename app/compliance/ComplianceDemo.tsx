'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DemoShell } from '@/components/DemoShell';
import { GuideBubble } from '@/components/GuideBubble';
import { StepFooter } from '@/components/StepFooter';
import { MeshBackground } from '@/components/MeshBackground';
import { ParticleBackground } from '@/components/ParticleBackground';
import { LookSwitch } from '@/components/LookSwitch';
import { SuiteIntroScreen, SuiteReadyScreen } from '@/components/SuiteScreens';
import { INTRO } from '@/lib/suite';
import { useIntroSettled, useKeyboard, useReducedMotion } from '@/lib/hooks';
import { tweenScrollTo } from '@/lib/scroll';
import { agent, intro, readyStep, steps } from '@/demos/compliance/config';
import { guide } from '@/demos/compliance/guide';
import {
  StepCarbon,
  StepDiligence,
  StepLedger,
  StepRegistrar,
  StepScreen,
  StepSentinel,
} from './steps';

const READY = readyStep.id;
const BASE = '/compliance';

const isValidStep = (id: string) =>
  id === READY || steps.some((s) => s.id === id);

/** The bare route (/compliance) is the opening hero. */
const urlFor = (id: string) => (id === INTRO ? BASE : `${BASE}/${id}`);

/** Derives the step id from a pathname like /compliance/carbon. */
function stepFromPathname(pathname: string): string {
  const segment = pathname.replace(/\/+$/, '').split('/').pop() ?? '';
  return isValidStep(segment) ? segment : INTRO;
}

/**
 * The Compliance suite: six agents told as one importer's compliance year.
 *
 * Same engine as the standalone demos — the step lives in the URL path and the
 * server already rendered the right one via `initialStep`, so there is no
 * switch-on-hydration. In-demo navigation uses history.pushState so this
 * component never unmounts, which keeps the Guide toggle
 * alive across all the steps.
 *
 * There is deliberately no ?step= back-compat here: /compliance is a new route
 * with no legacy links. That redirect belongs only to /diligence, which is
 * handled at the routing layer in next.config.js.
 */
export function ComplianceDemo({ initialStep }: { initialStep: string }) {
  const [stepId, setStepId] = useState(initialStep);
  const [guideOn, setGuideOn] = useState(true);
  const [firedEvents, setFiredEvents] = useState<string[]>([
    `step:${initialStep}`,
  ]);
  /** Bumped by Replay to force a full remount of the step subtree. */
  const [runId, setRunId] = useState(0);

  const advanceCueRef = useRef<(() => void) | null>(null);
  const reduced = useReducedMotion();

  // Follow browser back/forward.
  useEffect(() => {
    const onPop = () => setStepId(stepFromPathname(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const goto = useCallback((id: string) => {
    setStepId(id);
    window.history.pushState({}, '', urlFor(id));
  }, []);

  /**
   * Return to the top when the step changes.
   *
   * In an effect rather than inside `goto` because of effect ordering: React
   * runs child effects before parent effects, and GuideBubble cancels any
   * in-flight scroll on a step change. Starting it inside `goto` — which runs
   * during the event, before any effect — meant the bubble cancelled it.
   */
  const firstStepRender = useRef(true);
  useEffect(() => {
    if (firstStepRender.current) {
      firstStepRender.current = false;
      return;
    }
    tweenScrollTo(0, { reduced });
  }, [stepId, runId, reduced]);

  // Emit a step:<id> event whenever the step changes, for event-gated cues.
  useEffect(() => {
    setFiredEvents((prev) =>
      prev.includes(`step:${stepId}`) ? prev : [...prev, `step:${stepId}`],
    );
  }, [stepId]);

  const activeIndex = useMemo(
    () => Math.max(steps.findIndex((s) => s.id === stepId), 0),
    [stepId],
  );
  const step = steps[activeIndex];
  const isReady = stepId === READY;

  const next = useCallback(() => {
    if (stepId === INTRO) {
      goto(steps[0].id);
      return;
    }
    const i = steps.findIndex((s) => s.id === stepId);
    if (i === -1) return;
    goto(i === steps.length - 1 ? READY : steps[i + 1].id);
  }, [stepId, goto]);

  const prev = useCallback(() => {
    if (isReady) {
      goto(steps[steps.length - 1].id);
      return;
    }
    const i = steps.findIndex((s) => s.id === stepId);
    if (i > 0) goto(steps[i - 1].id);
    else if (i === 0) goto(INTRO);
  }, [stepId, isReady, goto]);

  /** Full reset: clears fired cues and remounts the step subtree. */
  const replay = useCallback(() => {
    setFiredEvents([`step:${steps[0].id}`]);
    setRunId((n) => n + 1);
    setGuideOn(true);
    goto(steps[0].id);
  }, [goto]);

  const settled = useIntroSettled(`${stepId}-${runId}`);

  // Human-paced: nothing advances on a timer. The step settles and waits for
  // the viewer — Next, an arrow key, the stepper or Skip.
  // Arrows move between steps; Space advances a guide cue; Esc opens replay.
  useKeyboard({
    ArrowRight: () => {
      if (!isReady) next();
    },
    ArrowLeft: prev,
    ' ': () => advanceCueRef.current?.(),
    Escape: () => {
      if (isReady) replay();
      else goto(READY);
    },
  });

  /** 0–1 across the whole flow, including the ready screen. */
  const progress = isReady ? 1 : (activeIndex + 1) / (steps.length + 1);

  if (stepId === INTRO) {
    return (
      <>
        <MeshBackground stepId={READY} />
        <ParticleBackground />
        <LookSwitch corner />
        <SuiteIntroScreen
          intro={intro}
          bookHref={readyStep.bookHref}
          onEnter={next}
          onSkip={() => goto(READY)}
        />
      </>
    );
  }

  if (isReady) {
    return (
      <>
        <MeshBackground stepId={READY} />
        <ParticleBackground />
        <LookSwitch corner />
        <SuiteReadyScreen ready={readyStep} onReplay={replay} />
      </>
    );
  }

  return (
    <>
      <ParticleBackground />

      <DemoShell
        agent={agent.name}
        tagline={agent.role}
        steps={steps}
        activeIndex={activeIndex}
        stepId={stepId}
        progress={progress}
        onSelectStep={goto}
        guideOn={guideOn}
        onToggleGuide={() => setGuideOn((v) => !v)}
        onSkip={() => goto(READY)}
      >
        {/* runId in the key makes Replay remount the step, so every counter,
            ring and skeleton starts from zero again. */}
        <div key={`${stepId}-${runId}`} className="demo-step-in">
          {stepId === 'sentinel' && <StepSentinel />}
          {stepId === 'screen' && <StepScreen />}
          {stepId === 'diligence' && <StepDiligence />}
          {stepId === 'carbon' && <StepCarbon />}
          {stepId === 'ledger' && <StepLedger />}
          {stepId === 'registrar' && <StepRegistrar />}
        </div>

        <StepFooter
          why={step.why}
          next={step.next}
          onNext={next}
          stepId={`${stepId}-${runId}`}
          attention={settled}
          guideOn={guideOn}
        />
      </DemoShell>

      <GuideBubble
        cues={guide[stepId] ?? []}
        stepId={`${stepId}-${runId}`}
        enabled={guideOn}
        firedEvents={firedEvents}
        onAdvanceRef={advanceCueRef}
      />
    </>
  );
}
