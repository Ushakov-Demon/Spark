import { COMPONENTS } from '../../components/index.js';
import { apply } from '../../domains/apply.js';
import { sig } from '../../explain/format.js';
import type { Locale } from '../../knowledge/i18n.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { celsius as C } from '../../scenarios/answer-kit.js';
import { formatMeasured } from '../../scenarios/measuring.js';
import { both, stepLine, STEPS_END } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_resistance_temperature = (run: PresetRun): PresetAnswer => {
  const rows = (run.readings ?? []).filter((x) => x.command.type === 'lab.ohm' && x.record.value !== null).map((x) => ({ R: x.record.value!, t: x.record.inputs?.['temperature'] ?? 20, div: x.record.inputs?.['division'] ?? 0.01 }));
  const first = rows[0];
  const last = rows[rows.length - 1];
  const ok = !!first && !!last && last !== first && last.t > first.t + 1;
  // α from the first and the last reading: by what share the resistance grew per degree.
  const alpha = ok ? apply('electrical.temperature-coefficient', last!.R, first!.R, last!.t - first!.t) : 0;
  const table = COMPONENTS.copper.electrical?.temperatureCoefficient?.value ?? 0.00393;
  const grew = ok && last!.R - first!.R > 2 * first!.div;
  const fell = ok && first!.R - last!.R > 2 * first!.div;
  const Om = (x: number, l: Locale) => formatMeasured('resistance', x, first?.div ?? 0.01, l);
  const deg = (x: number, l: Locale) => `${sig(x, 3, l)} °C`;
  const a = (x: number, l: Locale) => sig(x, 2, l);
  return {
    ...(ok ? { correct: grew ? 'grows' : fell ? 'falls' : 'same' } : {}),
    why: msg('resistance-temperature-answer-why'),
    say: both((l) => tl(l, 'resistance-temperature-answer-say', { t: deg(ok ? last!.t - first!.t : 0, l), alpha: a(alpha, l) })),
    text: both((l) => {
      const list = rows.map((x) => `${deg(x.t, l)}: R = ${Om(x.R, l)}`).map(stepLine).join(';') + STEPS_END;
      return tl(l, 'resistance-temperature-answer-text', { list, R: Om(last?.R ?? 0, l), R2: Om(first?.R ?? 0, l), t: deg(ok ? last!.t - first!.t : 0, l), alpha: a(alpha, l), table: a(table, l), alpha2: sig(alpha * 100, 2, l) });
    }),
  };
};
