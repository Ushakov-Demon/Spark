import { NACL_SOLUTE } from '../../components/index.js';
import { sig } from '../../explain/format.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { celsius as C, firstIce } from '../../scenarios/answer-kit.js';
import { both } from '../../scenarios/preset-kit.js';
import { sampleOf } from '../../scenarios/thermal-lab.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_road_salt = ({ steps }: PresetRun): PresetAnswer => {
  const ice = steps.map(firstIce).find((x) => x !== undefined);
  const last = steps[steps.length - 1]!;
  const solid = sampleOf(last.result.final).state.solidFraction ?? 0;
  const firstSolid = sampleOf(steps[0]!.result.final).state.solidFraction ?? 0;
  const te = NACL_SOLUTE.eutectic.t;
  const sp = steps[0]!.params.cooler?.setpoint ?? 0;
  return {
    correct: firstSolid >= 0.999 ? 'yes' : firstSolid > 0.01 ? 'partly' : 'no',
    why: msg('road-salt-answer-why'),
    say: msg('road-salt-answer-say'),
    text: both((l) => {
      const start = ice ? C(ice.T, l) : tl(l, 'road-salt-answer-text-start');
      const tE = `${sig(te, 3, l).replace('-', '−')} °C`;
      const head = tl(l, 'road-salt-answer-text-head', { start, sp: sig(sp, 3, l).replace('-', '−'), firstSolid: String(Math.round(firstSolid * 100)), tE });
      const tail = tl(l, 'road-salt-answer-text-tail');
      const more =
        steps.length > 1 && solid >= 1
          ? tl(l, 'road-salt-answer-text-more')
          : '';
      return head + tail + more;
    }),
  };
};
