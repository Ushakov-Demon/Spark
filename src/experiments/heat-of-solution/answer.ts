import { apply } from '../../domains/apply.js';
import { COMPONENTS } from '../../components/index.js';
import { sig } from '../../explain/format.js';
import type { Locale } from '../../knowledge/i18n.js';
import { form, msg, t as tl } from '../../knowledge/messages.js';
import { celsius as C, K0, soluteMolarMass } from '../../scenarios/answer-kit.js';
import { both } from '../../scenarios/preset-kit.js';
import { sampleOf } from '../../scenarios/thermal-lab.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_heat_of_solution = ({ steps }: PresetRun): PresetAnswer => {
  // Each beaker: what dissolved in it and how far its temperature went from where it started (the coldest or hottest moment).
  const beakers = steps.flatMap((st) => {
    const states = [st.result.initial, ...st.result.samples, st.result.final];
    const mix = sampleOf(st.result.final).state.mixture;
    const solute = mix?.solutes[0];
    if (!solute) return [];
    const ts = states.map((x) => sampleOf(x).state.temperature);
    const start = K0 + st.params.startTemp;
    const extreme = ts.reduce((a, t) => (Math.abs(t - start) > Math.abs(a - start) ? t : a), start);
    return [{ component: solute.component, mass: solute.mass, start, extreme, end: ts[ts.length - 1]! }];
  });
  const sign = (b: { start: number; extreme: number } | undefined) => (!b ? 0 : b.extreme < b.start - 0.5 ? -1 : b.extreme > b.start + 0.5 ? 1 : 0);
  const [a, b] = [beakers[0], beakers[1]];
  const correct = sign(a) < 0 && sign(b) < 0 ? 'both-cold' : sign(a) < 0 && sign(b) > 0 ? 'cold-hot' : sign(a) > 0 && sign(b) > 0 ? 'both-hot' : 'same';
  const name = (id: string, l: Locale) => ((COMPONENTS[id as keyof typeof COMPONENTS] ? form(COMPONENTS[id as keyof typeof COMPONENTS].name, 'genitive')[l] : id));
  const hs = (id: string) => COMPONENTS[id as keyof typeof COMPONENTS]?.inWater?.enthalpyOfSolution?.value ?? 0;
  const line = (x: (typeof beakers)[number], l: Locale) => {
    const moles = apply('thermal.solute-moles', x.mass, soluteMolarMass(x.component));
    const q = apply('thermal.heat-of-solution', moles, Math.abs(hs(x.component)));
    const dt = x.extreme - x.start;
    return tl(l, 'heat-of-solution-answer-line-5', { mass: sig(x.mass * 1000, 2, l), component: name(x.component, l), moles: sig(moles, 2, l), q: sig(q, 2, l), value: hs(x.component) > 0 ? '+' : '−', component2: sig(Math.abs(hs(x.component)), 4, l), start: C(x.start, l), extreme: C(x.extreme, l), value2: hs(x.component) > 0 ? tl(l, 'heat-of-solution-answer-line') : tl(l, 'heat-of-solution-answer-line-2'), value3: dt < 0 ? tl(l, 'heat-of-solution-answer-line-3') : tl(l, 'heat-of-solution-answer-line-4') });
  };
  return {
    ...(a && b ? { correct } : {}),
    why: msg('heat-of-solution-answer-why'),
    say: msg('heat-of-solution-answer-say'),
    text: both((l) =>
      tl(l, 'heat-of-solution-answer-text', { value: beakers.map((x) => line(x, l)).join(' ') }),
    ),
  };
};
