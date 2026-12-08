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
import { agent, descriptions, intro, readyStep, steps } from '@/demos/edtech/config';
import { guide } from '@/demos/edtech/guide';
import {
  StepAssessor,
  StepMapper,
  StepMarker,
  StepRegistrar,
  StepSignal,
  StepTutor,
} from './steps';

const READY = readyStep.id;
const BASE = '/edtech';

const isValidStep = (id: string) =>
  id === READY || steps.some((s) => s.id === id);

/** The bare route (/edtech) is the opening hero. */
const urlFor = (id: string) => (id === INTRO ? BASE : `${BASE}/${id}`);

/** Derives the step id from a pathname like /edtech/signal. */
function stepFromPathname(pathname: string): string {
  const segment = pathname.replace(/\/+$/, '').split('/').pop() ?? '';
  return isValidStep(segment) ? segment : INTRO;
}

/**
 * The EdTech suite: six agents told as one term at a mid-size school.
 *
 * Same engine and the same Cynea Dark palette as every other suite. The mesh
 * is keyed with the suite prefix because Compliance already owns a
 * `registrar` step.
 *
 * `isolate` on the root matters: the mesh is a fixed layer at z-index -20,
 * and without its own stacking context the root's background would paint
 * over it.
 *
 * No ?step= back-compat: /edtech is a new route with no legacy links.
 */
export function EdtechDemo({ initialStep }: { initialStep: string }) {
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
      <div className="isolate min-h-screen bg-background">
        <MeshBackground stepId="edtech-ready" />
        <ParticleBackground />
        <LookSwitch corner />
        <SuiteIntroScreen
          intro={intro}
          bookHref={readyStep.bookHref}
          onEnter={next}
          onSkip={() => goto(READY)}
        />
      </div>
    );
  }

  if (isReady) {
    return (
      <div className="isolate min-h-screen bg-background">
        <MeshBackground stepId="edtech-ready" />
        <ParticleBackground />
        <LookSwitch corner />
        <SuiteReadyScreen ready={readyStep} onReplay={replay} />
      </div>
    );
  }

  return (
    <div className="isolate min-h-screen bg-background">
      <ParticleBackground />

      <DemoShell
        agent={agent.name}
        tagline={agent.role}
        steps={steps}
        activeIndex={activeIndex}
        stepId={`edtech-${stepId}`}
        progress={progress}
        onSelectStep={goto}
        guideOn={guideOn}
        onToggleGuide={() => setGuideOn((v) => !v)}
        onSkip={() => goto(READY)}
      >
        {/* runId in the key makes Replay remount the step, so every counter,
            ring and skeleton starts from zero again. */}
        <div key={`${stepId}-${runId}`} className="demo-step-in">
          {/* The agent's own description, verbatim from the brief. */}
          <p className="demo-rise demo-scrim mb-5 max-w-3xl text-[13.5px] leading-relaxed text-muted sm:mb-6 sm:text-[14px]">
            {descriptions[stepId]}
          </p>
          {stepId === 'assessor' && <StepAssessor onSkipToResult={() => goto('registrar')} />}
          {stepId === 'marker' && <StepMarker />}
          {stepId === 'mapper' && <StepMapper />}
          {stepId === 'signal' && <StepSignal />}
          {stepId === 'tutor' && <StepTutor />}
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
    </div>
  );
}
