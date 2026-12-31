import type { Locale, LocalizedText } from '../knowledge/i18n.js';
import { localized } from '../knowledge/messages.js';
import type { LabParams, LabStatus } from './thermal-lab.js';
import type { ProtocolStep } from './protocol.js';
import type { ExperimentKind } from '../experiments/index.js';
import { CARDS, VESSEL_CARDS } from '../experiments/cards.js';

/**
 * Ready-made experiments, grouped by school grade and topic. Each sets up the
 * lab, asks a question, may carry a plan of further steps the Professor walks
 * through, and names the formulas it is about — their curriculum quotes show
 * where in the programme it belongs. Free play stays free: a preset is a start.
 */
export interface Preset {
  readonly id: string;
  /** School grade; null — for everyone, beyond a particular grade. */
  readonly grade: number | null;
  readonly topic: LocalizedText;
  readonly title: LocalizedText;
  /** The question to think about before pressing "Start". */
  readonly question: LocalizedText;
  /**
   * The question put in one line, over the choices («Чи замерзне спирт у морозилці?»). Not given — the last
   * question of `question` (presetAsk), when it stands on its own.
   */
  readonly ask?: LocalizedText;
  readonly params: LabParams;
  /** Put into the vessel before the start (hot water poured into cold, a block from boiling water). */
  readonly setup?: readonly Exclude<ProtocolStep, { kind: 'operation' }>[];
  /** Further steps after the first one (the first is `params` itself). */
  readonly plan?: readonly ProtocolStep[];
  /** Formula ids from the catalogs — for "where it is in the programme". */
  readonly formulas: readonly string[];
  /** Show only the programme quotes that contain this ("плавлен" — melting, not boiling). */
  readonly quoteHas?: string;
  /**
   * Programmes it belongs to beyond what its formulas say (a required practical of another
   * country's course): the programme, the grade if it has one, and the exact wording.
   */
  readonly programs?: readonly PresetProgram[];
  /**
   * A measuring procedure, led step by step from the very start (no "Start"): each plan step is a
   * button; the readings go onto the board one by one.
   */
  readonly guided?: boolean;
  /**
   * An experiment with a catch: the belief most people hold, which it overturns (one sentence). When the prediction
   * falls for it — or there was none — the Professor giggles at the answer.
   */
  readonly trick?: LocalizedText;
  /**
   * Stories from beyond the lesson (history, culture), each with its source among the knowledge's sources: one of them,
   * at random, closes «Чому так?» each time the experiment is done.
   */
  readonly asides?: readonly LocalizedText[];
  /** What is known from the start, on the board before any step (id `given:…`, formula `l = 100 см`): a change of conditions rewrites only the value. */
  readonly given?: readonly { readonly id: string; readonly title: LocalizedText; readonly formula: LocalizedText }[];
  /** When the choices are offered: before the start (a prediction, default) or at the end (the conclusion). */
  readonly choicesAt?: 'start' | 'end';
  /**
   * Board lines (id starts) whose numbers are the answer to the question asked at the end: until the
   * conclusion is picked, the board shows their formula only, then chalks the numbers in.
   */
  readonly answerOnBoard?: readonly string[];
  /** 'measurements': the board writes only what was measured — the heating in it is just the way to a temperature. */
  readonly board?: 'measurements';
  /** The mechanics bench is on the table instead of the vessel: a spring on a stand, a block on a board. */
  /** What stands on the table, when it is not the bench's usual (one bench, another set: a bubble in washing-up liquid). */
  readonly benchSetup?: LocalizedText;
  readonly bench?: ExperimentKind;
  /** The choices come as a table of this property (the experimenter looks the result up in it). */
  readonly choiceTable?: 'density';
  /**
   * Possible answers to the question, to pick before the start (a prediction).
   * Which one is right is not written here: the answer works it out from the run.
   */
  readonly choices?: readonly Choice[];
  /** Ask for a prediction (minutes) before the start. */
  readonly predict?: boolean;
  /** How the run ends in the model (checked by tests). */
  readonly expect: LabStatus['kind'];
  /**
   * Other honest endings at the ends of its conditions: a hob too weak for so much water — it stalls, losing as much
   * heat as it gets. The answer tells of them; the tests and the page take them as meant, not as failures.
   */
  readonly alsoExpect?: readonly LabStatus['kind'][];
  /** What may be changed before the start, and how the experiment is built from it. */
  readonly vary?: PresetVary;
}

