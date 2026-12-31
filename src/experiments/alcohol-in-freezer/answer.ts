import { COMPONENTS } from '../../components/index.js';
import { sig } from '../../explain/format.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { celsius as C, sampleTemp as temp } from '../../scenarios/answer-kit.js';
import { both } from '../../scenarios/preset-kit.js';
import { sampleOf } from '../../scenarios/thermal-lab.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_alcohol_in_freezer = ({ steps }: PresetRun): PresetAnswer => {
  const s = steps[steps.length - 1]!;
  const tf = COMPONENTS.ethanol.melting!.point.value;
  return {
    correct: (sampleOf(s.result.final).state.solidFraction ?? 0) > 0 ? 'yes' : 'no',
    why: msg('alcohol-in-freezer-answer-why'),
    say: msg('alcohol-in-freezer-answer-say'),
    text: both((l) =>
      tl(l, 'alcohol-in-freezer-answer-text', { final: C(temp(s.result.final), l), tf: sig(tf, 3, l).replace('-', '−') }),
    ),
  };
};
