import type { ExperimentModule, VesselExperiment } from './types.js';

/**
 * The experiment modules the lab has loaded. The tests and the scripts load them all (src/experiments/index.ts); the
 * page loads a module when its experiment opens (web/experiments/index.ts) — its card (cards.ts) it has from the start.
 * What keeps something of every module (the commands, the steps' words, the answers) hears of each as it comes
 * (`onExperiment`). An experiment in the vessel (VesselExperiment) has no commands: it brings only its answers.
 */
type Loaded = ExperimentModule<never> | VesselExperiment;
const byKind = new Map<string, Loaded>();
const byType = new Map<string, ExperimentModule<never>>();
const listeners: ((m: ExperimentModule<never>) => void)[] = [];
const answerListeners: ((answers: Loaded['answers']) => void)[] = [];

export function registerExperiment(m: Loaded): void {
  if (byKind.get(m.kind) === m) return;
  if (byKind.has(m.kind)) throw new Error(`Duplicate experiment kind "${m.kind}"`);
  const bench = 'vessel' in m ? undefined : m;
  for (const h of bench?.commands ?? []) if (byType.has(h.type)) throw new Error(`Duplicate command handler "${h.type}"`);
  byKind.set(m.kind, m);
  for (const h of bench?.commands ?? []) byType.set(h.type, bench!);
  if (bench) for (const f of listeners) f(bench);
  for (const f of answerListeners) f(m.answers);
}

/** Calls `f` for every bench module loaded so far and for each one loaded later. */
export function onExperiment(f: (m: ExperimentModule<never>) => void): void {
  listeners.push(f);
  for (const m of byKind.values()) if (!('vessel' in m)) f(m);
}

/** Calls `f` with the answers of every module — of the bench and in the vessel — loaded so far and loaded later. */
export function onAnswers(f: (answers: Loaded['answers']) => void): void {
  answerListeners.push(f);
  for (const m of byKind.values()) f(m.answers);
}

/** The module a command belongs to (once loaded). */
export const experimentOf = (type: string): ExperimentModule<never> | undefined => byType.get(type);
/** Is the module of this bench (or of this experiment in the vessel) loaded? */
export const experimentLoaded = (kind: string): boolean => byKind.has(kind);
