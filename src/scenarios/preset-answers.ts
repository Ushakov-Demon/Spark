import { recordFormulas, type MeasurementRecord } from '../core/trace.js';
import type { Command } from '../core/commands.js';
import type { ExperimentResult } from '../core/experiment.js';
import type { Simulation } from '../core/simulation.js';
import { tr, type LocalizedText } from '../knowledge/i18n.js';
import type { LabParams, LabStatus } from './thermal-lab.js';
import { onAnswers } from '../experiments/registry.js';

/**
 * Answers to the questions the ready-made experiments ask — built from what
 * really happened in this run (times, temperatures, how much froze, currents,
 * gases), comparing with a second run "in the mind" where the question is a
 * comparison. Physics facts used in the texts come from the component models.
 */
export interface PresetRun {
  /** Operation steps in order (additions are part of the state between them). */
  readonly steps: readonly { readonly params: LabParams; readonly result: ExperimentResult<Command>; readonly status: LabStatus }[];
  readonly simulation: Simulation;
  /** Everything measured during the experiment, in order (scales, marks, dynamometer). */
  readonly readings?: readonly { readonly command: { readonly type: string } & Record<string, unknown>; readonly record: MeasurementRecord }[];
}

export interface PresetAnswer {
  /** The Professor's short line. */
  readonly say: LocalizedText;
  /** The answer itself, a few sentences. */
  readonly text: LocalizedText;
  /** Which of the preset's choices this run proved right (absent — the run cannot tell). */
  readonly correct?: string;
  /** Other choices the run cannot tell from `correct`: picking one is right too. */
  readonly alsoCorrect?: readonly string[];
  /** Why it comes out so: the reasoning behind the result, at a pupil's level (not only the formula). */
  readonly why?: LocalizedText;
}

/** The answers by preset id: each experiment module's join as it loads (every answer lives in its module's answer.ts). */
export const PRESET_ANSWERS: Readonly<Record<string, (run: PresetRun) => PresetAnswer>> = {};
onAnswers((a) => Object.assign(PRESET_ANSWERS, a));


/**
 * A preset's answer with the formulas it applied (`apply`): its words are read once while recording, since they are
 * worked out when read. «Пояснити» tells about these laws too — a theory the run is compared with (T = 2π√(l/g)).
 */
export function answerWithFormulas(answerOf: (run: PresetRun) => PresetAnswer, run: PresetRun): { readonly answer: PresetAnswer; readonly formulas: readonly string[] } {
  const { value, applications } = recordFormulas(() => {
    const a = answerOf(run);
    for (const x of [a.say, a.text, a.why]) if (x) void tr(x, 'uk');
    return a;
  });
  return { answer: value, formulas: [...new Set(applications.map((x) => x.formula))] };
}
