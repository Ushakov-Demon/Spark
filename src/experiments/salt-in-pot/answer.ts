import { COMPONENTS } from '../../components/index.js';
import { sig } from '../../explain/format.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { celsius as C, duration as D, reachedAt, sampleTemp as temp } from '../../scenarios/answer-kit.js';
import { both } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_salt_in_pot = ({ steps }: PresetRun): PresetAnswer => {
  const first = steps[0]!;
  const furnace = steps.find((x) => x.params.cooler);
  const tm = COMPONENTS['sodium-chloride'].melting!.point.value;
  const correct = first.status.kind === 'vessel-fails' ? 'pot-burns' : first.status.kind === 'stalls' ? 'too-cold' : first.status.kind === 'reached' ? 'melts' : undefined;
  const top = first.status.kind === 'stalls' ? first.status.limit : temp(first.result.final);
  return {
    ...(correct ? { correct } : {}),
    why: msg('salt-in-pot-answer-why'),
    say: msg('salt-in-pot-answer-say'),
    text: both((l) =>
      tl(l, 'salt-in-pot-answer-text-2', { top: C(top, l), tm: sig(tm, 4, l), furnace: furnace ? tl(l, 'salt-in-pot-answer-text', { furnace: D(reachedAt(furnace), l) }) : '' }),
    ),
  };
};