/**
 * What the experimenter may change in a ready-made experiment before it starts, within its own frame: an
 * amount, a temperature, a material from a short list. The preset is built from the chosen values (its
 * setup, plan, question and choices follow them); the answer is worked out from the run as always.
 */
export type PresetControl = {
  readonly id: string;
  readonly label: LocalizedText;
  /** Not offered to the pupil: a choice drawn anew each run (what is to be found out); its `value` — the default for tests and pages. */
  readonly hidden?: boolean;
} & (
  // A number within its frame; `step` 0 — any value at all (the pupil's own measurement), otherwise kept on its step.
  // `unit` — its symbol's id (`unit-sym-<id>` in units.ftl; '' — a bare number); the value is kept in it. The units it may
  // be put in come from its family, in the system chosen in the header (control-units.ts) — no experiment lists them.
  // `maxBy` — where the top of the frame hangs on the other conditions (`max` — the widest it can be).
  | { readonly kind: 'number'; readonly unit: string; readonly min: number; readonly max: number; readonly step: number; readonly value: number; readonly maxBy?: (v: PresetValues) => number }
  | { readonly kind: 'choice'; readonly options: readonly Choice[]; readonly value: string }
  // A place on the Earth, as «name|latitude|longitude»: the default for Ukrainian, another for English (an example each).
  | { readonly kind: 'place'; readonly value: string; readonly en: string }
);
export { parsePlace, placeValue, type Place } from './place.js';
import { parsePlace } from './place.js';
import { defaultValues, ELECTRIC, MEDIA, varied } from './preset-kit.js';
export { defaultValues };
export type PresetValues = Readonly<Record<string, number | string>>;
export type PresetVariant = Partial<Pick<Preset, 'params' | 'setup' | 'plan' | 'ask' | 'question' | 'choices' | 'given'>>;
export interface PresetVary {
  readonly controls: readonly PresetControl[];
  readonly build: (v: PresetValues) => PresetVariant;
}

/** The top of a number's frame under these conditions: its own `max`, or what its `maxBy` makes of them (never above `max`). */
export const controlMax = (c: Extract<PresetControl, { kind: 'number' }>, v: PresetValues): number => Math.min(c.max, c.maxBy?.(v) ?? c.max);

/** The values within the preset's frame: out-of-range or unknown ones fall back to the defaults; a number above a top that hangs on the other conditions comes down to it. */
export function boundedValues(p: Preset, v: PresetValues): PresetValues {
  const all = { ...defaultValues(p), ...v };
  return Object.fromEntries(
    (p.vary?.controls ?? []).map((c) => {
      const x = all[c.id];
      if (c.kind === 'number') return [c.id, typeof x === 'number' && x >= c.min && x <= c.max ? Math.min(x, controlMax(c, all)) : c.value];
      if (c.kind === 'place') return [c.id, parsePlace(x) ? String(x) : c.value];
      return [c.id, typeof x === 'string' && c.options.some((o) => o.id === x) ? x : c.value];
    }),
  );
}

/** The preset with these values: its setup, plan, question and choices built from them. */
export function withValues(p: Preset, v: PresetValues): Preset {
  if (!p.vary) return p;
  return { ...p, ...p.vary.build(boundedValues(p, v)) };
}

/** A run's hidden conditions: each drawn at random from its options. */
export const drawnValues = (p: Preset, random: () => number = Math.random): PresetValues =>
  Object.fromEntries((p.vary?.controls ?? []).flatMap((c) => (c.hidden && c.kind === 'choice' ? [[c.id, c.options[Math.floor(random() * c.options.length)]!.id] as const] : [])));

