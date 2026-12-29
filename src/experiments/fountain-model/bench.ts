import type { CommandHandler } from '../../core/commands.js';
import { err, ok } from '../../core/result.js';
import type { MeasurementRecord } from '../../core/trace.js';
import { COMPONENTS } from '../../components/index.js';
import { cite, sv } from '../../components/sourced.js';
import { G, LAMINAR_REYNOLDS } from '../../domains/mechanics/constants.js';
import type { Locale, LocalizedText } from '../../knowledge/i18n.js';
import { msg, t } from '../../knowledge/messages.js';
import type { SourcedValue } from '../../knowledge/types.js';
import { apply } from '../../domains/apply.js';

/**
 * A model of a fountain (grade 7, «конструювання: моделі фонтана»): a plastic bottle with its bottom cut off hangs
 * neck down on a stand; from the neck a tube goes down, along the table and up to a glass nozzle pointing up over a
 * basin. Water is poured into the bottle and kept at one level; the bottle is set so that the level stands so high
 * above (or below) the nozzle, and the jet's top is read on a ruler. The physics is the domain's: the water's speed out
 * of the nozzle from the head less the tube's friction (Torricelli, Hagen–Poiseuille), the jet's height from its
 * speed (energy); the water's density and viscosity are the catalogue's. Here — only the fountain itself.
 */

/** The tube: a silicone tube 1 m long; its inner diameter. */
export const FOUNTAIN_TUBE_LENGTH = 1;
export const FOUNTAIN_TUBE: SourcedValue = sv(0.006, 'm', 'silicone tube, inside', 'estimate', 0.15, [cite('spark', 'estimate', 'a common silicone or aquarium tube is 6 mm wide inside', 0.006)], 'Estimate: a common size.');
/** The nozzle: a glass tube drawn out to a 2 mm tip. */
export const FOUNTAIN_NOZZLE = 0.002;
/** The ruler by the jet: a centimetre is what can be told of its trembling top. */
export const FOUNTAIN_RULER = 0.01;
/** How far the bottle goes on its stand: 10 cm under the nozzle to 50 cm over it. */
const LOW = -0.1;
const HIGH = 0.5;

export type FountainCommand = { readonly type: 'lab.fountain'; readonly head: number };

export const fountainCommand: CommandHandler<FountainCommand> = {
  type: 'lab.fountain',
  apply(state, c) {
    if (!(c.head >= LOW && c.head <= HIGH)) return err(msg('fountain-model-command-apply'));
    const water = COMPONENTS.water.phases.liquid!;
    const liquid = { density: water.density!.value, viscosity: water.viscosity!.value };
    const D = FOUNTAIN_TUBE.value;
    const v = apply('mechanics.pipe-outflow-speed', c.head, G, FOUNTAIN_TUBE_LENGTH, D, FOUNTAIN_NOZZLE, liquid.density, liquid.viscosity);
    // The same water through the wider tube, slower.
    const vTube = v * (FOUNTAIN_NOZZLE / D) ** 2;
    const re = apply('mechanics.reynolds', liquid.density, vTube, D, liquid.viscosity);
    if (re > LAMINAR_REYNOLDS.value) return err(msg('fountain-model-command-apply-2'));
    const jet = v > 0 ? apply('mechanics.rise-height', v, G) : 0;
    const record: MeasurementRecord = {
      kind: 'measurement',
      instrument: 'ruler',
      quantity: 'length',
      value: Math.round(jet / FOUNTAIN_RULER) * FOUNTAIN_RULER,
      exact: jet,
      entities: [],
      inputs: { head: c.head, speed: v, ideal: c.head > 0 ? apply('mechanics.torricelli', G, c.head) : 0, loss: apply('mechanics.poiseuille', liquid.viscosity, FOUNTAIN_TUBE_LENGTH, vTube, liquid.density, G, D), reynolds: re, tube: vTube, g: G, division: FOUNTAIN_RULER },
    };
    return ok({ state, kind: 'measurement', externalEnergy: 0, trace: [record] });
  },
};

const cm = (x: number) => Math.round(Math.abs(x) * 100);
export const FOUNTAIN_TEXT: Record<FountainCommand['type'], (c: FountainCommand) => { say: LocalizedText; button: LocalizedText; plan: LocalizedText }> = {
  'lab.fountain': (x) => {
    const c = x as FountainCommand;
    const below = c.head <= 0;
    const where = below ? msg('fountain-model-labfountain-where', { head: String(cm(c.head)) }) : msg('fountain-model-labfountain-where-2', { head: String(cm(c.head)) });
    return {
      say: msg('fountain-model-labfountain-say', { where: (l: Locale) => where[l], value: (l: Locale) => below ? '' : t(l, 'fountain-model-say-uk') }),
      button: msg('fountain-model-labfountain-button', { value: below ? '⬇' : '⬆', where: (l: Locale) => where[l] }),
      plan: msg('fountain-model-labfountain-plan', { where: (l: Locale) => where[l] }),
    };
  },
};
