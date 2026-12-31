import { sig } from '../../explain/format.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { CW, duration as D, firstIce, LF_KJ, reachedAt } from '../../scenarios/answer-kit.js';
import { both } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_freeze_water = ({ steps }: PresetRun): PresetAnswer => {
  const s = steps[0]!;
  const total = reachedAt(s);
  const ice = firstIce(s);
  const cool = ice?.at ?? total;
  const freeze = Math.max(0, total - cool);
  const degrees = Math.round((LF_KJ * 1000) / CW);
  return {
    correct: freeze > cool * 1.1 ? 'freezing' : cool > freeze * 1.1 ? 'cooling' : 'equal',
    why: msg('freeze-water-answer-why'),
    say: both((l) => ((freeze > cool ? tl(l, 'freeze-water-answer-say') : tl(l, 'freeze-water-answer-say-2')))),
    text: both((l) =>
      tl(l, 'freeze-water-answer-text', { cool: D(cool, l), freeze: D(freeze, l), LF_KJ: sig(LF_KJ, 3, l), degrees: String(degrees) }),
    ),
  };
};