export interface PresetProgram {
  /** Id in CURRICULA. */
  readonly program: string;
  readonly grade?: number;
  /** The item in the programme ("Required practical 3", "ЛР № 9"), for the chip. */
  readonly item?: string;
  /** The programme's topic it belongs to ("Тема 3. Взаємодія тіл. Сили в природі"). */
  readonly topic?: string;
  /** Where the textbook has it: a source id and the place ("§ 34, лабораторна робота № 9, с. 243"). */
  readonly textbook?: { readonly source: string; readonly at: string };
  /** same — this very experiment is in the programme; related — the same idea on another substance. */
  readonly match: 'same' | 'related';
  /** Exact wording from the programme, in its original language. */
  readonly quote: string;
}

export interface Choice {
  readonly id: string;
  readonly label: LocalizedText;
}
export { DENSITY_TABLE } from './preset-kit.js';

/** The question over the choices: the preset's own `ask`, or the last sentence of its text that asks something. */
export function presetAsk(p: Preset): LocalizedText {
  const last = (t: string) => (t.match(/[^.!?…]*\?/g) ?? []).pop()?.trim() ?? '';
  return p.ask ?? localized((l: Locale) => last(p.question[l]));
}

/**
 * Does the experiment need a thermometer? Not when all it works out is mechanics (a density, a buoyant force,
 * a lever): there the temperature only stands in the way. Solutions keep it — solubility goes with temperature.
 */
export const needsThermometer = (p: Preset): boolean => !p.formulas.length || !p.formulas.every((f) => f.startsWith('mechanics.'));

/** At most this many choices are offered at once: enough to look for the answer, not a list to wade through. */
export const MAX_CHOICES = 10;

/**
 * The rows of a table offered to look the result up in: the MAX_CHOICES nearest to the measured value (as one
 * looks in a reference table — near the number one got), in the table's order. Not measured yet — the first ones.
 */
export function nearestRows(rows: readonly Choice[], measured: number | null, valueOf: (id: string) => number): Choice[] {
  if (measured === null) return rows.slice(0, MAX_CHOICES);
  const near = [...rows].sort((a, b) => Math.abs(valueOf(a.id) - measured) - Math.abs(valueOf(b.id) - measured)).slice(0, MAX_CHOICES);
  return rows.filter((r) => near.includes(r));
}

/**
 * The ready-made experiments in the order the programmes take them up: by grade, the topics in turn, and within a
 * topic in the order of its content (Holovko's) with Kreminskyi's lab works by their numbers — the two programmes go
 * the same way. An experiment of several grades stands where its first one puts it (the lever: Holovko's grade 7,
 * topic 4, is Kreminskyi's grade 8, lab work 1 — so it comes last in grade 7 and first in grade 8). Chemistry's own
 * stand before the physics ones they share a list with. Those for everyone — at the end. Every experiment is here
 * (a test checks): a new one is put in its place.
 */
