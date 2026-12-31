import { COMPONENTS } from '../../components/index.js';
import { apply } from '../../domains/apply.js';
import type { SystemState } from '../../core/state.js';
import { solubilityAt } from '../../domains/thermal/mixture.js';
import { sig } from '../../explain/format.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { celsius as C, K0, soluteMolarMass } from '../../scenarios/answer-kit.js';
import { both } from '../../scenarios/preset-kit.js';
import { sampleOf } from '../../scenarios/thermal-lab.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_supersaturated = ({ steps }: PresetRun): PresetAnswer => {
  const acetate = (st: SystemState) => {
    const m = sampleOf(st).state.mixture;
    return { water: m?.water ?? 0, ...(m?.solutes.find((x) => x.component === 'sodium-acetate') ?? { mass: 0, crystals: 0 }) };
  };
  const temps = (st: (typeof steps)[number]) => [st.result.initial, ...st.result.samples, st.result.final].map((x) => sampleOf(x).state.temperature);
  const s = (t: number) => solubilityAt('sodium-acetate', t);
  // The step that cooled it (the one before the seed), and the one after the seed (the last).
  const cool = steps.length >= 2 ? steps[steps.length - 2] : undefined;
  const seeded = steps[steps.length - 1]!;
  const cooled = cool ? acetate(cool.result.final) : undefined;
  const tCool = cool ? sampleOf(cool.result.final).state.temperature : K0 + 22;
  const satCool = cooled ? (s(tCool - K0) / 100) * cooled.water : 0;
  // What should have come out on cooling: from all it holds (its concentration, g per 100 g of water) down to the solubility.
  const excess = cooled && cooled.water > 0 ? Math.max(0, apply('thermal.crystals-on-cooling', (cooled.mass / cooled.water) * 100, s(tCool - K0), cooled.water)) : 0;
  const peak = Math.max(...temps(seeded));
  const after = acetate(seeded.result.final);
  const crystalsAtPeak = (() => {
    const states = [seeded.result.initial, ...seeded.result.samples, seeded.result.final];
    const hot = states.reduce((a, x) => (sampleOf(x).state.temperature > sampleOf(a).state.temperature ? x : a), states[0]!);
    return acetate(hot).crystals;
  })();
  // The heat the crystals gave back: Q = n·ΔH for what crystallised.
  const h = COMPONENTS['sodium-acetate'].inWater!.enthalpyOfSolution!.value;
  const moles = apply('thermal.solute-moles', crystalsAtPeak, soluteMolarMass('sodium-acetate'));
  const q = apply('thermal.heat-of-solution', moles, h);
  const correct = !cooled ? undefined : cooled.crystals > 1e-5 ? 'on-cooling' : after.crystals <= 1e-5 ? 'nothing' : peak > tCool + 1 ? 'warm' : 'cold';
  return {
    ...(correct ? { correct } : {}),
    why: msg('supersaturated-answer-why'),
    say: both((l) => tl(l, correct === 'on-cooling' ? 'supersaturated-answer-say-on-cooling' : correct === 'nothing' ? 'supersaturated-answer-say-nothing' : correct === 'cold' ? 'supersaturated-answer-say-cold' : 'supersaturated-answer-say', { peak: C(peak, l) })),
    text: both((l) =>
      tl(l, 'supersaturated-answer-text', { tCool: C(tCool, l), satCool: sig(satCool * 1000, 2, l), mass: sig((cooled?.mass ?? 0) / Math.max(satCool, 1e-9), 2, l), crystalsAtPeak: sig(crystalsAtPeak * 1000, 2, l), excess: sig(excess * 1000, 2, l), moles: sig(moles, 2, l), q: sig(q, 2, l), h: sig(h, 4, l), peak: C(peak, l) }),
    ),
  };
};
