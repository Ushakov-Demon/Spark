import type { SystemState } from '../../core/state.js';
import { sig } from '../../explain/format.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { amps as A, current, duration as D, quantity as Q, sampleTemp as temp } from '../../scenarios/answer-kit.js';
import { both } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_joule_heating = ({ steps }: PresetRun): PresetAnswer => {
  const s = steps[0]!;
  const { amps, time } = current(s);
  const dT = temp(s.result.final) - temp(s.result.initial);
  const heat = (e: SystemState) => (e.entities['supply.heat' as never] as unknown as { state: { energyDelivered: number } } | undefined)?.state.energyDelivered ?? 0;
  const q = heat(s.result.final) - heat(s.result.initial);
  return {
    correct: temp(s.result.final) >= 373.15 - 0.5 ? 'boils' : dT < 15 ? 'few' : 'tens',
    why: msg('joule-heating-answer-why'),
    say: both((l) => tl(l, 'joule-heating-answer-say', { dT: sig(dT, 2, l) })),
    text: both((l) =>
      tl(l, 'joule-heating-answer-text', { time: D(time, l), amps: A(amps, l), dT: sig(dT, 2, l), q: Q(q, 'J', l) }),
    ),
  };
};