export const PRESET_ORDER: readonly string[] = [
  // Grade 7. The introduction: measuring; mechanical motion.
  'small-bodies', 'leaf-area', 'read-thermometer', 'light-meter', 'bubble-speed', 'relative-motion', 'average-speed', 'wind-speed', 'map-scale', 'strobe-photo', 'snail-speed', 'plant-motion', 'rotation-period', 'pendulum', 'windlass',
  // Interaction of bodies. Force: mass, density, elasticity, friction.
  'coin-inertia', 'contact-forces', 'carts-mass', 'lever-balance', 'mystery-metal', 'liquid-density', 'adding-forces', 'hooke-spring', 'weight-in-lift', 'mass-gravity', 'friction-factors', 'friction-coefficient', 'drag-form', 'ball-in-liquids', 'liquid-tower', 'solar-noon', 'roots-gravity', 'air-column', 'solar-system-model', 'calendars', 'newton-cannon', 'scales-diy', 'dyno-diy', 'rubber-motor', 'bulk-density',
  // Pressure: of solids; Pascal's law and the pressure at a depth; communicating vessels; the hydraulic machine;
  // the atmosphere's; the buoyant force; floating.
  'block-pressure', 'depth-pressure', 'hydrostatic-paradox', 'communicating-vessels', 'fountain-model', 'hydraulic-press', 'atmospheric-pressure', 'hydrostatic-weighing', 'archimedes-salt', 'floating-conditions', 'cartesian-diver', 'ice-level', 'balloon-lift', 'paper-cups', 'mandarin-float',
  // Mechanical work and energy: energy changing form; the lever and the slope (Kreminskyi: grade 8, lab works 1–2).
  'stairs-power', 'rolling-energy', 'ball-bounce', 'lever-moments', 'pulley', 'slope-efficiency', 'gear-train',
  // Chemistry, grade 9, topic 1: solutions.
  'mass-fraction', 'grow-crystals', 'heat-of-solution', 'supersaturated',
  // Grade 8. Thermal phenomena: heat balance (lab work 3), specific heat (4), melting (5), then solidifying,
  // boiling and evaporation.
  'mix-hot-cold', 'specific-heat-water', 'which-metal', 'specific-heat-metal', 'melt-ice', 'ice-latent-heat', 'freeze-water', 'stearic-cooling', 'melt-tin', 'salt-in-pot', 'road-salt', 'alcohol-vs-water', 'lid-or-not', 'sea-salt',
  // Electric phenomena: resistance (6), series (7), parallel (8), power (9), heating by a current and a heater's
  // efficiency (10), the current in solutions.
  'conductor-resistance', 'series-circuit', 'parallel-circuit', 'consumer-power', 'joule-heating', 'boil-a-litre', 'heater-efficiency', 'does-water-conduct', 'electrolysis', 'copper-sulfate-electrolysis',
  // Grade 9. The current in different media (lab works 1–3); magnetic and electromagnetic phenomena (4–5).
  'resistance-temperature', 'diode-black-box', 'electrochemical-equivalent', 'electromagnet', 'electromagnetic-induction',
  // For everyone.
  'oil-does-not-boil', 'alcohol-in-freezer', 'weigh-the-water', 'grand-chain',
];
/** Every ready-made experiment is a module's (src/experiments: their cards, of the bench and in the vessel). */
const ALL: readonly Preset[] = [...CARDS, ...VESSEL_CARDS].flatMap((c) => c.presets);
const rank = (p: Preset) => {
  const k = PRESET_ORDER.indexOf(p.id);
  return k < 0 ? PRESET_ORDER.length + ALL.indexOf(p) : k;
};
export const PRESETS: readonly Preset[] = [...ALL].sort((a, b) => rank(a) - rank(b));

/** Grades that have presets, in order; null (for everyone) last. */
export const PRESET_GRADES: readonly (number | null)[] = [...new Set(PRESETS.map((p) => p.grade))].sort((a, b) => (a ?? 99) - (b ?? 99));

/**
 * Every ready-made experiment is led step by step, like a guided procedure: what goes into the
 * vessel first, then the operation itself, then the rest of the plan — each a button on the page.
 */
export function guidedPlan(p: Preset): ProtocolStep[] {
  if (p.guided) return [...(p.plan ?? [])];
  const q = p.params;
  const first: ProtocolStep = {
    kind: 'operation',
    action: q.action,
    ...(q.target === undefined ? {} : { target: q.target }),
    ...(q.heater ? { heater: q.heater } : {}),
    ...(q.cooler ? { cooler: q.cooler } : {}),
    ...(q.supply ? { supply: q.supply } : {}),
    ...(q.duration === undefined ? {} : { duration: q.duration }),
  };
  return [...(p.setup ?? []), first, ...(p.plan ?? [])];
}
