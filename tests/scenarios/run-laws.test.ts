import { describe, expect, it } from 'vitest';
import { createCommandRegistry, createSimulation, seconds } from '../../src/core/index.js';
import { createElectricalSolver } from '../../src/domains/electrical/index.js';
import { createThermalSolver } from '../../src/domains/thermal/index.js';
import { answerWithFormulas, guidedPlan, LAB_COMMANDS, LAB_KNOWLEDGE, PRESET_ANSWERS, PRESETS, readingsOf, runProtocol, type LabCommand, type ProtocolStep } from '../../src/scenarios/index.js';
import { measuredFormulas } from '../../src/scenarios/lab-board.js';
import { VESSEL_CARDS } from '../../src/experiments/cards.js';

const simulation = createSimulation({ solvers: [createElectricalSolver(), createThermalSolver()], fixedDt: seconds(2) });
const commands = createCommandRegistry<LabCommand>(LAB_COMMANDS as never);

/** The formulas a ready-made experiment's run applies: in its commands, on its board, in its simulation and its answer. */
function applied(p: (typeof PRESETS)[number]): { board: string[]; run: string[]; all: string[] } {
  // The steps as the page leads them (the first one with its heater, cooler or supply); a measuring procedure — its
  // plan after the vessel settles, as its answer reads the run's states.
  const settle: ProtocolStep = { kind: 'operation', action: p.params.action };
  const out = runProtocol({ base: p.params, steps: p.guided ? [settle, ...guidedPlan(p)] : guidedPlan(p), simulation, commands: commands as never, sampleEvery: seconds(60), maxStepSeconds: 12 * 3600 });
  const log = out.flatMap((o) => (o.step.kind === 'operation' ? o.result.log : o.entry ? [o.entry] : []));
  const m = measuredFormulas(log, 'uk');
  const answerOf = PRESET_ANSWERS[p.id];
  const steps = out.filter((o) => o.params && o.status).map((o) => ({ params: o.params!, result: o.result as never, status: o.status! }));
  const answer = answerOf ? answerWithFormulas(answerOf, { steps, simulation, readings: readingsOf(log) as never }).formulas : [];
  // What the simulation applied while time ran (melting, heating, the current): its solvers record it.
  const solved = out.flatMap((o) => (o.step.kind === 'operation' ? [...o.result.usage.keys()] : []));
  // (What the answer works out counts with the model's: it may be a theory the run is compared with, or the model.)
  const run = [...new Set([...answer, ...m.run, ...solved])];
  return { board: [...m.board], run, all: [...new Set([...m.board, ...run])] };
}

/**
 * Laws a card names for its programme though the run does not work them out (the mandarin floats by Archimedes; its
 * board compares densities): «Пояснити» tells about them from the card. Only fewer — a board that works one out
 * takes it off the list.
 */
const NAMED_NOT_APPLIED: Readonly<Record<string, readonly string[]>> = {
  'liquid-tower': ['mechanics.density'],
  'roots-gravity': ['mechanics.density', 'mechanics.weight'],
  'paper-cups': ['mechanics.pressure'],
};

describe('the laws of a run: what it applied, not a list beside it', () => {
  // The bench's, those measured on the board, and the modules' in the vessel.
  const inVessel = new Set(VESSEL_CARDS.flatMap((c) => c.presets.map((p) => p.id)));
  const bench = PRESETS.filter((p) => p.bench || p.board === 'measurements' || inVessel.has(p.id));
  const runs = bench.map((p) => ({ p, applied: applied(p) }));
  const curriculum = new Set(LAB_KNOWLEDGE.formulas.filter((f) => f.curriculum.length).map((f) => f.id));

  it('a run that records its formulas applies every formula its card names, and the card names every one of the programme on its board', () => {
    const wrong: string[] = [];
    for (const { p, applied: a } of runs) {
      const missing = p.formulas.filter((f) => !a.all.includes(f) && !NAMED_NOT_APPLIED[p.id]?.includes(f));
      const unnamed = a.board.filter((f) => curriculum.has(f) && !p.formulas.includes(f));
      if (missing.length || unnamed.length) wrong.push(`${p.id}: not applied ${missing.join(', ') || '—'}; not on the card ${unnamed.join(', ') || '—'}`);
    }
    expect(wrong).toEqual([]);
  }, 300_000);

  it('a law the card names for its programme leaves the list once the run works it out', () => {
    const done = runs.flatMap(({ p, applied: a }) => (NAMED_NOT_APPLIED[p.id] ?? []).filter((f) => a.all.includes(f) || !p.formulas.includes(f)).map((f) => `${p.id}: ${f}`));
    expect(done).toEqual([]);
  });
});
