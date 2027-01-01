import type { SystemState } from '../../core/state.js';
import { sig } from '../../explain/format.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { amps as A, current, duration as D, hottest, quantity as Q, sampleTemp as temp } from '../../scenarios/answer-kit.js';
import { both } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_joule_heating = ({ steps }: PresetRun): PresetAnswer => {
  const s = steps[0]!;
  const { amps, time } = current(s);
  // The warmest it got: a little water may boil away, and then the sample is gone.
  const top = hottest(s);
  const dT = top - temp(s.result.initial);
  const boils = top >= 373.15 - 0.5;
  const heat = (e: SystemState) => (e.entities['supply.heat' as never] as unknown as { state: { energyDelivered: number } } | undefined)?.state.energyDelivered ?? 0;
  const q = heat(s.result.final) - heat(s.result.initial);
  return {
    correct: boils ? 'boils' : dT < 15 ? 'few' : 'tens',
    why: msg('joule-heating-answer-why'),
    say: both((l) => tl(l, boils ? 'joule-heating-answer-say-boils' : 'joule-heating-answer-say', { dT: sig(dT, 2, l) })),
    text: both((l) =>
      tl(l, 'joule-heating-answer-text', { time: D(time, l), amps: A(amps, l), dT: sig(dT, 2, l), q: Q(q, 'J', l), boiled: boils ? 'yes' : 'no' }),
    ),
  };
};
