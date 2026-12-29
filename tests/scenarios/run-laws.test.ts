import { describe, expect, it } from 'vitest';
import { createCommandRegistry, createSimulation, seconds } from '../../src/core/index.js';
import { createElectricalSolver } from '../../src/domains/electrical/index.js';
import { createThermalSolver } from '../../src/domains/thermal/index.js';
import { LAB_COMMANDS, LAB_KNOWLEDGE, PRESETS, runProtocol, type LabCommand, type ProtocolStep } from '../../src/scenarios/index.js';
import { measuredFormulas } from '../../src/scenarios/lab-board.js';

const simulation = createSimulation({ solvers: [createElectricalSolver(), createThermalSolver()], fixedDt: seconds(2) });
const commands = createCommandRegistry<LabCommand>(LAB_COMMANDS as never);

/** The formulas a ready-made experiment's run applies, in its commands and on its board. */
function applied(p: (typeof PRESETS)[number]): ReturnType<typeof measuredFormulas> {
  const first: ProtocolStep = { kind: 'operation', action: p.params.action, ...(p.params.target === undefined ? {} : { target: p.params.target }) };
  const out = runProtocol({ base: p.params, steps: [...(p.setup ?? []), first, ...(p.plan ?? [])], simulation, commands: commands as never, sampleEvery: seconds(60), maxStepSeconds: 12 * 3600 });
  return measuredFormulas(out.flatMap((o) => (o.step.kind === 'operation' ? o.result.log : o.entry ? [o.entry] : [])), 'uk');
}

/** Experiments whose runs do not yet apply their formulas by id (`apply` from `src/domains/apply.ts`): only fewer. */
const NOT_RECORDING: readonly string[] = ['small-bodies', 'leaf-area', 'read-thermometer', 'light-meter', 'bubble-speed', 'relative-motion', 'average-speed', 'wind-speed', 'map-scale', 'strobe-photo', 'snail-speed', 'plant-motion', 'rotation-period', 'pendulum', 'coin-inertia', 'contact-forces', 'carts-mass', 'lever-balance', 'liquid-density', 'adding-forces', 'hooke-spring', 'weight-in-lift', 'mass-gravity', 'friction-factors', 'friction-coefficient', 'drag-form', 'ball-in-liquids', 'liquid-tower', 'solar-noon', 'roots-gravity', 'air-column', 'solar-system-model', 'calendars', 'newton-cannon', 'scales-diy', 'dyno-diy', 'rubber-motor', 'bulk-density', 'depth-pressure', 'hydrostatic-paradox', 'communicating-vessels', 'fountain-model', 'hydraulic-press', 'atmospheric-pressure', 'cartesian-diver', 'balloon-lift', 'paper-cups', 'mandarin-float', 'stairs-power', 'rolling-energy', 'ball-bounce', 'lever-moments', 'pulley', 'slope-efficiency', 'gear-train', 'series-circuit', 'parallel-circuit', 'resistance-temperature', 'diode-black-box', 'electromagnet', 'electromagnetic-induction'];

describe('the laws of a run: what it applied, not a list beside it', () => {
  const bench = PRESETS.filter((p) => p.bench || p.board === 'measurements');
  const runs = bench.map((p) => ({ p, applied: applied(p) }));
  const curriculum = new Set(LAB_KNOWLEDGE.formulas.filter((f) => f.curriculum.length).map((f) => f.id));

  it('a run that records its formulas applies every formula its card names, and the card names every one of the programme on its board', () => {
    const wrong: string[] = [];
    for (const { p, applied: a } of runs) {
      if (NOT_RECORDING.includes(p.id)) continue;
      const missing = p.formulas.filter((f) => !a.all.includes(f));
      const unnamed = a.board.filter((f) => curriculum.has(f) && !p.formulas.includes(f));
      if (missing.length || unnamed.length) wrong.push(`${p.id}: not applied ${missing.join(', ') || '—'}; not on the card ${unnamed.join(', ') || '—'}`);
    }
    expect(wrong).toEqual([]);
  }, 300_000);

  it('an experiment that records its formulas leaves the list of those that do not', () => {
    const done = runs.filter(({ p, applied: a }) => NOT_RECORDING.includes(p.id) && p.formulas.every((f) => a.all.includes(f)) && !a.board.some((f) => curriculum.has(f) && !p.formulas.includes(f))).map((r) => r.p.id);
    expect(done).toEqual([]);
  });
});
