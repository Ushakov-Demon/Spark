import { msg, t as tl } from '../../knowledge/messages.js';
import { amps as A, celsius as C, current, sampleTemp as temp } from '../../scenarios/answer-kit.js';
import { both } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_grand_chain = ({ steps }: PresetRun): PresetAnswer => {
  const currents = steps.filter((s) => s.params.supply);
  const a = currents[0];
  const b = currents[currents.length - 1];
  if (!a || !b || a === b) return { say: both(() => ''), text: both(() => '') };
  const i1 = current(a).amps, i2 = current(b).amps;
  return {
    correct: i2 > i1 * 1.05 ? 'more' : i2 < i1 * 0.95 ? 'less' : 'same',
    why: msg('grand-chain-answer-why'),
    say: msg('grand-chain-answer-say'),
    text: both((l) =>
      tl(l, 'grand-chain-answer-text', { initial: C(temp(a.result.initial), l), i1: A(i1, l), initial2: C(temp(b.result.initial), l), i2: A(i2, l), i22: String(Math.round((i2 / Math.max(i1, 1e-12) - 1) * 100)) }),
    ),
  };
};
