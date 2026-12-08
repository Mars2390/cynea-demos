/**
 * Every suite opens on a hero screen at its bare route (/compliance, /finance,
 * …). It is a pseudo-step: it lives in the same state as the real steps so
 * browser back/forward works, but it is not in the stepper and has no
 * /<suite>/<step> URL of its own.
 *
 * A plain module (not 'use client') so server pages can read the value.
 */
export const INTRO = 'intro';
