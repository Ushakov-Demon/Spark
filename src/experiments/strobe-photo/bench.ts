import type { CommandHandler } from '../../core/commands.js';
import { ok } from '../../core/result.js';
import type { MeasurementRecord } from '../../core/trace.js';
import type { LocalizedText } from '../../knowledge/i18n.js';
import { msg } from '../../knowledge/messages.js';
import { grooveAcceleration, ROLL_PATH } from '../motion-lab-works/bench.js';
import { apply } from '../../domains/apply.js';

/**
 * Distances on stroboscopic photos (grade 7): the ball of lab work 1 photographed in the dark under a stroboscope
 * flashing at equal intervals — rolling down the groove from rest, and then along the table after it. On the photo
 * every flash left an image of the ball; the photo is 1 : 5. A ruler on the photo gives the gaps between the
 * images, in millimetres; five times that is the real distance, and over the flashes' interval — the speed. Equal
 * gaps — the ball moved uniformly; growing ones — it sped up.
 */

/** The stroboscope flashes four times a second. */
export const STROBE_INTERVAL = 0.25;
/** The photo is five times smaller than life. */
export const STROBE_SCALE = 5;
/** The ruler on the photo: millimetres. */
export const STROBE_DIVISION = 0.001;
/** So many gaps are measured on each photo. */
export const STROBE_GAPS = 4;

export type StrobePhoto = 'table' | 'groove';

/** Measure the gaps between the ball's images on a photo. */
export interface StrobeCommand {
  readonly type: 'lab.strobe';
  readonly photo: StrobePhoto;
}

/** Where the ball is (m, real) at each flash: down the groove from rest, s = a·t²/2; along the table at the speed it left the groove with. */
export function strobePositions(photo: StrobePhoto): number[] {
  const a = grooveAcceleration();
  const v = apply('mechanics.accelerated-speed', a, ROLL_PATH);
  return Array.from({ length: STROBE_GAPS + 1 }, (_, k) => {
    const t = k * STROBE_INTERVAL;
    return photo === 'groove' ? apply('mechanics.accelerated-path', a, t) : apply('mechanics.uniform-path', v, t);
  });
}

export const strobeCommand: CommandHandler<StrobeCommand> = {
  type: 'lab.strobe',
  apply(state, c) {
    const x = strobePositions(c.photo);
    const trace: MeasurementRecord[] = x.slice(1).map((p, k) => {
      const gap = (p - x[k]!) / STROBE_SCALE;
      return { kind: 'measurement', instrument: 'ruler', quantity: 'length', value: Math.round(gap / STROBE_DIVISION) * STROBE_DIVISION, exact: gap, entities: [], inputs: { which: k, scale: STROBE_SCALE, interval: STROBE_INTERVAL, division: STROBE_DIVISION } };
    });
    return ok({ state, kind: 'measurement', externalEnergy: 0, trace });
  },
};

export const STROBE_COMMANDS = [strobeCommand] as const;

export const STROBE_TEXT: Record<StrobeCommand['type'], (c: StrobeCommand) => { say: LocalizedText; button: LocalizedText; plan: LocalizedText }> = {
  'lab.strobe': (x) => {
    const c = x as StrobeCommand;
    return c.photo === 'table'
      ? {
          say: msg('strobe-photo-labstrobe-say'),
          button: msg('strobe-photo-labstrobe-button'),
          plan: msg('strobe-photo-labstrobe-plan'),
        }
      : {
          say: msg('strobe-photo-labstrobe-say-2'),
          button: msg('strobe-photo-labstrobe-button-2'),
          plan: msg('strobe-photo-labstrobe-plan-2'),
        };
  },
};
