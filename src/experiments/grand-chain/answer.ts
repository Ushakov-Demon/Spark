import type { SystemState } from '../../core/state.js';
import { isSupply } from '../../domains/electrical/entities.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { amps as A, celsius as C, current, sampleTemp as temp } from '../../scenarios/answer-kit.js';
import { both } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

/** The most the supply gives, A: with a lot of salt both currents stop there, whatever the temperature. */
const limitOf = (st: SystemState) => Object.values(st.entities).find(isSupply)?.params.currentLimit ?? Infinity;

export const answer_grand_chain = ({ steps }: PresetRun): PresetAnswer => {
  const currents = steps.filter((s) => s.params.supply);
  const a = currents[0];
  const b = currents[currents.length - 1];
  if (!a || !b || a === b) return { say: both(() => ''), text: both(() => '') };
  const i1 = current(a).amps, i2 = current(b).amps;
  const capped = i1 >= 0.99 * limitOf(a.result.final) && i2 >= 0.99 * limitOf(b.result.final);
  const correct = i2 > i1 * 1.05 ? 'more' : i2 < i1 * 0.95 ? 'less' : 'same';
  const way = capped ? 'limit' : correct;
  return {
    correct,
    why: msg('grand-chain-answer-why'),
    say: msg(way === 'more' ? 'grand-chain-answer-say' : way === 'limit' ? 'grand-chain-answer-say-limit' : 'grand-chain-answer-say-same'),
    text: both((l) =>
      tl(l, 'grand-chain-answer-text', { initial: C(temp(a.result.initial), l), i1: A(i1, l), initial2: C(temp(b.result.initial), l), i2: A(i2, l), pct: String(Math.abs(Math.round((i2 / Math.max(i1, 1e-12) - 1) * 100))), way }),
    ),
  };
};
