import { apply } from '../../domains/apply.js';
import { COMPONENTS, molarMass as molarMassOf } from '../../components/index.js';
import { FARADAY } from '../../domains/electrical/gases.js';
import { sig } from '../../explain/format.js';
import type { Locale } from '../../knowledge/i18n.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { duration as D } from '../../scenarios/answer-kit.js';
import { formatMeasured } from '../../scenarios/measuring.js';
import { both } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_electrochemical_equivalent = (run: PresetRun): PresetAnswer => {
  const c = (run.readings ?? []).filter((x) => x.command.type === 'lab.cathode' && x.record.value !== null).map((x) => x.record);
  const [before, after] = [c[0], c[c.length - 1]];
  const ok = !!before && !!after && after !== before;
  const dm = ok ? after!.value! - before!.value! : 0;
  const q = after?.inputs?.['charge'] ?? 0;
  const t = after?.inputs?.['time'] ?? 0;
  const k = q > 0 && t > 0 ? apply('electrical.electrochemical-equivalent', dm, q / t, t) : 0;
  // The table's: one copper atom per two electrons, k = M / (z·F).
  const table = apply('electrical.faraday-equivalent', molarMassOf(COMPONENTS.copper)!, 2, FARADAY);
  const mgC = (x: number, l: Locale) => `${sig(x * 1e6, 3, l)} ${tl(l, 'electrochemical-equivalent-answer-mg-c')}`;
  const g = (x: number, l: Locale) => formatMeasured('mass', x, 0.00001, l);
  return {
    ...(ok && q > 0 ? { correct: Math.abs(k - table) / table < 0.05 ? 'table' : k > table ? 'more' : 'less' } : {}),
    why: msg('electrochemical-equivalent-answer-why'),
    say: both((l) => tl(l, 'electrochemical-equivalent-answer-say', { k: mgC(k, l) })),
    text: both((l) =>
      tl(l, 'electrochemical-equivalent-answer-text', { before: ok ? g(before!.value!, l) : '—', after: ok ? g(after!.value!, l) : '—', dm: g(dm, l), q: sig(t > 0 ? q / t : 0, 2, l), t: D(t, l), q2: sig(q, 3, l), k: mgC(k, l), table: mgC(table, l) }),
    ),
  };
};
