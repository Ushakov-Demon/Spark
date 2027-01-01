// The texts are here already (boot.ts loads the page's language before this module).
import { loadLocale, openingLocale } from './locales.js';
import { form, localeReady, localized, msg, t as tl } from '../src/knowledge/messages.js';
import type { Subject } from '../src/knowledge/types.js';
import { createCommandRegistry, createExperimentSession, createSimulation, entityId, seconds, type ExperimentSession } from '../src/core/index.js';
import { celsius, kelvin, toCelsius } from '../src/core/units.js';
import { bodyMass, createThermalSolver, energySplit, isBurner, isHeater, isThermalBody, liquidConcentration, solubilityAt, soluteBehaviour, solutionDensity, type ThermalBody } from '../src/domains/thermal/index.js';
import {
  childrenOf,
  COOLERS,
  HEATERS,
  itemsUnder,
  powerAt,
  canHeat,
  typicalVesselMass,
  VESSELS,
  vesselGeometry,
  type CoolerId,
  type EquipmentItem,
  type HeaterId,
  type VesselId,
  EQUIPMENT,
  ELECTRODE_MATERIALS,
  type ElectrodeMaterial,
} from '../src/equipment/index.js';
import { buildMeasuredReport, buildReport, entityLabel, formatDuration, formatQuantity, renderHtml, sig, type Block, type ExplainContext } from '../src/explain/index.js';
import { LOCALES, NUMBER_LOCALE, tr, type Locale, type LocalizedText } from '../src/knowledge/i18n.js';
import { textFor, type Level } from '../src/knowledge/levels.js';
import { getCurriculum } from '../src/knowledge/curricula.js';
import { getSource } from '../src/knowledge/sources.js';
import { sourceLink } from './source-link.js';
import {
  actionUses,
  LAB_ACTIONS,
  LAB_COMMANDS,
  labCourse,
  boardLines,
  measuredFormulas,
  measuredLines,
  stepPlace,
  formatReading,
  weigh,
  weighingsOf,
  readingsOf,
  readingText,
  formatMeasured,
  liquidDensity,
  pieceShare,
  floatsInside,
  tubeGlass,
  sandFull,
  TUBE_DIAMETER,
  TUBE_LENGTH,
  BENCH_WEIGHT,
  stepCommand,
  OPERATIONS,
  BENCH_TEXT,
  BENCH_SETUP,
  defaultValues,
  parsePlace,
  withValues,
  drawnValues,
  boundedValues,
  controlMax,
  type PresetValues,
  BENCH_BLOCK,
  BENCH_SPRING_L0,
  BENCH_SPRING_K,
  LAB_COOLER_ID,
  LAB_HEATER_ID,
  LAB_VESSEL_ID,
  LAB_SUPPLY_ID,
  labCautions,
  labGoalReached,
  labImpossibility,
  labSetup,
  labStatus,
  labSubject,
  labDebrief,
  goalOptions,
  type LabExpectation,
  labSummary,
  stepOutcome,
  SAMPLE_ID,
  type LabAction,
  type LabParams,
  type LabStatus,
  configureStep,
  recordingOf,
  replayStep,
  parseRecording,
  type Recording,
  type ReplayStep,
  PRESET_ANSWERS,
  answerWithFormulas,
  type PresetAnswer,
  fitChoices,
  isDrySample,
  substancesFor,
  vesselsFor,
  addableTo,
  PRESETS,
  PRESET_GRADES,
  nearestRows,
  needsThermometer,
  presetAsk,
  guidedPlan,
  freshParams,
  stepParams,
  presetPrograms,
  presetSubjects,
  presetGradesIn,
  presetTopicIn,
  type ControlUnit,
  type UnitSystem,
  type TemperatureScale,
  UNIT_SYSTEMS,
  TEMPERATURE_SCALES,
  scaleOf,
  setDisplayUnits,
  inSI,
  temperatureText,
  controlUnits,
  fromShown,
  toShown,
  type Preset,
  type PresetControl,
  type ProtocolStep,
  LAB_KNOWLEDGE,
  type LabCommand,
  sampleOf,
  labFixes,
  labProgress,
  noProgress,
  stallFixes,
  type LabFix,
  experimentOf,
} from '../src/scenarios/index.js';
import type { ExperimentResult } from '../src/core/experiment.js';
import { loadAllExperiments, loadPreset, presetLoaded, sceneOf } from './experiments/index.js';
import { BODY_COLOR } from './graphics/scene/kit.js';
import type { SystemState } from '../src/core/state.js';
import { COMPONENTS, type ComponentId } from '../src/components/index.js';
import { cellReaction, cellReading, createElectricalSolver, GAS_CONSTANT, isSupply, molesToMass } from '../src/domains/electrical/index.js';
import { STANDARD_ATMOSPHERE } from '../src/domains/mechanics/constants.js';
import { SUPPLIES, supplyVoltage, type SupplyId } from '../src/equipment/supplies.js';
import { MASS_SCALE_IDS, SCALE_IDS, SCALES, type ScaleId } from '../src/equipment/scales.js';
import { SUBSTANCE_FAMILIES, SUBSTANCES, type SubstanceId, type SubstanceItem } from '../src/substances/index.js';
import { createChart } from './chart.js';
import { searchPlaces } from './place-search.js';
import { catalogHtml, catalogUi, pagePath, parsePath, presetDescription, SITE, type Route } from './site.js';
import { esc, labSheetHtml as labSheetHtmlIn, planStepLabel as planStepLabelIn, predictsFirst, TOPIC_NUMBER, unspoiledSteps } from './experiment-sheet.js';
import { goOnClick, goOnHtml, goOnMark, goOnOf, goOnReady, goOnReset } from './go-on.js';
import { createKnob } from './knob.js';
import { aboutHtml, ABOUT_UI, BUG_TEXT, bugReport, bugUrl, DEVELOPER, SAFETY_LINE } from './about.js';
import { annotate, installFootnotes } from './terms.js';
import type { BenchView } from './graphics/scene/bench.js';
import { LIBRARY_PAGES, LIBRARY_UI, libraryHtml, libraryRoute, otherLocale, type LibraryPage } from './library.js';
import { createChooser, fly, type ChoiceCard, type ChooserStage } from './chooser.js';
import { variantStepper } from './variants.js';
import { deviceSvg } from './graphics/scene/devices.js';
import { baseFor, vesselGeom } from './graphics/scene/vessels.js';
import { H, W } from './graphics/scene/constants.js';
import { LIQUID_TINT } from './graphics/scene/colors.js';
import { createScene, incandescent, signedLabel, vesselPreview, type DeviceKind, type LiquidKind, type SceneView, type VesselShape } from './scene.js';
import { icon } from './graphics/icons/index.js';
import { ballSvg, blockSvg, bottleSvg } from './graphics/shelf/pictures.js';
import { createConsole } from './console.js';
import { fetchArticle, paperHtml } from './newspaper.js';
import { babble, buzzing, currentVoice, fizz, giggle, hum, hush, plop, setMusic, setSound, setVoice, soundOn, speechVoiceName, swish, VOICE_IDS, type VoiceId } from './sounds/index.js';
import { referenceHtml, type RefTarget } from './reference.js';
import { RECIPES, type RecipeId } from '../src/recipes/index.js';
import { UI } from './ui-text.js';
import { createFinger } from './finger.js';
import { glide, glideToTop } from './glide.js';
import { answerLines } from '../src/scenarios/preset-kit.js';
import { reshowUnits, watchUnits } from './units-view.js';
import { instant, isOn, moving, setOn, store, type Switch } from './prefs.js';

/** A phone (a touch screen, small): the lab lays itself out for it (see «a phone: the scene takes the screen»). */
const PHONE = matchMedia('(pointer: coarse) and (max-width: 950px), (pointer: coarse) and (max-height: 500px)');
const phone = () => PHONE.matches;
/** The phone's drawer shows the settings (not the experiments); the bubble was folded for a step's motion. */
let drawerSettings = false;
/** The page scrolls itself to the scene (a start or a step on a phone): the header stays away meanwhile. */
let steering = false;
/** How far (px) the scene's top is above the screen before the header may come back; how far a scroll up brings it. */
const HEAD_AWAY = 40;
const HEAD_SCROLL = 30;
let foldedForStep = false;
/** The page the address names (the site: /, /experiments/, /experiments/<id>/, the same under /en/). */
const where = parsePath(location.pathname);
/** The language boot.ts loaded the texts of. */
let locale: Locale = openingLocale();
/** The explanation's level: fixed for now — the experiments are not written per level yet, so the choice is hidden (docs/TODO.md). */
const level: Level = 'school';


// ---------- DOM helpers ----------
const $ = <T extends HTMLElement>(sel: string) => document.querySelector<T>(sel)!;
function el<K extends keyof HTMLElementTagNameMap>(tag: K, props: Readonly<Record<string, unknown>> = {}, ...children: (Node | string)[]): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  Object.assign(e, props);
  e.append(...children);
  return e;
}
/** Replace an element's HTML only when it changed. */
function setHtml(sel: string, html: string) {
  const e = $(sel);
  if (e.innerHTML !== html && e.dataset['html'] !== html) {
    e.innerHTML = html;
    e.dataset['html'] = html;
  }
}
const round = (x: number, digits = 2) => Math.round(x * 10 ** digits) / 10 ** digits;

// ---------- experiment state ----------
const DT = seconds(0.5);
/** No motion: a step runs through in slices of this much model time (the chart's points are 5 s apart), for at most this many ms a frame. */
const RUN_THROUGH_SLICE = seconds(10);
const RUN_THROUGH_BUDGET = 40;
// The electrical solver runs first: it sets the Joule heat the thermal solver then spreads.
const simulation = createSimulation({ solvers: [createElectricalSolver(), createThermalSolver()], fixedDt: DT });
const commands = createCommandRegistry<LabCommand>(LAB_COMMANDS);

/** The sandbox as it starts (and starts again when the panel switches tabs). */
const SANDBOX_START: LabParams = {
  action: 'boil',
  substance: 'water',
  liters: 1,
  startTemp: 20,
  vessel: 'pot',
  size: 2,
  material: 'steel',
  lid: false,
  heater: { id: 'electric-hotplate', rating: 2000, knob: 0.7 },
  roomTemp: 20,
};
let params: LabParams = SANDBOX_START;
/** Remembered while the action switches between heating and cooling. */
let lastHeater: NonNullable<LabParams['heater']> = params.heater!;
let lastCooler: NonNullable<LabParams['cooler']> = { id: 'freezer', setpoint: -18 };
let lastSupply: NonNullable<LabParams['supply']> = { id: 'bench-supply', knob: 0.4 };

let session: ExperimentSession<LabCommand>;
/** State at the start of the current step (the whole experiment's start for step 1). */
let initialState: SystemState;
/** Finished steps of this experiment, oldest first; the current step is `session`. */
interface StepRecord {
  readonly params: LabParams;
  readonly result: ExperimentResult<LabCommand>;
  readonly status: LabStatus;
  readonly adds: readonly Added[];
}
interface Added {
  readonly what: LocalizedText;
  readonly mass: number; // kg
}
let history: StepRecord[] = [];
/** The current step's own settings (the shelf may already show the next step's). */
let stepP: LabParams = params;
/** Added during the current step / after it finished (those go to the next step). */
let stepAdds: Added[] = [];
let pendingAdds: Added[] = [];
/** The current step's record, frozen at the moment it finished. */
let doneRecord: Omit<StepRecord, 'adds'> | null = null;
/** A ready-made experiment in progress: its question and the steps still to do. */
let preset: Preset | null = null;
/** Setting the table up over it, thing by thing (see «choosing over the table»). */
type AssemblyStage = 'what' | 'action' | 'device' | 'vessel' | 'substance';
let assembly: { readonly stages: readonly AssemblyStage[]; at: number; readonly placed: Set<'device' | 'vessel' | 'liquid'>; readonly edit: boolean } | null = null;
/** The row of things to add during the experiment is shown. */
let adding = false;
/** Something has been set on the table: an experiment chosen, a thing taken from the shelf, a recording played. Before that it is empty. */
let tableSet = false;
/** The ready-made experiment as it was chosen: starting over begins it anew from this (its steps change params on the way). */
let presetGiven: Preset | null = null;
/** The values a ready-made experiment was started with (what may be changed in it before the start). */
let presetVals: PresetValues = {};
let plan: ProtocolStep[] = [];
/** The answer to a ready-made experiment's question, once its plan is done. */
let presetAnswer: PresetAnswer | 'computing' | null = null;
/** The experiment's story (its LZ) that closes «Чому так?» in the answer — not in «Пояснити». */
let presetAside: LocalizedText | undefined;
/** Changes that would make the goal reachable (offered with buttons). */
let fixes: LabFix[] | 'computing' = [];
let warnings: readonly LocalizedText[] = [];
let running = false;
let finished = false;
let speed = 60;
let acc = 0;
let lastFrame = 0;
/** Was a current flowing at the last render (the power supply humming)? */
let humFlowing = false;
let points: { sample: { t: number; v: number }[]; vessel: { t: number; v: number }[]; source: { t: number; v: number }[] } = { sample: [], vessel: [], source: [] };
let lastPointAt = -Infinity;
let checkpoint: { t: number; T: number; s: number; m: number } | null = null;
/** Headline of the finished (or stalled) experiment; re-rendered on language change. */
let headline: (() => Block[]) | null = null;
/** Optional prediction or goal: minutes to reach the action's goal. */
let expectKind: 'none' | 'prediction' | 'goal' = 'none';
let expectMinutes = 10;
let goalChoices: ReturnType<typeof goalOptions> | null | 'computing' = null;

const heaterItem = () => (params.heater ? HEATERS[params.heater.id] : undefined);
const vesselItem = () => VESSELS[params.vessel];
const substance = (): SubstanceItem => SUBSTANCES[params.substance];
const ctx = (): ExplainContext => ({ level, locale });
const t = () => UI[locale];
const currentPower = (knob: number) => {
  const h = heaterItem();
  if (!h || !params.heater) return 0;
  return canHeat(h, vesselItem(), params.material, params.size).ok ? powerAt(h, params.heater.rating, knob) : 0;
};

function sample() {
  const e = session.state.entities[entityId(SAMPLE_ID)];
  return e && isThermalBody(e) ? e : undefined;
}
function temperature(id: string): number | undefined {
  const e = session.state.entities[entityId(id)];
  return e && (isThermalBody(e) || isHeater(e)) ? e.state.temperature : undefined;
}

/** What the scene looked like at the end of each row of the protocol (a step, a measurement): to look at it again. */
let snapshots = new Map<string, SceneView>();
/** The row looked back at (its key), or null — the experiment as it is now. */
let lookingAt: string | null = null;
/** The row of the protocol whose end is on the scene now: a step just finished, a reading just taken. */
function liveRowKey(): string | null {
  if (running || instrumentBusy) return null;
  // (On the bench a row is a step that measured — the circuit reads two instruments in one; elsewhere a row is a reading.)
  const log = session.result().log;
  const rows = preset?.bench ? log.filter((e) => e.ok && readingsOf([e]).length).length : readingsOf(log).length;
  if (showingWeighing() || showingMeasure()) return `m:${history.length}:${rows - 1}`;
  return finished ? `s:${history.length}` : null;
}
/** A ready-made experiment led to its answer: it may go on freely from here (not on the bench: nothing is added there). */
const presetDone = () => !!preset?.guided && !plan.length && presetAnswer !== null && !preset.bench;
/** Answered and going on (choosing what to add or what to do, or something added): the dynamometer is taken away — it has done its part. */
const hangPutAway = (): boolean => presetDone() && (adding || goOnReady() || !!assembly);
/**
 * Going on after the answer: the experiment is a free one from now on — the same vessel with what is in it,
 * the protocol and the board kept; its own question is answered.
 */
function goOnFreely() {
  if (!presetDone()) return;
  preset = null;
  plan = [];
  buildShelf();
}
/** A look at the board planned for later (when a guided procedure is measured out). */
let readTimer = 0;
/** After the last step: the readings stay on the instruments this long before the table moves aside for the board. */
const READ_BOARD_AFTER = 10_000;
/** The last step's instrument is still moving: the wait for the board starts once it is at rest. */
let readWhenSettled = false;
function readBoardSoon() {
  window.clearTimeout(readTimer);
  readTimer = window.setTimeout(() => {
    // (Not over a look back at an earlier step, nor once something runs again.)
    if (!lookingAt && !running) scene.read(true);
  }, READ_BOARD_AFTER);
}
/** A new experiment: fresh setup, empty protocol. */
function newSession() {
  // The Professor turns from the board back to the table, ready (a look at the board still due from the last one is off).
  window.clearTimeout(readTimer);
  readWhenSettled = false;
  scene.read(false);
  snapshots = new Map();
  lookingAt = null;
  answerShown = null;
  replaying = null;
  instrumentBusy = false;
  answerWhenSettled = false;
  history = [];
  pendingAdds = [];
  points = { sample: [], vessel: [], source: [] };
  lastPointAt = -Infinity;
  beginStep(labSetup(params));
}

/** Start a step from a placed state (the vessel already stands where this step needs it). */
function beginStep(placed: { readonly state: SystemState; readonly warnings: readonly LocalizedText[] }) {
  boardEpoch++;
  initialState = placed.state;
  warnings = placed.warnings;
  session = createExperimentSession<LabCommand>({ initial: initialState, simulation, commands, sampleEvery: seconds(10) });
  running = false;
  finished = false;
  headline = null;
  checkpoint = null;
  lastSolid = null;
  stepP = params;
  stepAdds = pendingAdds;
  pendingAdds = [];
  doneRecord = null;
  presetAnswer = null;
  presetAnswerFormulas = [];
  fixes = labFixes(params);
  if (document.querySelector('#add summary')) buildAdd();
  acc = 0;
  record();
  $('#report').innerHTML = '';
  render();
}

const stepElapsed = () => session.state.time - initialState.time;
/** Has anything happened yet? (The page builds the shelf before the first session exists.) */
const experimentStarted = (): boolean => session !== undefined && (history.length > 0 || stepElapsed() > 0);

/** Close the current step (if it ran at all) and put it into the protocol. */
/** Put the vessel on the scales now (the button and the console); the reading goes to the log. */
function weighNow(scale: ScaleId): string {
  const entry = session.apply({ type: 'lab.weigh', scale });
  if (!entry.ok) return tr(entry.error, locale);
  lastWeigh = { at: session.state.time, step: session };
  boardEpoch++;
  render();
  return weighSay();
}
/** Read the marks or hang a body on the dynamometer now; the reading goes to the log. */
function measureNow(command: LabCommand): string {
  const entry = session.apply(command);
  if (!entry.ok) {
    lastMeasure = null;
    measureError = tr(entry.error, locale);
    render();
    return measureError;
  }
  measureError = '';
  lastMeasure = { at: session.state.time, step: session };
  // A circuit's key closed for a reading: the power supply hums for a moment, the louder the more current.
  if (['lab.circuit', 'lab.pair'].includes(command.type)) {
    const amps = readingsOf([entry]).find((x) => x.record.quantity === 'current')?.record.value ?? 0;
    hum(0.3 + amps / 2, 1.6);
  }
  // An instrument that moves on the scene (a balance, a spring, a pulled block): its reading is told once it is at rest.
  instrumentBusy = entry.ok && (experimentOf(command.type)?.busy(command as never) ?? null) !== null && moving();
  boardEpoch++;
  render();
  return measureSay();
}
/** An instrument on the scene is still on its way to its reading. */
let instrumentBusy = false;
let answerWhenSettled = false;
let lastMeasure: { readonly at: number; readonly step: ExperimentSession<LabCommand> } | null = null;
let measureError = '';
/** The mechanics bench of a preset, as its last reading left it: the spring with its weights, the block pulled or measured. */
/** The zero-centre milliammeter's reading: signed milliamperes («+26 мА», «−6 мА»). */
function benchView(): BenchView | null {
  const kind = preset?.bench;
  if (!kind) return null;
  const log = session.result().log.filter((e) => e.ok);
  const last = [...log].reverse().find((e) => e.command.type in BENCH_TEXT || ['lab.hang', 'lab.read-level'].includes(e.command.type));
  // Reading the marks of a cylinder: the vessel itself is on the table.
  if (last?.command.type === 'lab.read-level') return null;
  const r = last ? readingsOf([last])[0]?.record : undefined;
  const c = last?.command as ({ type: string } & Record<string, unknown>) | undefined;
  const show = (q: 'force' | 'length', v: number | null | undefined) => formatMeasured(q, v ?? 0, q === 'force' ? 0.1 : 0.001, locale);
  const base = { kind, block: BENCH_BLOCK.edges } as const;
  // A body weighed on the dynamometer hanging from the stand: the same on every bench.
  if (c?.type === 'lab.hang' && r) return { ...base, hang: show('force', r.value) };
  // An experiment module draws itself (web/experiments).
  const scene = sceneOf(kind);
  if (!scene) return base;
  const view = scene.view({ log, ...(last ? { last } : {}), ...(c ? { command: c } : {}), plan, substance: params.substance, locale });
  // The knobs on the scene hold only till the next step (or another experiment).
  const at = `${preset?.id}|${log.length}`;
  if (live && live.at !== at) live = null;
  return live && scene.live ? { ...base, scene: scene.live.apply(view, live.values), live: true } : { ...base, scene: view };
}
/** The scene's knobs as turned since the last step (`at` — which experiment and step they belong to). */
let live: { readonly at: string; readonly values: Readonly<Record<string, number>> } | null = null;
/** The latest level reading or dynamometer reading while nothing has happened since. */
function showingMeasure() {
  if (!lastMeasure || lastMeasure.step !== session || running || session.state.time !== lastMeasure.at) return null;
  const l = session.result().log;
  const last = l[l.length - 1];
  if (!last?.ok || !(last.command.type in BENCH_TEXT || ['lab.read-level', 'lab.hang'].includes(last.command.type))) return null;
  return readingsOf([last])[0] ?? null;
}
/** The multimeter's display: the coil's latest reading in this experiment, or dashes before the first. */
function ohmShown(): string {
  const last = [...allReadings()].reverse().find((x) => x.command.type === 'lab.ohm');
  return last && last.record.value !== null ? formatMeasured('resistance', last.record.value, last.record.inputs?.['division'] ?? 0.01, locale).replace(/\s*(Ом|Ω)$/, '') : '-.--';
}
/** Everything measured in this experiment, in order. */
function allReadings() {
  return [...history.map((h) => h.result.log), session.result().log].flatMap((l) => readingsOf(l));
}
const nameOfBody = (id: string) => tr(SUBSTANCES[id as SubstanceId]?.name ?? localized(() => id), locale);
function measureSay(): string {
  const u = t().measure;
  const m = showingMeasure();
  if (!m) return '';
  const all = allReadings();
  const i = all.findIndex((x) => x.record === m.record);
  const r = m.record;
  if (m.command.type === 'lab.read-level') {
    const div = r.inputs?.['division'] ?? 1e-6;
    const prev = [...all.slice(0, i)].reverse().find((x) => x.record.quantity === 'volume' && x.record.value !== null);
    const rise = prev && r.value !== null && r.value - prev.record.value! > div / 2 ? formatMeasured('volume', r.value - prev.record.value!, div, locale) : null;
    return u.levelSay(formatMeasured('volume', r.value, div, locale), rise);
  }
  const modBusy = instrumentBusy ? experimentOf(m.command.type)?.busy(m.command as never) : null;
  if (modBusy) return tr(modBusy, locale);
  const cm = (x: number) => formatMeasured('length', x, 0.001, locale);
  // The coil on the multimeter: its resistance at the water's temperature, and how much it grew since the first reading.
  if (m.command.type === 'lab.ohm') {
    const Om = (x: number) => formatMeasured('resistance', x, r.inputs?.['division'] ?? 0.01, locale);
    const t = sig(r.inputs?.['temperature'] ?? 20, 3, locale);
    const first = all.find((x) => x.command.type === 'lab.ohm' && x.record.value !== null);
    if (r.value === null) return '';
    if (!first || first.record === r) return tl(locale, 'main-resistance-first', { t, value: Om(r.value) });
    const dr = r.value - first.record.value!;
    return tl(locale, 'main-resistance-grown', { t, value: Om(r.value), dr: Om(dr) });
  }
  // The cathode on the balance: its mass, and after the current — how much heavier it came out.
  if (m.command.type === 'lab.cathode') {
    const g = (x: number) => formatReading('lab-balance', x, locale);
    const before = [...all.slice(0, i)].reverse().find((x) => x.command.type === 'lab.cathode' && x.record.value !== null);
    if (r.value === null) return '';
    if (!before) return tl(locale, 'main-cathode-first', { value: g(r.value) });
    const dm = r.value - before.record.value!;
    return tl(locale, 'main-cathode-grown', { value: g(r.value), dm: g(dm) });
  }
  // An experiment module: its own words for the step.
  const mod = experimentOf(m.command.type);
  if (mod) {
    const log = session.result().log;
    let at = log.length - 1;
    while (at > 0 && !(log[at]!.ok && log[at]!.command.type === m.command.type)) at--;
    const recs = readingsOf([log[at]!]).map((x) => x.record);
    if (mod.say) return mod.say(m.command as never, recs, locale, log.slice(0, at));
    const shown = mod.shown(m.command as never, recs, locale);
    return `${shown.charAt(0).toUpperCase()}${shown.slice(1)}.`;
  }
  // (Only the dynamometer from here on; another instrument without its own line says nothing rather than something wrong.)
  if (m.command.type !== 'lab.hang') return '';
  const c = m.command as Extract<LabCommand, { type: 'lab.hang' }>;
  const what = c.label ? tr(c.label, locale) : nameOfBody(c.substance);
  const air = c.into === 'liquid' ? [...all.slice(0, i)].reverse().find((x) => x.command.type === 'lab.hang' && (x.command as typeof c).into === 'air' && (x.command as typeof c).substance === c.substance && (x.command as typeof c).mass === c.mass) : undefined;
  const buoy = air && air.record.value !== null && r.value !== null ? formatMeasured('force', air.record.value - r.value, 0.1, locale) : null;
  return u.hangSay(what, c.into, formatMeasured('force', r.value, 0.1, locale), buoy, c.into === 'liquid' && (r.inputs?.['share'] ?? 1) < 1);
}

/** The latest weighing, while nothing has happened since (the scales stay on the drawing). */
let lastWeigh: { readonly at: number; readonly step: ExperimentSession<LabCommand> } | null = null;
let scale: ScaleId = (MASS_SCALE_IDS as string[]).includes(store.get('scale') ?? '') ? (store.get('scale') as ScaleId) : 'kitchen-scale';

/** Every weighing of this experiment, in order. */
function allWeighings() {
  return [...history.map((h) => h.result.log), session.result().log].flatMap((l) => weighingsOf(l));
}
const grams = (kg: number, sc: ScaleId) => formatReading(sc, kg, locale);
/** What the Professor says about the latest weighing: the reading, the tare, the change since last time. */
function weighSay(): string {
  const u = t().weigh;
  const all = allWeighings();
  const w = all[all.length - 1];
  if (!w) return '';
  if (w.reading === null) return u.overload(grams(SCALES[w.scale].spec.capacity.value, w.scale));
  const now = weigh(session.state, w.scale);
  const prev = [...all.slice(0, -1)].reverse().find((x) => x.reading !== null && x.scale === w.scale);
  const d = prev ? w.reading - prev.reading! : 0;
  const tiny = SCALES[w.scale].spec.resolution.value / 2;
  const change = prev && Math.abs(d) > tiny ? (d > 0 ? u.more(grams(d, w.scale)) : u.less(grams(-d, w.scale))) : null;
  const tare = now.tare;
  return u.say(grams(w.reading, w.scale), tare === null ? null : grams(tare, w.scale), tare === null ? null : grams(w.reading - tare, w.scale), change, !!prev && !change);
}

function closeStep() {
  // The result as it was at the end, with the whole log (also what was done in the pause after it).
  if (doneRecord) return void history.push({ ...doneRecord, result: { ...doneRecord.result, log: session.result().log }, adds: stepAdds });
  if (stepElapsed() <= 0 && !stepAdds.length) return;
  const result = session.result(labGoalReached(stepP, session.state));
  history.push({ params: stepP, result, status: labStatus(stepP, result, simulation, warnings), adds: stepAdds });
}

/**
 * The action or the device changed. Before anything happened it is still the setup;
 * once the experiment is under way the vessel moves on: the current step closes and
 * the next one starts with the same contents.
 */
function stepChanged() {
  tableSet = true;
  replaying = null;
  goOnFreely();
  buildShelf();
  const done = session.result().log;
  if (!history.length && stepElapsed() === 0 && !stepAdds.length && !done.length) return newSession();
  // No time passed in this step: it is still being set up. Set it up anew and do again what was
  // done in it (salt added, the vessel weighed) — the same state gives the same result.
  if (stepElapsed() === 0) {
    pendingAdds = stepAdds;
    beginStep(configureStep(initialState, params));
    for (const e of done) if (e.ok) session.apply(e.command);
    return render();
  }
  closeStep();
  beginStep(configureStep(session.state, params));
}

function record() {
  const time = session.state.time;
  if (time - lastPointAt < 5 && time !== 0) return;
  lastPointAt = time;
  const m = time / 60;
  const s = temperature(SAMPLE_ID);
  const v = temperature(LAB_VESSEL_ID);
  const h = temperature(LAB_HEATER_ID);
  if (s !== undefined) points.sample.push({ t: m, v: toCelsius(kelvin(s)) });
  if (v !== undefined) points.vessel.push({ t: m, v: toCelsius(kelvin(v)) });
  if (h !== undefined && heaterItem()?.spec.method === 'contact') points.source.push({ t: m, v: toCelsius(kelvin(h)) });
}

// ---------- knob / switch ----------
let knobTimer: number | undefined;
/** What the knob turns: a heater's power or a lab supply's voltage. */
const knobTurns = (): 'heater' | 'supply' | null =>
  params.supply ? (SUPPLIES[params.supply.id].spec.control === 'knob' ? 'supply' : null) : params.heater ? 'heater' : null;
const knob = createKnob(
  (v) => knobChanged(v),
  (v) =>
    knobTurns() === 'supply'
      ? formatQuantity(supplyVoltage(SUPPLIES[params.supply!.id], v), 'V', { locale, level: 'school' })
      : v === 0
        ? t().off
        : formatQuantity(currentPower(v), 'W', { locale, level: 'school' }),
);
function knobChanged(v: number) {
    const what = knobTurns();
    if (!what) return;
    if (what === 'supply') {
      params = { ...params, supply: { ...params.supply!, knob: v } };
      lastSupply = params.supply!;
    } else {
      params = { ...params, heater: { ...params.heater!, knob: v } };
      lastHeater = params.heater!;
    }
    window.clearTimeout(knobTimer);
    // Before the start the knob is part of the setup; afterwards it is an action in the log.
    if (stepElapsed() === 0 && !history.length) return newSession();
    knobTimer = window.setTimeout(() => (what === 'supply' ? sendVoltage(v) : sendPower(v)), running ? 150 : 0);
    render();
}

function sendVoltage(v: number) {
  session.apply({ type: 'electrical.supply.set', entity: LAB_SUPPLY_ID, voltage: supplyVoltage(SUPPLIES[params.supply!.id], v) });
  headline = null;
  checkpoint = null;
  render();
}

function sendPower(v: number) {
  const power = currentPower(v);
  session.apply({ type: 'thermal.heater.set', entity: LAB_HEATER_ID, on: power > 0, power: power as never });
  headline = null;
  checkpoint = null;
  render();
}

// ---------- the Professor gets bored ----------
/**
 * When nobody touches anything for a while (and no experiment is running), the
 * Professor plays a little scene: paces, loses his glasses, yawns, dozes off,
 * tosses chalk, taps his foot, goes after a fly. Any action of the user ends it at once.
 */
// ?idle=3 in the address: start after 3 s (to see the scenes without waiting).
const IDLE_START = (Number(new URLSearchParams(location.search).get('idle')) || 25) * 1000;
interface IdleAct {
  readonly name: 'pace' | 'glasses' | 'yawn' | 'sleep' | 'chalk' | 'tap' | 'coffee' | 'fly' | 'bytheway' | 'empty-board';
  readonly mood: SceneView['professor']['mood'];
  readonly length: number; // ms, matches the CSS animation
  readonly lines: readonly string[];
  readonly started: number;
}
const ACTS: readonly { name: Exclude<IdleAct['name'], 'bytheway' | 'empty-board'>; mood: IdleAct['mood']; length: number }[] = [
  { name: 'pace', mood: 'thinking', length: 9000 },
  { name: 'glasses', mood: 'thinking', length: 9000 },
  { name: 'yawn', mood: 'neutral', length: 6000 },
  { name: 'sleep', mood: 'neutral', length: 10_000 },
  { name: 'chalk', mood: 'thinking', length: 7000 },
  { name: 'tap', mood: 'neutral', length: 6000 },
  { name: 'coffee', mood: 'neutral', length: 9000 },
  { name: 'fly', mood: 'thinking', length: 16_000 },
];
/** The fly scene by its animation's clock (parts of the scene): close by from, gone at; the swatter's two swings. */
const FLY_NEAR = 0.12;
const FLY_GONE = 0.78;
const FLY_SWINGS = [0.523, 0.603];
let flySwings = 0;
/** Its sounds at `k` of the scene: every frame, like the buzz itself. */
function flySounds(k: number) {
  if (k < FLY_GONE) buzzing(Math.min(1, k / FLY_NEAR, (FLY_GONE - k) / FLY_NEAR));
  const swung = FLY_SWINGS.filter((s) => s <= k).length;
  if (swung > flySwings) swish();
  flySwings = swung;
}
let lastActivity = performance.now();
let nextActAt = lastActivity + IDLE_START;
let idleAct: IdleAct | null = null;
/** Since when the Professor reads the board (ms), and whether he has already found it empty this time. */
let readingSince: number | null = null;
let emptyBoardSeen = false;
const EMPTY_BOARD_AFTER = 3000;
let lastActName = '';
let idleLine = -1;
/** Idle scenes since the last newspaper: after two, the Professor remembers something to read. */
let boredScenes = 0;

// ---------- "By the way!.." — the Professor's newspaper ----------
const paper = $<HTMLDialogElement>('#paper');
let paperToken = 0;
/** The newspaper comes on its own only to the lab page itself, and not over another window (the notebook page, «Про проєкт»…). */
const mayInterrupt = () => !libraryTab && !onAbout && !document.querySelector('dialog[open]');
/** He exclaims, the newspaper opens when its article has come (from Wikipedia, or a story offline). */
function byTheWay(now = performance.now(), asked = false) {
  const u = t();
  boredScenes = 0;
  // Asked for it (the button): "a fresh newspaper!"; remembered by himself: "by the way!.." (no speaker — no word: just the paper).
  if (isOn('speaker')) {
    idleAct = { name: 'bytheway', mood: asked ? 'happy' : 'surprised', length: 2600, lines: [asked ? u.byTheWay.fresh : u.byTheWay.say], started: now };
    idleLine = 0;
  }
  const token = ++paperToken;
  const shown = Date.now();
  void fetchArticle(locale, LAB_KNOWLEDGE.laws, level).then((a) => {
    if (token !== paperToken) return;
    // Let the "By the way!" be read first.
    window.setTimeout(() => {
      // (Remembered by himself, it waits for another time if the pupil has gone elsewhere meanwhile.)
      if (token !== paperToken || (!asked && !mayInterrupt())) return;
      showPaper(paperHtml(a, locale));
    }, Math.max(0, 1500 - (Date.now() - shown)));
  });
  render();
}
function showPaper(html: string) {
  const u = t().byTheWay;
  paper.setAttribute('aria-label', u.title);
  $('#paper-body').innerHTML = html;
  $('#paper-more').textContent = u.more;
  $('#paper-close').textContent = u.close;
  if (!paper.open) paper.showModal();
}
$('#paper-close').onclick = () => paper.close();
// Sound: on unless turned off (remembered).
setSound(store.get('sound') !== 'off');
const renderSound = () => {
  const b = $<HTMLButtonElement>('#sound');
  b.textContent = soundOn() ? '🔊' : '🔇';
  b.title = soundOn() ? t().sound.on : t().sound.off;
  b.setAttribute('aria-label', b.title);
  b.setAttribute('aria-pressed', String(soundOn()));
};
// The Professor's voice: chosen in the header (remembered); a choice is heard at once.
const savedVoice = store.get('voice');
if (savedVoice && (VOICE_IDS as string[]).includes(savedVoice)) setVoice(savedVoice as VoiceId);
const voiceSel = $<HTMLSelectElement>('#voice');
const renderVoice = () => {
  const u = t().voice;
  voiceSel.setAttribute('aria-label', tl(locale, 'ui-voice-aria'));
  voiceSel.title = tl(locale, 'ui-voice-aria');
  // (Real speech: the voice it reads with — or that the browser lists none for this language.)
  const named = speechVoiceName(locale);
  const opts = VOICE_IDS.map((v) => `<option value="${v}"${v === currentVoice() ? ' selected' : ''}>${u.names[v] ?? v}${v === 'speech' ? (named ? ` — ${escAttr(named)}` : u.noSpeech) : ''}</option>`).join('');
  if (voiceSel.dataset['html'] !== opts) {
    voiceSel.innerHTML = opts;
    voiceSel.dataset['html'] = opts;
  }
};
// The browser's voices load a little later: the list says then whether real speech is there.
if (typeof speechSynthesis !== 'undefined') speechSynthesis.addEventListener('voiceschanged', () => renderVoice());
voiceSel.onchange = () => {
  setVoice(voiceSel.value as VoiceId);
  store.set('voice', voiceSel.value);
  if (!soundOn()) {
    setSound(true);
    store.set('sound', 'on');
    renderSound();
  }
  scene.talk(babble(t().voice.sample, currentVoice(), locale));
};
$('#sound').onclick = () => {
  setSound(!soundOn());
  store.set('sound', soundOn() ? 'on' : 'off');
  renderSound();
};
// The music in the background: on unless turned off (remembered); it is heard with the sound on, after a first click.
setMusic(isOn('music'));
const renderMusic = () => {
  const b = $<HTMLButtonElement>('#music');
  const on = isOn('music');
  b.textContent = '🎵';
  b.classList.toggle('off', !on);
  b.title = t().sound[on ? 'musicOn' : 'musicOff'];
  b.setAttribute('aria-label', b.title);
  b.setAttribute('aria-pressed', String(on));
};
$('#music').onclick = () => labSetting('music', !isOn('music'));
// The theme: as chosen with its button (remembered), else the system's — followed when it changes — else light
// (set before the page is drawn, in index.html).
const theme = (): 'light' | 'dark' => (document.documentElement.dataset['theme'] === 'dark' ? 'dark' : 'light');
const renderTheme = () => {
  const b = $<HTMLButtonElement>('#theme');
  const dark = theme() === 'dark';
  b.textContent = dark ? '🌙' : '☀️';
  b.title = dark ? t().sound.dark : t().sound.light;
  b.setAttribute('aria-label', b.title);
  b.setAttribute('aria-pressed', String(dark));
};
$('#theme').onclick = () => {
  const next = theme() === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset['theme'] = next;
  store.set('theme', next);
  renderTheme();
};
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  if (store.get('theme')) return;
  document.documentElement.dataset['theme'] = e.matches ? 'dark' : 'light';
  renderTheme();
});
// The newspaper on the table: read it any time (he also brings it himself when bored).
const newsButton = el('button', { type: 'button', className: 'news-button' });
const addOverButton = el('button', { type: 'button', className: 'news-button add-over' });
addOverButton.onclick = () => openAdding();
/** Beside it: what is done with the vessel — the action, picked over the table. */
const actionOverButton = el('button', { type: 'button', className: 'news-button action-over' });
actionOverButton.onclick = () => startAssembly('action', true);
newsButton.onclick = () => byTheWay(performance.now(), true);
$('#paper-more').onclick = () => {
  $('#paper-body').innerHTML = `<p class="paper-loading">${t().byTheWay.loading}</p>`;
  const token = ++paperToken;
  void fetchArticle(locale, LAB_KNOWLEDGE.laws, level).then((a) => token === paperToken && paper.open && showPaper(paperHtml(a, locale)));
};
// A click on the dimmed page around the paper closes it.
paper.addEventListener('click', (e) => {
  if (e.target === paper) paper.close();
});
paper.addEventListener('close', () => {
  paperToken++;
  lastActivity = performance.now();
  nextActAt = lastActivity + IDLE_START;
});
const touched = () => {
  lastActivity = performance.now();
  nextActAt = lastActivity + IDLE_START;
  if (idleAct) {
    idleAct = null;
    idleLine = -1;
    render();
  }
};
for (const ev of ['pointerdown', 'keydown', 'wheel', 'touchstart']) window.addEventListener(ev, touched, { passive: true, capture: true });

/** Start, advance or end an idle scene; true when the picture or the line changed. */
function idleTick(now: number): boolean {
  // A scene that is playing (also one called from the console during a run) plays to its end.
  if (idleAct) {
    const t = now - idleAct.started;
    if (t >= idleAct.length) {
      idleAct = null;
      idleLine = -1;
      // A pause between scenes, a little different every time.
      nextActAt = now + IDLE_START + Math.random() * IDLE_START * 0.8;
      return true;
    }
    if (idleAct.name === 'fly') flySounds(t / idleAct.length);
    const line = Math.min(idleAct.lines.length - 1, Math.floor((t / idleAct.length) * idleAct.lines.length));
    if (line === idleLine) return false;
    idleLine = line;
    return true;
  }
  // Looking at a clean board for a while: the Professor mutters over his shoulder, then turns round, puzzled.
  if (!scene.reading || !isOn('speaker')) {
    readingSince = null;
    emptyBoardSeen = false;
  } else if (!running && !paper.open) {
    readingSince ??= now;
    if (!emptyBoardSeen && now - readingSince >= EMPTY_BOARD_AFTER && !boardNow().length) {
      emptyBoardSeen = true;
      idleAct = { name: 'empty-board', mood: 'surprised', length: 9000, lines: t().emptyBoard, started: now };
      idleLine = 0;
      return true;
    }
  }
  // New scenes only when nothing is going on.
  if (running || document.hidden || now < nextActAt || scene.reading || paper.open) return false;
  // The newspaper comes by itself unless it was turned off («news off»).
  if (boredScenes >= 2 && mayInterrupt() && isOn('news')) {
    byTheWay(now);
    return true;
  }
  boredScenes++;
  // No speaker on the scene: no scenes to play; the time still passes (for the newspaper).
  if (!isOn('speaker')) {
    nextActAt = now + IDLE_START + Math.random() * IDLE_START * 0.8;
    return false;
  }
  // (The fly is all motion: with none it would be only a buzz and words.)
  const pool = ACTS.filter((a) => a.name !== lastActName && (a.name !== 'fly' || moving()));
  const a = pool[Math.floor(Math.random() * pool.length)]!;
  lastActName = a.name;
  const u = t();
  const idea = PRESETS[Math.floor(Math.random() * PRESETS.length)]!;
  const lines = a.name === 'chalk' ? u.idle.chalk(tr(idea.title, locale)) : u.idle[a.name];
  idleAct = { ...a, lines, started: now };
  idleLine = 0;
  return true;
}

// ---------- main loop ----------
function frame(now: number) {
  const realDt = Math.min(0.1, (now - (lastFrame || now)) / 1000);
  lastFrame = now;
  if (running && !finished && instant() && !replaying) {
    // No motion («anim off»): the step runs through at once — in slices of model time, each on the chart and
    // checked for a stall as usual, as many as fit in a frame.
    const until = performance.now() + RUN_THROUGH_BUDGET;
    while (running && performance.now() < until) {
      const reached = session.advance(RUN_THROUGH_SLICE, (s) => labGoalReached(stepP, s));
      record();
      if (reached || stalled()) stop();
    }
    idleTick(now);
    render();
  } else if (running && !finished) {
    acc += realDt * speed;
    const steps = Math.floor(acc / DT);
    acc -= steps * DT;
    // A replay applies the recorded actions exactly on time and ends each step as it ended then.
    const reached = replaying ? replaying.step.advance(steps * DT) : session.advance(steps * DT, (s) => labGoalReached(stepP, s));
    record();
    if (reached) stop();
    else if (!replaying && stalled()) stop();
    idleTick(now);
    render();
  } else if (idleTick(now)) render();
  requestAnimationFrame(frame);
}

// ---------- the chart: folded while the experiment runs, unfolded with a pointing hand at the end ----------
let chartOpen = false;
function setChart(open: boolean, point = false) {
  chartOpen = open;
  const box = $('#chart-box');
  box.classList.toggle('collapsed', !open);
  $('#chart-toggle').setAttribute('aria-expanded', String(open));
  $('#chart-toggle').textContent = open ? t().chartHide : t().chartShow;
  // "Look down: the results are here" — a blinking hand for a few seconds.
  const hand = $('#look-down');
  hand.classList.remove('on');
  if (point) {
    void hand.offsetWidth;
    hand.classList.add('on');
  }
}
$('#chart-toggle').onclick = () => setChart(!chartOpen);

function stop() {
  running = false;
  finished = true;
  setChart(true, true);
  if (replaying) window.setTimeout(nextReplayStep, 1500);
  // The end of a run is news: give the reader time before the Professor gets bored.
  lastActivity = performance.now();
  nextActAt = lastActivity + IDLE_START;
  const result = session.result(labGoalReached(stepP, session.state));
  doneRecord = { params: stepP, result, status: labStatus(stepP, result, simulation, warnings) };
  // Heating that stalls: find what helps by re-running in the mind (after the headline is on screen).
  if ((doneRecord.status.kind === 'stalls' && OPERATIONS[stepP.action].direction === 'heating') || doneRecord.status.kind === 'vessel-fails') {
    fixes = 'computing';
    const p = stepP;
    window.setTimeout(() => {
      fixes = stallFixes(p, simulation);
      render();
    }, 30);
  } else if (doneRecord.status.kind === 'reached') fixes = [];
  // Weighings left at the end of a plan: the Professor puts the vessel on the scales right away.
  if (preset && plan.length && plan.every((s) => s.kind === 'weigh')) {
    for (const s of plan.splice(0)) if (s.kind === 'weigh') session.apply({ type: 'lab.weigh', scale: s.scale });
    lastWeigh = { at: session.state.time, step: session };
  }
  // A ready-made experiment whose plan is done: answer its question from what happened (may re-run in the mind).
  if (!plan.length) answerPreset();
  setHeadline();
  goOnByItself();
}

/**
 * No motion («anim off»): a ready-made experiment goes on by itself, the next step as soon as this one is done, to
 * its answer — no prediction asked; the steps stay in the protocol to look at again.
 */
function goOnByItself() {
  if (!instant() || !preset || !plan.length || running) return;
  window.setTimeout(() => {
    if (instant() && preset && plan.length && !running && !instrumentBusy) nextPlanStep();
  }, 0);
}

/** A ready-made experiment whose plan is done: answer its question from what happened (may re-run in the mind). */
/** The formulas the answer applied (a theory the run is compared with): «Пояснити» tells about them too. */
let presetAnswerFormulas: readonly string[] = [];

function answerPreset() {
  const answerOf = preset ? PRESET_ANSWERS[preset.id] : undefined;
  if (!answerOf) return;
  presetAnswer = 'computing';
  // A guided procedure runs no operation: the step so far stands for itself.
  const now = session.result(false);
  const done = doneRecord ? { ...doneRecord, result: { ...doneRecord.result, log: now.log } } : { params: stepP, result: now, status: labStatus(stepP, now, simulation, warnings) };
  const steps = [...history, done].map((h) => ({ params: h.params, result: h.result as never, status: h.status }));
  const readings = allReadings() as never;
  // One of the experiment's stories, at random, closes «Чому так?» (the same one in the answer and the newspaper).
  const asides = preset?.asides ?? [];
  const aside = asides.length ? asides[Math.floor(Math.random() * asides.length)] : undefined;
  window.setTimeout(() => {
    const { answer: a, formulas } = answerWithFormulas(answerOf, { steps, simulation, readings });
    presetAnswerFormulas = formulas;
    presetAside = aside;
    presetAnswer = a;
    render();
  }, 30);
}

/** No progress for 30 simulated minutes — the outcome will not change, explain it. */
function stalled(): boolean {
  const b = sample();
  if (!b) return false;
  const now = { t: session.state.time, ...labProgress(session.state) };
  if (!checkpoint) {
    checkpoint = now;
    return false;
  }
  if (now.t - checkpoint.t < 1800) return false;
  const still = noProgress(stepP, checkpoint, now);
  checkpoint = now;
  return still;
}

function setHeadline() {
  const p = stepP;
  const result = doneRecord?.result ?? session.result(labGoalReached(p, session.state));
  const status = doneRecord?.status ?? labStatus(p, result, simulation, warnings);
  const reachedAt = status.kind === 'reached' ? status.at : undefined;
  const expectation: LabExpectation | undefined = expectKind === 'none' ? undefined : { kind: expectKind, seconds: expectMinutes * 60 };
  goalChoices = null;
  // "What to change" needs several re-runs: compute it after the headline is on screen.
  if (expectation?.kind === 'goal' && (reachedAt === undefined || reachedAt > expectation.seconds * 1.1)) {
    goalChoices = 'computing';
    window.setTimeout(() => {
      goalChoices = goalOptions(p, simulation, expectation.seconds, locale);
      render();
      if ($('#report').innerHTML) explain();
    }, 30);
  }
  // In a ready-made experiment, ending the way it is meant to (sea water freezing only partly) is not a failure.
  const expected = preset && !history.length && (status.kind === preset.expect || !!preset.alsoExpect?.includes(status.kind)) && status.kind !== 'reached';
  headline = () => [
    ...labSummary(p, result, status, ctx()).map((b) => (expected && b.kind === 'summary' && b.tone === 'failure' ? { ...b, tone: 'neutral' as const } : b)),
    ...(actionUses(p.action) !== 'cooler' || expectation
      ? labDebrief({
          params: p,
          result,
          reachedAt,
          ...(expectation ? { expectation } : {}),
          ...(Array.isArray(goalChoices) ? { options: goalChoices } : {}),
          ctx: ctx(),
        })
      : []),
    ...(goalChoices === 'computing' ? [{ kind: 'paragraph' as const, text: t().computing }] : []),
  ];
}

// ---------- prediction / goal ----------
function buildExpect() {
  const u = t();
  const box = $('#expect');
  box.innerHTML = '';
  const chips = el('div', { className: 'chips' });
  for (const [k, label] of [['none', u.expectNone], ['prediction', u.expectPrediction], ['goal', u.expectGoal]] as const) {
    const b = el('button', { type: 'button', className: `chip${expectKind === k ? ' selected' : ''}` }, label);
    b.setAttribute('aria-pressed', String(expectKind === k));
    b.onclick = () => {
      expectKind = k;
      buildExpect();
    };
    chips.append(b);
  }
  box.append(chips);
  if (expectKind !== 'none') {
    const i = el('input', { type: 'number', value: String(expectMinutes), min: '0.1', max: '1440', step: '0.5', inputMode: 'decimal' });
    i.onchange = () => {
      const v = Number(i.value);
      if (Number.isFinite(v) && v > 0) expectMinutes = v;
      else i.value = String(expectMinutes);
    };
    box.append(el('label', { className: 'mini-field inline' }, i, el('span', {}, u.expectMinutes)));
  }
  box.append(el('p', { className: 'muted small' }, u.expectHint));
}

// ---------- add a substance during the experiment ----------
let addSub: SubstanceId = 'water';
let addFrozen = true;
let addGrams = 30;
let addTemp = -18;
let addError = '';

/** Pick what to add, with sensible amounts: a metal block from boiling water, a small wooden block, a pinch of salt… */
function chooseAdd(id: SubstanceId) {
  addSub = id;
  ({ frozen: addFrozen, temp: addTemp, grams: addGrams } = addDefaults(id));
}
function addDefaults(id: SubstanceId): { frozen: boolean; temp: number; grams: number } {
  const sub = SUBSTANCES[id];
  const frozen = addFrozen && canFreezeHere(sub);
  return { frozen, temp: sub.category === 'solid.metal' ? 100 : frozen ? -18 : 20, grams: sub.category === 'solid.metal' ? 100 : sub.category.startsWith('solid.') ? 10 : 30 };
}
/** A guided procedure stands between its steps: nothing has run yet, the next step will set the device. */
const waitingForPlan = () => !!preset?.guided && plan.some((s) => s.kind === 'operation') && !running && stepElapsed() === 0;

/** The colour dissolved substances give the water (copper sulfate: blue, the deeper the stronger). */
function tintOf(mix: ThermalBody['state']['mixture']): string | undefined {
  if (!mix) return undefined;
  const liquid = mix.water - mix.ice + mix.salt - mix.crystals;
  for (const x of mix.solutes) {
    const tint = COMPONENTS[x.component as ComponentId]?.inWater?.tint;
    if (!tint || !(liquid > 0)) continue;
    const share = (x.mass - x.crystals) / liquid;
    return `rgba(${tint[0]}, ${tint[1]}, ${tint[2]}, ${Math.min(0.85, 0.25 + share * 3).toFixed(2)})`;
  }
  return undefined;
}

/** A solid that dissolves in water (salt, sugar, copper sulfate) — asked from its component's data. */
const dissolves = (s: SubstanceItem) => s.category.startsWith('solid.') && !!s.component && soluteBehaviour(s.component) !== undefined;

/** "Цукор розчиняється…" — for whatever was just poured in. */
function droppedDissolves(): string {
  const l = session.result().log;
  const c = l[l.length - 1]?.command as { substance?: string } | undefined;
  const sub = c?.substance ? SUBSTANCES[c.substance as SubstanceId] : undefined;
  return t().guide.dissolved(sub ? tr(sub.name, locale) : '', sub?.component === 'sodium-chloride');
}

/** Not all of it dissolved: how much did, how much lies on the bottom, and what would help — warming or more water. */
/** What is dissolved and what lies on the bottom: "солоність 3,5 %" for brine, "цукру 16 %" and so on otherwise. */
function solutionLines(mix: NonNullable<ThermalBody['state']['mixture']>, temperature?: number): string[] {
  const u = t();
  const kg = (m: number) => formatQuantity(m, 'kg', { locale, level: 'school' });
  const name = (c: string) => lowerFirst(tr(COMPONENTS[c as ComponentId] ? form(COMPONENTS[c as ComponentId].name, 'genitive') : localized(() => c), locale));
  const liquid = mix.water - mix.ice + mix.salt - mix.crystals;
  const out: string[] = [];
  if (mix.solutes.length === 1 && mix.solutes[0]!.component === 'sodium-chloride') out.push(u.salinity(sig(liquidConcentration(mix) * 100, 3, locale)));
  else for (const x of mix.solutes) if (x.mass - x.crystals > 1e-9 && liquid > 0) out.push(u.dissolvedShare(name(x.component), sig(((x.mass - x.crystals) / liquid) * 100, 3, locale)));
  for (const x of mix.solutes) if (x.crystals > 1e-6) out.push(u.crystals(kg(x.crystals), name(x.component)));
  // More dissolved than the solubility allows: a supersaturated solution (it is waiting for a seed).
  if (temperature !== undefined && mix.solutes.some((x) => x.crystals <= 0 && x.mass > ((solubilityAt(x.component, temperature - 273.15) / 100) * (mix.water - mix.ice)) * 1.01)) out.push(u.supersaturated);
  return out;
}

function seededSay(): string {
  const l = session.result().log;
  const last = l[l.length - 1]!;
  const b = sampleOf(session.state);
  const id = SUBSTANCES[(last.command as unknown as { substance: SubstanceId }).substance].component!;
  const own = b.state.mixture!.solutes.find((x) => x.component === id)!;
  const c = COMPONENTS[id as ComponentId];
  const name = lowerFirst(tr(c ? form(c.name, 'genitive') : localized(() => id), locale));
  const T = b.state.temperature;
  // Crystallising gives back the heat its dissolving took: a substance that cools water as it dissolves warms it as it crystallises.
  return t().guide.seeded(name, `${sig(own.crystals * 1000, 2, locale)} ${tl(locale, 'unit-sym-g')}`, temperatureText(T - 273.15, locale), (c?.inWater?.enthalpyOfSolution?.value ?? 0) >= 0);
}
function saltLeftSay(): string {
  const mix = sampleOf(session.state).state.mixture!;
  const T = sampleOf(session.state).state.temperature - 273.15;
  const g = (kg: number) => sig(kg * 1000, 3, locale);
  // The solute that lies on the bottom (the one just poured in, usually).
  const left = [...mix.solutes].sort((a, b) => b.crystals - a.crystals)[0]!;
  const now = solubilityAt(left.component, T);
  const hot = solubilityAt(left.component, 100);
  const heatHelps = left.mass <= (mix.water * hot) / 100;
  const name = lowerFirst(tr(COMPONENTS[left.component as ComponentId] ? form(COMPONENTS[left.component as ComponentId].name, 'genitive') : localized(() => left.component), locale));
  return t().guide.saltLeft(g(left.mass - left.crystals), g(left.crystals), sig(T, 3, locale), sig(now, 3, locale), heatHelps, sig(hot, 3, locale), name);
}
const lowerFirst = (x: string) => x.charAt(0).toLowerCase() + x.slice(1);

/** A solid picked on the shelf: get it ready in the "add" panel and show the panel. */
/** How much of a dry sample (salt, a metal) to take at first, g. */
const DRY_GRAMS = 50;

function prepareAdd(id: SubstanceId) {
  chooseAdd(id);
  addFrozen = false;
  buildAdd();
  const box = $<HTMLDetailsElement>('#add');
  box.open = true;
  box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  box.classList.remove('flash');
  void box.offsetWidth;
  box.classList.add('flash');
}

/** Can it be frozen within the temperatures the page offers (down to −30 °C)? Ethanol (−114 °C) cannot. */
// Only a liquid can be added frozen (ice); a metal or salt is solid anyway — its melting data are not "freezing".
const canFreezeHere = (s: SubstanceItem) => !s.category.startsWith('solid.') && s.freezing !== undefined && s.freezing.point.value > -30;

/** Volume taken by everything in the vessel now, litres. */
function usedVolume(): number {
  let v = 0;
  for (const e of Object.values(session.state.entities)) {
    if (!isThermalBody(e) || !(e.id === SAMPLE_ID || e.id.startsWith(`${SAMPLE_ID}+`))) continue;
    const mix = e.state.mixture;
    if (mix) {
      // Solution + ice + crystals, each with its own density.
      const solution = mix.water - mix.ice + mix.salt - mix.crystals;
      const crystals = mix.solutes.reduce((a, x) => a + x.crystals / (soluteBehaviour(x.component)?.density ?? 1000), 0);
      v += (solution / solutionDensity(mix) + mix.ice / COMPONENTS.water.phases.solid!.density!.value + crystals) * 1000;
      continue;
    }
    const sub = 'substance' in e.params && e.params.substance ? SUBSTANCES[e.params.substance as SubstanceId] : undefined;
    const density = sub ? ((e.state.solidFraction ?? 0) >= 1 ? (sub.freezing?.solidDensity?.value ?? sub.liquid.density.value) : sub.liquid.density.value) : 1000;
    v += (bodyMass(e) / density) * 1000;
  }
  return v;
}

/** Put a portion into the vessel now (the "add" panel and the console both use it); returns an error or null. */
function addPortion(id: SubstanceId, grams: number, tempC: number, frozen: boolean): string | null {
  const u = t();
  const sub = SUBSTANCES[id];
  const density = frozen ? (sub.freezing?.solidDensity?.value ?? sub.liquid.density.value) : sub.liquid.density.value;
  const free = params.size - usedVolume();
  if (((grams / 1000) / density) * 1000 > free + 1e-9) return u.addDoesNotFit(free < 1 ? `${Math.round(free * 1000)} ${u.ml}` : `${sig(free, 3, locale)} ${u.liters}`);
  const entry = session.apply({ type: 'thermal.add', into: SAMPLE_ID, substance: id, mass: (grams / 1000) as never, temperature: celsius(tempC), ...(frozen ? { frozen: true } : {}) });
  if (!entry.ok) return tr(entry.error, locale);
  (finished ? pendingAdds : stepAdds).push({ what: sub.name, mass: grams / 1000 });
  if (presetDone()) goOnMark();
  // The Professor comments on what was put in (salt dissolving, or some left on the bottom) — in free play too.
  lastDrop = { at: session.state.time, step: session };
  splash(id, grams / 1000, frozen);
  boardEpoch++;
  headline = null;
  checkpoint = null;
  buildAdd();
  render();
  return null;
}

function buildAdd() {
  const u = t();
  const box = $<HTMLDetailsElement>('#add');
  const open = box.open;
  box.innerHTML = '';
  box.append(el('summary', {}, u.addTitle));
  const sel = el('select', {});
  // Only what the engine can really put into these contents (a dry run of the add command).
  const addable = new Set(addableTo(session.state, commands).map((x) => x.id));
  if (!addable.has(addSub)) addSub = ([...addable][0] as SubstanceId | undefined) ?? addSub;
  const sub = SUBSTANCES[addSub];
  for (const f of SUBSTANCE_FAMILIES) {
    const g = el('optgroup', { label: tr(f.name, locale) });
    for (const x of Object.values(SUBSTANCES).filter((y) => f.categories.includes(y.category) && addable.has(y.id))) g.append(el('option', { value: x.id, selected: x.id === addSub }, tr(x.name, locale)));
    if (g.children.length) sel.append(g);
  }
  sel.onchange = () => {
    chooseAdd(sel.value as SubstanceId);
    buildAdd();
  };
  const state = el('div', { className: 'chips' });
  for (const [frozen, label] of [[false, u.addLiquid], [true, u.addFrozen]] as const) {
    if (sub.category.startsWith('solid.')) break;
    if (frozen && !canFreezeHere(sub)) continue;
    const b = el('button', { type: 'button', className: `chip${addFrozen === frozen ? ' selected' : ''}` }, frozen && sub.solidName ? `${label} (${tr(sub.solidName, locale).toLowerCase()})` : label);
    b.onclick = () => {
      addFrozen = frozen;
      addTemp = frozen ? Math.min(addTemp, Math.round((sub.freezing?.point.value ?? 0) - 18)) : Math.max(addTemp, 20);
      buildAdd();
    };
    state.append(b);
  }
  const num = (label: string, value: number, min: number, max: number, step: number, set: (v: number) => void) => {
    const f = unitInput(label, value, min, max, step, set);
    return el('label', { className: 'mini-field' }, el('span', {}, f.label), f.input);
  };
  const button = el('button', { type: 'button', className: 'primary' }, u.addButton);
  button.onclick = () => {
    addError = addPortion(addSub, addGrams, addTemp, addFrozen) ?? '';
    buildAdd();
    render();
  };
  // A solid body can also be hung on the dynamometer — in the air, or lowered into the liquid.
  const hangs = sub.category.startsWith('solid.') && !dissolves(sub)
    ? (['air', 'liquid'] as const).map((into) => {
        const b = el('button', { type: 'button' }, into === 'air' ? u.measure.hangAir : u.measure.hangLiquid);
        b.onclick = () => void measureNow({ type: 'lab.hang', substance: addSub, mass: addGrams / 1000, into });
        return b;
      })
    : [];
  box.append(
    el('div', { className: 'add-grid' },
      el('label', { className: 'mini-field' }, el('span', {}, u.substance), sel),
      state,
      num(u.addAmount, addGrams, 1, 5000, 1, (v) => (addGrams = v)),
      num(u.addTemp, addTemp, -30, 300, 1, (v) => (addTemp = v)),
      button,
      ...(hangs.length ? [el('div', { className: 'hang-buttons' }, ...hangs)] : []),
    ),
  );
  if (addError) box.append(el('p', { className: 'add-error' }, `⚠ ${addError}`));
  box.open = open;
}

/** What is happening on a phase-change plateau right now (for the live banner). */
let lastSolid: number | null = null;
function phaseNote(): { text: string; pct: number } | null {
  const b = sample();
  if (!b || stepElapsed() === 0) return null;
  const u = t();
  const s = b.state.solidFraction ?? 0;
  const T = formatQuantity(b.state.temperature, 'K', { locale, level: 'school' });
  const trend = lastSolid === null ? 0 : s - lastSolid;
  lastSolid = s;
  if (s > 0 && s < 1) {
    const freezing = trend > 0 || (trend === 0 && OPERATIONS[params.action].direction === 'cooling');
    return freezing ? { text: u.phaseFreezing(T, Math.round(s * 100)), pct: s * 100 } : { text: (substance().melt ? u.phaseMeltingDry : u.phaseMelting)(T, Math.round((1 - s) * 100)), pct: (1 - s) * 100 };
  }
  // Counted within this step: earlier steps may have boiled some off already.
  const before = sampleOf(initialState).state.boiledOff ?? 0;
  const boiled = (b.state.boiledOff ?? 0) - before;
  if (boiled > 0) {
    const share = boiled / (bodyMass(sampleOf(initialState)) || b.params.mass);
    return { text: u.phaseBoiling(T, formatQuantity(boiled, 'kg', { locale, level: 'school' })), pct: share * 100 };
  }
  return null;
}

// ---------- rendering ----------
const chart = createChart();
const scene = createScene();
scene.element.querySelector('.table-buttons')!.prepend(addOverButton, actionOverButton, newsButton);
/**
 * The experiment's next move: the guide's step, the step offered, or Start (not while it runs) — what a tap on the
 * apparatus does, and the scene's own button on a phone (there the panel with the buttons may be folded away).
 */
function nextMove(): HTMLButtonElement | null {
  if (running) return null;
  const b = document.querySelector<HTMLButtonElement>('#quiz .guide button[data-plan], #offer button[data-plan]') ?? $<HTMLButtonElement>('#start');
  return !b.disabled && !b.closest('[hidden]') ? b : null;
}
const goButton = el('button', { type: 'button', className: 'scene-go primary' });
scene.element.querySelector('.scene-stage')!.append(goButton);
goButton.onclick = () => nextMove()?.click();
/** A knob turned (on its slider or by dragging the drawing). */
function setLive(id: string, x: number) {
  // Only the knobs turned since the step: the others stay as the step left them (or as the next step will set them).
  const at = liveAt();
  live = { at, values: { ...(live?.at === at ? live.values : {}), [id]: x } };
  render();
}
const liveAt = () => `${preset?.id}|${session.result().log.filter((e) => e.ok).length}`;
/** A step measures what the scene's knobs show (the lamp where it was dragged): the knobs' values into its command. */
function takeLive(c: LabCommand): LabCommand {
  const own = preset?.bench ? sceneOf(preset.bench) : undefined;
  return live && live.at === liveAt() && own?.live?.take ? (own.live.take(c as never, live.values) as unknown as LabCommand) : c;
}
// A knob's field in the drawing (the lamp's height): typed in, taken on Enter or on leaving it.
scene.element.addEventListener('change', (e) => {
  const f = (e.target as Element).closest<HTMLInputElement>('input[data-live-field]');
  const x = f ? Number(f.value) * Number(f.dataset['factor'] ?? 1) : NaN;
  if (f && Number.isFinite(x)) setLive(f.dataset['liveField']!, x);
});
// A part of the drawing that is a knob (the lamp on its arm): dragged, it turns the knob; the tap after it does no step.
let dragged = false;
scene.element.addEventListener('pointerdown', (e) => {
  const part = (e.target as Element).closest<SVGElement>('#sc-bench [data-live]');
  const own = preset?.bench ? sceneOf(preset.bench) : undefined;
  const g = part?.closest<SVGGraphicsElement>('.bench-at');
  if (!part || !g || !own?.live?.drag || running || instrumentBusy) return;
  e.preventDefault();
  const knob = part.dataset['live']!;
  const svgEl = g.ownerSVGElement!;
  svgEl.setPointerCapture(e.pointerId);
  dragged = false;
  // Where it took hold, and the view then: the knob goes as far as the pointer goes (no jump to the pointer).
  const at = (ev: PointerEvent) => {
    const m = scene.element.querySelector<SVGGraphicsElement>('#sc-bench .bench-at')?.getScreenCTM();
    return m ? new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse()) : null;
  };
  const from = at(e);
  const held = benchView()?.scene;
  if (!from || held === undefined) return;
  const move = (ev: PointerEvent) => {
    // (The bench is drawn anew as the knob turns: its group taken afresh each time.)
    const to = at(ev);
    if (!to) return;
    dragged = true;
    setLive(knob, own.live!.drag!(held as never, knob, { x: from.x, y: from.y }, { x: to.x, y: to.y }));
  };
  document.documentElement.classList.add('live-dragging');
  const up = () => {
    document.documentElement.classList.remove('live-dragging');
    svgEl.removeEventListener('pointermove', move);
    svgEl.removeEventListener('pointerup', up);
    svgEl.removeEventListener('pointercancel', up);
  };
  svgEl.addEventListener('pointermove', move);
  svgEl.addEventListener('pointerup', up);
  svgEl.addEventListener('pointercancel', up);
});
/** The scene's knobs (an experiment's own, between its steps): built when they change, else only their values set. */
const liveBox = el('div', { className: 'scene-live' });
scene.element.querySelector('.scene-stage')!.after(liveBox);
liveBox.addEventListener('click', (e) => e.stopPropagation());
function renderLive() {
  const kind = preset?.bench;
  const own = kind ? sceneOf(kind) : undefined;
  const bench = !running && !instrumentBusy && own?.live ? benchView() : null;
  const controls = bench?.scene !== undefined && own?.live ? own.live.controls(bench.scene as never) : [];
  liveBox.hidden = controls.length === 0;
  const key = controls.map((c) => `${c.id}:${c.label}:${c.min}:${c.max}`).join('|');
  if (liveBox.dataset['k'] !== key) {
    liveBox.dataset['k'] = key;
    liveBox.replaceChildren(
      ...controls.map((c) => {
        const input = el('input', { type: 'range', min: String(c.min), max: String(c.max), step: String(c.step) });
        input.dataset['id'] = c.id;
        input.oninput = () => setLive(c.id, Number(input.value));
        return el('label', { className: 'scene-live-knob' }, el('span', { className: 'scene-live-name' }, c.label), input, el('span', { className: 'scene-live-value' }));
      }),
    );
  }
  for (const c of controls) {
    const input = liveBox.querySelector<HTMLInputElement>(`input[data-id="${c.id}"]`);
    if (!input) continue;
    if (document.activeElement !== input) input.value = String(c.value);
    input.closest('label')!.querySelector('.scene-live-value')!.textContent = c.text;
  }
}
// The things on the table are buttons too: a tap on the ball rolls it, on the pot starts the heating.
scene.element.addEventListener('click', (e) => {
  if (dragged || (e.target as Element).closest('[data-live], [data-live-field]')) {
    dragged = false;
    return;
  }
  if ((e.target as Element).closest('.scene-svg #sc-bench, .scene-svg .items')) nextMove()?.click();
});
/**
 * On a phone, once the steps are done, the panel goes: what was in it (the title, «Спочатку», the conclusion…) comes
 * under the scene, before the protocol and «Пояснити», as on a computer, and the scene stands in the middle; started
 * afresh, it is the panel again.
 */
function placeDone() {
  if (!phone()) return;
  const kitchen = $('.kitchen');
  const done = !!preset && planTotal > 0 && !plan.length;
  if (done === kitchen.classList.contains('panel-gone')) return;
  kitchen.classList.toggle('panel-gone', done);
  const parts = KITCHEN_ORDER.filter((e) => e.id !== 'scene');
  if (done) for (const e of parts) $('main.main').insertBefore(e, $('#side'));
  else expPanel.querySelector('.exp-panel-body')!.append(...parts);
}
function renderGo() {
  placeDone();
  // The header's copies (shown on a phone, by the experiment's name): its lab sheet and its share, as the panel's own.
  for (const [copy, own] of [['#top-sheet', '#exp-sheet'], ['#top-share', '#exp-share']] as const) {
    const c = $<HTMLButtonElement>(copy);
    const o = $<HTMLButtonElement>(own);
    c.hidden = o.hidden;
    if (c.textContent !== '✓') c.title = o.title;
    c.setAttribute('aria-label', o.getAttribute('aria-label') ?? o.title);
  }
  const next = nextMove();
  scene.element.classList.toggle('can-go', !!next);
  goButton.hidden = !next;
  if (next) goButton.textContent = next.textContent;
}
// Turning the bubble's page: the Professor reads the page now shown (cutting the one before).
scene.onTurn((page) => {
  hush();
  window.clearTimeout(sayTimer);
  if (isOn('speaker')) scene.talk(babble(page, currentVoice(), locale));
});
/** Bulk boiling in the last frames (boiled-off mass grew) — for the bubbles and the Professor. */
let lastBoiled = 0;
let boilingNow = false;

/** How a shelf liquid looks: by the family of its component (a recipe of water + salt looks like brine). */
function liquidKindOf(sub: SubstanceItem): LiquidKind {
  if (sub.recipe) return 'salt';
  const group = sub.component ? COMPONENTS[sub.component as keyof typeof COMPONENTS]?.group : undefined;
  return group === 'water' || group === 'salt' || group === 'alcohol' || group === 'acid' || group === 'oil' ? group : 'other';
}

/** What the scene should show right now: read from the state, nothing computed here. */
/**
 * Liquids that did not mix with the vessel's own (oil on water, water under oil), each a layer of its own: stacked by
 * density, the densest at the bottom — the vessel's liquid among them where its density puts it (its colour '': the
 * scene's own for it). Shares of the liquid column, bottom 0 … top 1.
 */
function liquidLayers(): SceneView['layers'] {
  const own = substance();
  const layers = Object.values(session.state.entities).flatMap((e) => {
    if (!isThermalBody(e) || !e.id.startsWith(`${SAMPLE_ID}+`) || (e.state.solidFraction ?? 0) > 0) return [];
    const id = 'substance' in e.params ? (e.params.substance as SubstanceId | undefined) : undefined;
    const s = id ? SUBSTANCES[id] : undefined;
    if (!s || !s.category.startsWith('liquid.')) return [];
    const density = s.liquid.density.value;
    return [{ color: LIQUID_TINT[s.id] ?? BODY_COLOR[s.id] ?? 'rgba(232, 190, 60, 0.6)', density, litres: (bodyMass(e) / density) * 1000 }];
  });
  if (!layers.length) return undefined;
  const total = usedVolume();
  const ownLitres = Math.max(0, total - layers.reduce((a, x) => a + x.litres, 0));
  // (The vessel's liquid as it is now: a solution is denser than its water — salty water lifts oil higher.)
  const stack = [...layers, { color: '', density: liquidDensity(session.state) ?? own.liquid.density.value, litres: ownLitres }].sort((a, b) => b.density - a.density);
  let from = 0;
  return stack.flatMap((x) => {
    const to = from + x.litres / total;
    const layer = { color: x.color, from, to };
    from = to;
    return [layer];
  });
}

function sceneView(): SceneView {
  const u = t();
  const b = sample();
  const sub = substance();
  const sup = Object.values(session.state.entities).find(isSupply);
  const heaterEntity = session.state.entities[entityId(LAB_HEATER_ID)];
  // Any power source is drawn as a supply with electrodes; its own look is for the shelf icon.
  const device: DeviceKind = (params.supply
    ? 'supply'
    : params.heater
      ? HEATERS[params.heater.id].look
      : params.cooler
        ? COOLERS[params.cooler.id].look
        : 'none') as DeviceKind;
  const power = heaterEntity && (isHeater(heaterEntity) || isBurner(heaterEntity)) && heaterEntity.params.on ? heaterEntity.params.power : 0;
  const maxPower = params.heater ? Math.max(...HEATERS[params.heater.id].spec.ratings) : 1;
  const T = b ? b.state.temperature - 273.15 : params.startTemp;
  const mix = b && 'mixture' in b.state ? b.state.mixture : undefined;
  const boiled = b?.state.boiledOff ?? 0;
  if (boiled > lastBoiled + 1e-7) boilingNow = true;
  else if (!running) boilingNow = boilingNow && finished && power > 0;
  else boilingNow = false;
  lastBoiled = boiled;
  const electrolysis = b ? cellReading(b).electrolysis : undefined;
  const liquid: LiquidKind = mix ? 'salt' : liquidKindOf(sub);
  const s = b?.state.solidFraction ?? 0;
  // What the cell does now (a steel anode dissolves: no chlorine, no gas at it).
  const cellNow = sup && electrolysis ? cellReaction(electrolysis, sup.params.electrodes?.material) : undefined;
  const current = sup ? { amps: sup.state.current, volts: sup.state.current > 0 ? sup.state.decomposition + sup.state.current * ((sup.state.resistance ?? 0) + sup.params.internalResistance) : sup.params.voltage, toxicGas: cellNow?.anode.component === 'chlorine', electrodes: (sup.params.electrodes?.material === 'steel' || sup.params.electrodes?.material === 'copper' ? sup.params.electrodes.material : 'graphite') as 'steel' | 'graphite' | 'copper', anodeGas: !cellNow?.anode.dissolves, cathodeGas: cellNow ? COMPONENTS[cellNow.cathode.component]?.stateAtRoom === 'gas' : true, ...((sup.state.made?.['copper'] ?? 0) > 1e-5 ? { cathodeCoat: '#c46b3c' } : {}) } : undefined;
  // A sludge the current made (grams of every solid product, the anode's and a metal piece's).
  const sludgeGrams = sup ? Object.entries(sup.state.made ?? {}).reduce((a, [k, n]) => {
    const c = (k.includes('|') ? k.split('|')[1] : k) as ComponentId;
    return COMPONENTS[c]?.stateAtRoom === 'solid' && !c.startsWith('-') ? a + molesToMass(c, n) * 1000 : a;
  }, 0) : 0;
  // The Professor: what is going on, in one line.
  const st = doneRecord?.status;
  // What came of the step just finished, in the Professor's words (every step, every experiment).
  const outcome = doneRecord ? stepOutcome(doneRecord.params, doneRecord.result, doneRecord.status, locale) : null;
  const nextLabel = plan.length ? planLabel(plan) : '';
  const weighShown = showingWeighing();
  const measured = showingMeasure();
  const quiz = quizNow();
  const reply = quizReply(quiz);
  const verdict = predictionVerdict();
  const professor: SceneView['professor'] = idleAct
    ? idleAct.name === 'empty-board' && idleLine <= 0
      ? // The first line still over the shoulder, reading; then he turns round.
        { mood: 'thinking', says: idleAct.lines[0] ?? '', act: 'empty-board-look' }
      : { mood: idleAct.mood, says: idleAct.lines[Math.max(0, idleLine)] ?? '', act: idleAct.name }
    : reply
    ? { mood: quiz!.options.find((o) => o.id === picked.ids[picked.ids.length - 1])?.right === false ? 'thinking' : 'happy', says: reply }
    : verdict && presetAnswer && presetAnswer !== 'computing' && !goOnReady()
    ? tricked()
      ? { mood: 'happy', says: verdict, act: 'giggle' }
      : { mood: verdict === predictionVerdictRight() ? 'happy' : 'surprised', says: `${tr(presetAnswer.say, locale)} ${verdict}` }
    : measureError && !running
    ? { mood: 'thinking', says: measureError }
    : showingDrop()
    ? { mood: 'surprised', says: showingDrop() === 'salt' ? droppedDissolves() : showingDrop() === 'salt-left' ? saltLeftSay() : showingDrop() === 'seeded' ? seededSay() : showingDrop() === 'float' ? u.guide.floats : showingDrop() === 'inside' ? u.guide.inside : showingDrop() === 'layer-top' || showingDrop() === 'layer-bottom' ? u.guide.layer(tr(SUBSTANCES[lastAddedId()].name, locale), showingDrop() === 'layer-top') : showingDrop() === 'mixed' ? u.guide.mixed(tr(SUBSTANCES[lastAddedId()].name, locale)) : u.guide.dropped }
    : measured && !goOnReady()
    ? { mood: measured.record.value === null ? 'surprised' : 'happy', says: measureSay() }
    : weighShown
    ? { mood: weighShown.reading === null ? 'surprised' : 'happy', says: weighSay() }
    : presetAnswer && presetAnswer !== 'computing' && tr(presetAnswer.say, locale) && !goOnReady()
    ? { mood: 'happy', says: tr(presetAnswer.say, locale) }
    : // (Answered, then something put in or another action picked: the answer is behind; now — on.)
      goOnReady() && !running && stepElapsed() === 0
    ? { mood: 'happy', says: u.prof.goOn((finished || history.length ? u.continueStep : u.start).replace(/^[^\p{L}]+/u, '')) }
    : preset && !running && stepElapsed() === 0 && !history.length && !st
    ? { mood: 'thinking', says: tr(preset.question, locale) }
    : st && nextLabel
    ? { mood: st.kind === 'reached' ? 'happy' : 'thinking', says: [outcome, u.planNext(nextLabel)].filter(Boolean).join(' ') }
    : st && preset && !plan.length && st.kind === 'reached' && history.length
    ? { mood: 'happy', says: [outcome, u.planDone].filter(Boolean).join(' ') }
    : st
    ? st.kind === 'reached'
      ? { mood: 'happy', says: [outcome, u.prof.reached].filter(Boolean).join(' ') }
      : st.kind === 'decomposes'
        ? { mood: 'sooty', says: u.prof.smoke }
        : { mood: 'thinking', says: u.prof.failed }
    : !running && stepElapsed() === 0
      ? !preset && !tableSet
        ? { mood: 'neutral', says: u.prof.bare }
        : labImpossibility(params) && !waitingForPlan()
        ? { mood: 'thinking', says: u.prof.impossible }
        : OPERATIONS[params.action].needsAdded && !preset?.guided && !session.result().log.some((e) => e.ok && e.kind === 'matter')
        ? { mood: 'thinking', says: tr(OPERATIONS[params.action].needsAdded!, locale) }
        : { mood: 'neutral', says: u.prof.idle }
      : current && current.amps > 0.005
        ? current.toxicGas && current.amps > 0.05
          ? { mood: 'sooty', says: u.prof.chlorine }
          : // No gas at either electrode (copper plates in copper sulfate): the cathode is being plated.
            !current.anodeGas && !current.cathodeGas
            ? { mood: 'surprised', says: u.prof.currentPlating }
            : { mood: 'surprised', says: u.prof.current }
        : params.supply
          ? { mood: 'thinking', says: u.prof.noCurrent }
          : boilingNow
            ? { mood: 'surprised', says: u.prof.boiling }
            : OPERATIONS[params.action].says
            ? { mood: 'thinking', says: tr(OPERATIONS[params.action].says!, locale) }
            : s > 0 && s < 1
              ? OPERATIONS[params.action].direction === 'cooling'
                ? { mood: 'neutral', says: u.prof.freezing }
                : { mood: 'neutral', says: sub.melt ? u.prof.meltingDry : u.prof.melting }
              : OPERATIONS[params.action].direction === 'cooling'
                ? { mood: 'neutral', says: u.prof.cooling }
                : { mood: 'neutral', says: u.prof.heating };
  const evaporating = Math.max(0, (T - 45) / 60);
  const vesselBody = session.state.entities[entityId(LAB_VESSEL_ID)];
  // Salt poured in dry is white grains; a metal its own colour; molten — shiny, glowing when red-hot.
  // (Dry salt with water poured on it is brine now: a liquid again.)
  const dry = isDrySample(sub) && !mix
    ? { solid: BODY_COLOR[sub.id] ?? '#9aa1a8', melt: incandescent(T) ?? (sub.category === 'solid.salt' ? 'rgba(235, 240, 245, 0.9)' : '#d9dde2') }
    : undefined;
  return {
    device,
    ...(!preset && !tableSet ? { bare: true } : {}),
    ...(preset && !needsThermometer(preset) ? { noThermometer: true } : {}),
    on: params.supply ? (sup?.state.current ?? 0) > 0 : params.heater ? power > 0 : !!params.cooler,
    intensity: params.heater ? Math.min(1, power / maxPower) : 1,
    ...(heaterEntity && isHeater(heaterEntity) ? { deviceTemp: heaterEntity.state.temperature - 273.15 } : {}),
    vessel: (vesselItem().look ?? 'pot') as VesselShape,
    material: params.material,
    lid: params.lid,
    liquid,
    ...(tintOf(mix) ?? (mix ? undefined : LIQUID_TINT[sub.id]) ? { tint: (tintOf(mix) ?? LIQUID_TINT[sub.id])! } : {}),
    // Being set up over the table: what is not on it yet is not drawn, the liquid not yet poured.
    ...(assembly ? { away: { device: !assembly.placed.has('device'), vessel: !assembly.placed.has('vessel') } } : {}),
    // (A body hung down into the liquid pushes its level up by the volume under the surface: L, as the vessel's size.)
    ...(liquidLayers() ? { layers: liquidLayers()! } : {}),
    fill: assembly && !assembly.placed.has('liquid') ? 0 : Math.min(1, (usedVolume() + (measured?.command.type === 'lab.hang' && !hangPutAway() && measured.command.into === 'liquid' ? (measured.record.inputs?.['share'] ?? 1) * (measured.record.inputs?.['volume'] ?? 0) * 1000 : 0)) / params.size),
    temperature: T,
    solid: mix && mix.water <= 1e-9 ? 0 : s,
    crystals: mix && mix.salt > 0 ? mix.crystals / mix.salt : 0,
    ...(crystalTintOf(mix) ? { crystalTint: crystalTintOf(mix)! } : {}),
    boiling: boilingNow,
    // A dry sample (salt, a metal) gives no steam; a hot one glows.
    steam: dry || s >= 1 ? 0 : boilingNow ? (params.lid ? 0.5 : 1) : Math.min(0.6, evaporating) * (params.lid ? 0.3 : 1),
    ...(dry ? { dry } : {}),
    ...(vesselBody && isThermalBody(vesselBody) ? { wallTemp: vesselBody.state.temperature - 273.15 } : {}),
    // Oil past its smoke point smokes instead of steaming.
    ...(sub.decomposes && T >= sub.decomposes.value - 2 ? { smoke: true } : {}),
    ...(current ? { current } : {}),
    ...(sludgeGrams > 0.01 ? { sludge: { color: 'rgba(110, 138, 80, 0.92)', amount: Math.min(1, sludgeGrams / 2) } } : {}),
    ...(params.cooler ? { setpoint: params.cooler.setpoint } : {}),
    running,
    decimal: (1.5).toLocaleString(NUMBER_LOCALE[locale]).charAt(1) as ',' | '.',
    locale,
    professor,
    pieces: Object.values(session.state.entities).flatMap((e): NonNullable<SceneView['pieces']>[number][] => {
      if (!isThermalBody(e) || !e.id.startsWith(`${SAMPLE_ID}+`)) return [];
      const id = 'substance' in e.params ? (e.params.substance as SubstanceId | undefined) : undefined;
      const sub = id ? SUBSTANCES[id] : undefined;
      if (!sub) return [];
      // Solid bodies and ice cubes are drawn; a liquid layer (oil) is part of the liquid.
      // A melting cube is the ice left in it: it shrinks and fades as it melts, not "just gone".
      const s = e.state.solidFraction ?? 0;
      const ice = s > 0 && !sub.category.startsWith('solid.');
      if (!sub.category.startsWith('solid.') && !ice) return [];
      // A stoppered test tube with sand: upright, the sand at the bottom — on the bottom, inside the water or coming up.
      if (e.params.volume) {
        const shape = VESSELS[params.vessel].spec.shape;
        const geo = vesselGeometry(shape, params.size, params.liters);
        const sand = Math.max(0, bodyMass(e) - tubeGlass()) / sandFull();
        return [{ color: '#d8bf86', volume: e.params.volume, share: pieceShare(session.state, e), tube: { width: TUBE_DIAMETER.value / geo.opening, height: TUBE_LENGTH.value / geo.height, sand: sand * 0.88 }, inside: floatsInside(session.state, e) }];
      }
      const density = ice ? (sub.freezing?.solidDensity?.value ?? sub.liquid.density.value) : sub.liquid.density.value;
      return [{ color: ice ? 'rgba(225, 242, 255, 0.9)' : (BODY_COLOR[sub.id] ?? '#9aa1a8'), volume: (bodyMass(e) * (ice ? s : 1)) / density, share: pieceShare(session.state, e), ...(ice ? { melting: Math.min(1, s * 4) } : {}), ...(!ice && sub.bodyShape === 'ball' ? { ball: true } : {}) }];
    }),
    ...(measured?.command.type === 'lab.hang' && !hangPutAway()
      ? { hang: { display: formatMeasured('force', measured.record.value, measured.record.inputs?.['division'] ?? 0.1, locale), ...(measured.record.instrument === 'force-gauge' ? { gauge: true } : {}), into: measured.command.into, color: BODY_COLOR[measured.command.substance] ?? '#9aa1a8', volume: measured.record.inputs?.['volume'] ?? 1e-5, share: measured.record.inputs?.['share'] ?? 1, ...(SUBSTANCES[measured.command.substance as SubstanceId]?.bodyShape === 'ball' ? { ball: true } : {}), ...(measured.command.box ? { box: measured.command.box } : {}) } }
      : {}),
    // The coil on the multimeter: the latest reading stays on its display (dashes before the first).
    ...(preset?.plan?.some((s) => s.kind === 'bench' && s.command.type === 'lab.ohm') ? { ohmmeter: { display: ohmShown() } } : {}),
    ...(measured?.command.type === 'lab.read-level' ? { levelMark: formatMeasured('volume', measured.record.value, measured.record.inputs?.['division'] ?? 1e-6, locale) } : {}),
    dissolve: dissolveKey,
    board: { empty: u.boardEmpty, front: u.boardFront, back: u.boardBack, lines: boardNow() },
    bubble: { next: u.bubbleNext, back: u.bubbleBack, fold: tl(locale, 'main-bubble-fold'), unfold: tl(locale, 'main-bubble-unfold') },
    ...(benchView() ? { bench: benchView()! } : {}),
    // The cathode taken out and weighed: on the laboratory balance beside the beaker (the cell stays where it is).
    ...(measured?.command.type === 'lab.cathode' ? { scale: { look: 'lab-balance', display: measured.record.value === null ? 'O-Ld' : formatReading('lab-balance', measured.record.value, locale), load: 'cathode' } } : {}),
    ...(weighShown ? { scale: { look: SCALES[weighShown.scale].look === 'lab-balance' ? 'lab-balance' : 'kitchen-scale', display: weighShown.reading === null ? 'O-Ld' : formatReading(weighShown.scale, weighShown.reading, locale) } } : {}),
  };
}

// ---------- questions with choices ----------
interface QuizOption {
  readonly id: string;
  readonly text: string;
  /** For a question the page can judge at once; a prediction is judged by the run. */
  readonly right?: boolean;
  readonly reply: string;
}
interface Quiz {
  readonly key: string;
  readonly title: string;
  readonly options: readonly QuizOption[];
  /** A prediction: one choice, changeable until the start. */
  readonly predict: boolean;
  /** The question itself, after the title («Твій прогноз: Чи замерзне спирт у морозилці?»). */
  readonly ask?: string;
}
/** What was picked in the question on screen (key), in order. */
let picked: { key: string; ids: string[] } = { key: '', ids: [] };
/** A ready-made experiment whose answer was asked for without picking a conclusion (picking is never a must). */
let answerShown: string | null = null;
/** The experiment's question is settled: a conclusion picked, or the answer asked for. */
const concluded = () => !!preset && (prediction?.preset === preset.id || answerShown === preset.id);
/** The prediction for a ready-made experiment, judged when its answer comes. */
let prediction: { readonly preset: string; readonly choice: string } | null = null;

/** The question the Professor is asking now, with its choices — or none. */
function quizNow(): Quiz | null {
  const u = t().quiz;
  if (preset?.choices && preset.choicesAt !== 'end' && !running && stepElapsed() === 0 && !history.length && !doneRecord && (!preset.guided || plan.length === planTotal)) {
    // Which choice is right only the run will tell, so a prediction offers all of them (at most four), shuffled.
    const key = `p:${preset.id}`;
    return { key, title: u.predictTitle, ask: tr(presetAsk(preset), locale), predict: true, options: pickChoices(preset.choices.map((c) => ({ id: c.id, text: tr(c.label, locale), reply: u.noted })), key) };
  }
  // "Where did those grams go?" — after a weighing that shows less than the one before.
  const w = showingWeighing();
  if (!w || w.reading === null) return null;
  const all = allWeighings();
  const prev = [...all.slice(0, -1)].reverse().find((x) => x.reading !== null && x.scale === w.scale);
  const d = prev ? prev.reading! - w.reading : 0;
  if (!prev || d <= SCALES[w.scale].spec.resolution.value / 2) return null;
  const g = formatReading(w.scale, d, locale);
  const key = `w:${all.length}:${w.time}`;
  const tare = weigh(session.state, w.scale).tare;
  // The model has one way for matter to leave the vessel: evaporating and boiling off into the air.
  const pool: QuizOption[] = [
    { id: 'air', text: u.labels.air, right: true, reply: u.weighAir(g) },
    { id: 'heat', text: u.labels.heat, right: false, reply: u.weighHeat },
    { id: 'scales', text: u.labels.scales, right: false, reply: u.weighScales(formatReading(w.scale, SCALES[w.scale].spec.resolution.value, locale), g) },
    { id: 'shrink', text: u.labels.shrink, right: false, reply: u.weighShrink },
    { id: 'ice', text: u.labels.ice, right: false, reply: u.weighIce },
    ...(tare === null ? [] : [{ id: 'pot', text: u.labels.pot, right: false, reply: u.weighPot(formatReading(w.scale, tare, locale)) }]),
  ];
  return { key, title: u.weighQuestion, predict: false, options: pickChoices(pool, key) };
}

/** A small seeded random generator: the same question keeps the same choices on every frame. */
function seeded(key: string): () => number {
  let h = 2166136261;
  for (const c of key) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}
/** Up to four choices in a random order; the right one (if known) is always among them. */
function pickChoices(pool: readonly QuizOption[], key: string, n = 4): QuizOption[] {
  const rnd = seeded(key);
  const shuffle = <T,>(a: T[]) => {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j]!, a[i]!];
    }
    return a;
  };
  const right = pool.filter((o) => o.right);
  const others = shuffle(pool.filter((o) => !o.right)).slice(0, Math.max(0, n - right.length));
  return shuffle([...right, ...others]);
}
/** The Professor's reply to the latest choice in the question on screen. */
function quizReply(q: Quiz | null): string | null {
  if (!q || picked.key !== q.key || !picked.ids.length) return null;
  return q.options.find((o) => o.id === picked.ids[picked.ids.length - 1])?.reply ?? null;
}
/**
 * Something went into the liquid: a body falls in — "plop" as it hits the water; salt is poured —
 * it sinks and dissolves in a little cloud, with a fizz. (Liquids poured in just mix.)
 */
let dissolveKey = 0;
function splash(id: SubstanceId, mass: number, frozen: boolean) {
  const sub = SUBSTANCES[id];
  if (dissolves(sub)) {
    dissolveKey++;
    fizz();
    return;
  }
  if (!sub.category.startsWith('solid.') && !frozen) return;
  // A body of 10 cm³ is the "1"; it hits the water about when its fall ends.
  const size = Math.cbrt(mass / (frozen ? (sub.freezing?.solidDensity?.value ?? 917) : sub.liquid.density.value) / 1e-5);
  window.setTimeout(() => plop(size), 430);
}

/** The Professor's last line: a new one is spoken (after a short pause, in case it changes again). */
let lastSaid = '';
let sayTimer = 0;

/** "New experiment": the board is wiped with a sponge, then all is set up again from the start. */
const renewButton = () => `${goOnPanel()}<button type="button" class="renew" data-renew="1">${t().renew}</button>`;
/** How this experiment goes on after its answer (go-on.ts — one for all), drawn under the answer. */
function goOnPanel(): string {
  const u = t();
  const op = OPERATIONS[params.action];
  const target = op.target && params.target !== undefined ? ` ${temperatureText(params.target, locale)}` : '';
  const g = goOnOf({
    answered: !!preset?.guided && !plan.length && presetAnswer !== null && presetAnswer !== 'computing',
    bench: !!preset?.bench,
    varies: !!presetGiven?.vary?.controls.some((c) => !c.hidden),
    action: { label: tr(op.label, locale).replace('…', ''), will: `${tr(op.verbs.future, locale)}${target}` },
  });
  return goOnHtml(g, { ...u.goOn, add: u.choose.add, needs: u.startNeedsSomething });
}
/** Again on the same apparatus with other conditions: the experiment anew, its conditions open and in view. */
function repeatWithOtherConditions() {
  if (!presetGiven) return;
  varyOpenFor = presetGiven.id;
  startPreset(presetGiven, presetVals);
  const box = document.querySelector<HTMLElement>('#vary');
  if (box) void glideToTop(box, 16);
}function renew() {
  running = false;
  scene.read(false);
  scene.wipe(() => {
    resetExperiment();
    boardCache = null;
    render();
  });
}

/** The steps of a guided procedure: how many in all (set when the preset starts). */
let planTotal = 0;
/** The latest thing put into the vessel during a guided procedure (the Professor comments on it). */
let lastDrop: { readonly at: number; readonly step: ExperimentSession<LabCommand> } | null = null;
/** What was put in last (the latest add command's substance). */
function lastAddedId(): SubstanceId {
  const l = session.result().log;
  const c = [...l].reverse().find((e) => e.command.type === 'thermal.add')?.command;
  return (c?.type === 'thermal.add' ? c.substance : 'water') as SubstanceId;
}
/** What was just put in, while nothing has happened since: a body that sank or floats, salt that dissolved, a liquid that lay in a layer. */
function showingDrop(): 'body' | 'float' | 'inside' | 'salt' | 'salt-left' | 'seeded' | 'layer-top' | 'layer-bottom' | 'mixed' | null {
  if (!lastDrop || lastDrop.step !== session || running || session.state.time !== lastDrop.at) return null;
  const l = session.result().log;
  const c = l[l.length - 1]?.command;
  if (c?.type !== 'thermal.add') return null;
  if (dissolves(SUBSTANCES[c.substance as SubstanceId])) {
    const mix = sampleOf(session.state).state.mixture;
    const own = mix?.solutes.find((x) => x.component === SUBSTANCES[c.substance as SubstanceId].component);
    // More crystals than was poured in: it was a seed, and a supersaturated solution crystallised on it.
    if (own && own.crystals > Number(c['mass']) * 1.05 + 1e-6) return 'seeded';
    return (mix?.crystals ?? 0) > 1e-5 ? 'salt-left' : 'salt';
  }
  const pieces = Object.values(session.state.entities).filter((e) => isThermalBody(e) && e.id.startsWith(`${SAMPLE_ID}+`));
  const last = pieces[pieces.length - 1];
  // A liquid poured in: mixed into one liquid, or — not mixing — a layer of its own: on top if it is less dense than the vessel's liquid, else under it.
  const poured = SUBSTANCES[c.substance as SubstanceId];
  if (poured?.category.startsWith('liquid.') && !c['frozen']) {
    const layer = last && isThermalBody(last) && last.params.substance === poured.id && (last.state.solidFraction ?? 0) <= 0;
    if (!layer) return 'mixed';
    return poured.liquid.density.value < (liquidDensity(session.state) ?? substance().liquid.density.value) ? 'layer-top' : 'layer-bottom';
  }
  if (last && isThermalBody(last) && floatsInside(session.state, last)) return 'inside';
  return last && isThermalBody(last) && pieceShare(session.state, last) < 1 ? 'float' : 'body';
}
/** The density measured so far: the change of the scales over the change of the level (both around the drop). */
function measuredDensity(): number | null {
  const all = allReadings();
  const m = all.filter((x) => x.record.quantity === 'mass' && x.record.value !== null);
  const v = all.filter((x) => x.record.quantity === 'volume' && x.record.value !== null);
  // Hydrostatic weighing: the weight in the air over the buoyant force, times the liquid's density.
  const f = all.filter((x) => x.record.quantity === 'force' && x.record.value !== null);
  const into = (x: (typeof f)[number]) => (x.command as { into?: string }).into;
  const air = f.find((x) => into(x) === 'air');
  const wet = [...f].reverse().find((x) => into(x) === 'liquid');
  if (air && wet && m.length < 2) {
    const fa = air.record.value! - wet.record.value!;
    return fa > 0 ? (air.record.value! / fa) * (wet.record.inputs?.['rhoLiquid'] ?? 1000) : null;
  }
  if (m.length < 2 || v.length < 2) return null;
  const dm = m[m.length - 1]!.record.value! - m[0]!.record.value!;
  const dv = v[v.length - 1]!.record.value! - v[0]!.record.value!;
  return dv > 0 ? dm / dv : null;
}
/**
 * The conditions of a ready-made experiment, in one row under the scene: what it lets change (an amount, a
 * temperature, a material) — only before it starts. Changing one starts it again with the new values;
 * "↺" brings back its own.
 */
/** The system of units the conditions are put in (chosen in the header): metric or imperial/US. */
let unitSystem: UnitSystem = store.get('units') === 'imperial' ? 'imperial' : 'metric';
/** The temperature scale: as the system has it ('auto'), or one set apart. */
let temperatureScale: TemperatureScale = TEMPERATURE_SCALES.find((x) => x === store.get('temperature')) ?? 'auto';
setDisplayUnits({ system: unitSystem, scale: temperatureScale });
/** The unit each number with units is shown in (by its control's id), as the pupil chose it. */
const varyUnits = new Map<string, string>();
/** The units a number may be put in: its family's, in the chosen system (control-units.ts). */
const unitsOfControl = (c: Extract<PresetControl, { kind: 'number' }>): readonly ControlUnit[] => controlUnits(c.unit, unitSystem, temperatureScale);
/** A number's unit on the page: the chosen one, or — of the system's own units — the largest the value is at least one of. */
/**
 * A sandbox field in the reader's units. Its unit is read off its label («Маса, г», «Температура, °C», «Кількість, л»):
 * the value stays in it, and is shown and typed in the system's unit that fits it (унції, °F…). Undefined — shown as it is.
 */
function fieldUnit(label: string, value: number): { readonly unit: ControlUnit; readonly label: string } | undefined {
  for (const own of ['g', 'kg', 'L', 'degC']) {
    const sym = tl(locale, `unit-sym-${own}`);
    const at = label.lastIndexOf(`, ${sym}`);
    const rest = at < 0 ? '' : label.slice(at + 2 + sym.length);
    if (at < 0 || (rest && !rest.startsWith(' ('))) continue;
    const units = controlUnits(own, unitSystem, temperatureScale);
    const pool = units.filter((x) => !x.both).length ? units.filter((x) => !x.both) : units;
    const unit = [...pool].sort((a, b) => b.factor - a.factor).find((x) => Math.abs(toShown(value, x)) >= 1) ?? [...pool].sort((a, b) => a.factor - b.factor)[0];
    if (!unit || unit.id === own) return undefined;
    // A range after it, «(20…1200)», in the same units; a number with its own unit there is the page's to show.
    const range = rest.replace(/[−-]?\d+(?:[.,]\d+)?(?![\d.,]*\s?\p{L})/gu, (n) => String(Math.round(toShown(Number(n.replace('−', '-').replace(',', '.')), unit))));
    return { unit, label: `${label.slice(0, at + 2)}${tl(locale, `unit-sym-${unit.id}`)}${range}` };
  }
  return undefined;
}

/** A number input for a sandbox value kept in its label's unit (`fieldUnit`): shown, limited and read in the reader's units. */
function unitInput(label: string, value: number, min: number, max: number, step: number, set: (v: number) => void): { readonly input: HTMLInputElement; readonly label: string } {
  const f = fieldUnit(label, value);
  const show = (x: number) => (f ? Number(toShown(x, f.unit).toPrecision(4)) : x);
  const input = el('input', { type: 'number', value: String(show(value)), min: String(show(min)), max: String(show(max)), step: f ? 'any' : String(step), inputMode: 'decimal' });
  input.onchange = () => {
    const typed = Number(input.value);
    const v = f ? fromShown(typed, f.unit) : typed;
    // (A little room at the ends: a limit shown rounded is still within it.)
    const room = f ? (max - min) * 1e-3 : 0;
    if (Number.isFinite(v) && v >= min - room && v <= max + room) set(Math.min(max, Math.max(min, v)));
    else input.value = String(show(value));
  };
  return { input, label: f?.label ?? label };
}

function varyUnitOf(c: Extract<PresetControl, { kind: 'number' }>, value: number): ControlUnit | undefined {
  const units = unitsOfControl(c);
  if (!units.length || (units.length === 1 && units[0]!.id === c.unit)) return undefined;
  const chosen = units.find((x) => x.id === varyUnits.get(c.id));
  if (chosen) return chosen;
  const own = units.filter((x) => !x.both);
  const pool = own.length ? own : units;
  const fit = [...pool].sort((a, b) => b.factor - a.factor).find((x) => Math.abs(toShown(value, x)) >= 1);
  return fit ?? [...pool].sort((a, b) => a.factor - b.factor)[0];
}

/** The experiment whose conditions the reader unfolded: they stay open while its values change (each change redraws them). */
let varyOpenFor: string | null = null;

function renderVary() {
  const box = $('#vary');
  const chosen = presetGiven;
  const fresh = !running && stepElapsed() === 0 && !history.length && !doneRecord && plan.length === planTotal && !session.result().log.some((e) => e.ok && e.command.type !== 'thermal.add');
  if (!preset || !chosen?.vary || chosen.vary.controls.every((c) => c.hidden) || chosen.id !== preset.id || !fresh) {
    if (box.innerHTML) box.innerHTML = '';
    // (Emptied: what comes back must be drawn anew, the same key or not.)
    delete box.dataset['k'];
    box.hidden = true;
    return;
  }
  const key = `${locale}|${unitSystem}|${temperatureScale}|${chosen.id}|${JSON.stringify(presetVals)}|${[...varyUnits].join()}`;
  box.hidden = false;
  if (box.dataset['k'] === key) return;
  box.dataset['k'] = key;
  const u = t();
  const vals = boundedValues(chosen, { ...defaultValues(chosen, locale), ...presetVals });
  const changed = JSON.stringify(vals) !== JSON.stringify(defaultValues(chosen, locale));
  const controls = chosen.vary.controls
    .filter((c) => !c.hidden)
    .map((c) => {
      const label = `<span>${tr(c.label, locale)}</span>`;
      const unit = c.kind === 'number' && c.unit ? tl(locale, `unit-sym-${c.unit}`) : '';
      // A city: typed with suggestions (the Earth's field is worked out for it); the default is an example.
      if (c.kind === 'place') {
        const pl = parsePlace(vals[c.id]);
        const example = vals[c.id] === c.value || vals[c.id] === c.en;
        // (Several cities share one list of suggestions and one credit, after the last of them.)
        const last = chosen.vary!.controls.filter((x) => x.kind === 'place').pop() === c;
        return `<label class="vary-item vary-place">${label}<input type="text" data-vary-place="${c.id}" list="vary-places" value="${escAttr(pl?.name ?? '')}" placeholder="${escAttr(u.placeHint)}" autocomplete="off" spellcheck="false"/></label><span class="vary-note muted" data-place-note="${c.id}">${example ? u.placeExample : ''}</span>${last ? `<datalist id="vary-places"></datalist><span class="vary-credit muted">${u.placeCredit}</span>` : ''}`;
      }
      // A number with units: the number in the unit shown, and the unit to choose.
      const inUnit = c.kind === 'number' ? varyUnitOf(c, Number(vals[c.id])) : undefined;
      // One unit only (a temperature in the chosen scale): the number in it, no choice.
      if (c.kind === 'number' && inUnit && unitsOfControl(c).length === 1)
        return `<label class="vary-item">${label}<input type="number" data-vary="${c.id}" step="any" value="${Number(toShown(Number(vals[c.id]), inUnit).toPrecision(6))}"/><span class="muted">${tl(locale, `unit-sym-${inUnit.id}`)}</span></label>`;
      if (c.kind === 'number' && inUnit)
        return `<label class="vary-item">${label}<input type="number" data-vary="${c.id}" step="any" value="${Number(toShown(Number(vals[c.id]), inUnit).toPrecision(6))}"/><select data-vary-unit="${c.id}">${unitsOfControl(c).map((x) => `<option value="${x.id}"${x.id === inUnit.id ? ' selected' : ''}>${tl(locale, `unit-sym-${x.id}`)}</option>`).join('')}</select></label>`;
      return c.kind === 'number'
        ? `<label class="vary-item">${label}<input type="number" data-vary="${c.id}" min="${c.min}" max="${controlMax(c, vals)}" step="${c.step || 'any'}" value="${vals[c.id]}"/><span class="muted">${unit}</span></label>`
        : `<label class="vary-item">${label}<select data-vary="${c.id}">${c.options.map((o) => `<option value="${o.id}"${o.id === vals[c.id] ? ' selected' : ''}>${tr(o.label, locale)}</option>`).join('')}</select></label>`;
    })
    .join('');
  // Folded at first; conditions already changed are shown, not hidden.
  const open = changed || varyOpenFor === chosen.id;
  box.innerHTML = `<details class="vary-fold"${open ? ' open' : ''}><summary class="vary-title">${u.varyTitle}</summary><div class="vary-body">${controls}${changed ? `<button type="button" class="vary-reset" data-vary-reset="1" title="${u.varyReset}" aria-label="${u.varyReset}">↺</button>` : ''}</div></details>`;
}
// (A details' toggle does not bubble: it is caught on the way down.)
$('#vary').addEventListener(
  'toggle',
  (e) => {
    const fold = e.target as HTMLDetailsElement;
    if (fold.classList.contains('vary-fold')) varyOpenFor = fold.open ? (presetGiven?.id ?? null) : null;
  },
  true,
);
$('#vary').addEventListener('change', (e) => {
  const place = (e.target as HTMLElement).closest<HTMLInputElement>('[data-vary-place]');
  if (place) {
    void choosePlace(place, place.dataset['varyPlace']!);
    return;
  }
  // Another unit chosen: the number stays as it was put in — in the new unit (300 g → 300 kg).
  const unitSel = (e.target as HTMLElement).closest<HTMLSelectElement>('[data-vary-unit]');
  if (unitSel && presetGiven?.vary) {
    const id = unitSel.dataset['varyUnit']!;
    varyUnits.set(id, unitSel.value);
    const c = presetGiven.vary.controls.find((x) => x.id === id);
    const unit = c?.kind === 'number' ? unitsOfControl(c).find((x) => x.id === unitSel.value) : undefined;
    const shown = Number(String(unitSel.closest('label')?.querySelector<HTMLInputElement>('[data-vary]')?.value ?? '').replace(',', '.'));
    if (!c || c.kind !== 'number' || !unit || !Number.isFinite(shown)) return renderVary();
    return startPreset(presetGiven, { ...presetVals, [id]: Math.min(controlMax(c, boundedValues(presetGiven, presetVals)), Math.max(c.min, fromShown(shown, unit))) });
  }
  const el = (e.target as HTMLElement).closest<HTMLInputElement | HTMLSelectElement>('[data-vary]');
  if (!el || !presetGiven?.vary) return;
  const c = presetGiven.vary.controls.find((x) => x.id === el.dataset['vary']);
  if (!c || c.kind === 'place') return;
  // A number is kept within the experiment's frame (and on its step, if it has one: step 0 — any value); put in a unit — turned into the control's own.
  const shownIn = c.kind === 'number' ? (unitsOfControl(c).find((x) => x.id === el.closest('label')?.querySelector<HTMLSelectElement>('[data-vary-unit]')?.value) ?? varyUnitOf(c, Number(presetVals[c.id] ?? c.value))) : undefined;
  const typed = Number(String(el.value).replace(',', '.'));
  const raw = shownIn ? fromShown(typed, shownIn) : typed;
  const value = c.kind === 'number' ? Math.min(controlMax(c, boundedValues(presetGiven, presetVals)), Math.max(c.min, c.step ? Math.round(raw / c.step) * c.step : raw)) : el.value;
  startPreset(presetGiven, { ...presetVals, [c.id]: Number.isFinite(value as number) || typeof value === 'string' ? value : c.value });
});
// The city field: suggestions as one types (from three letters, a moment after the last key), the place once chosen.
const placeFound = new Map<string, string>();
let placeTimer = 0;
$('#vary').addEventListener('input', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLInputElement>('[data-vary-place]');
  if (!el) return;
  window.clearTimeout(placeTimer);
  placeTimer = window.setTimeout(async () => {
    const found = await searchPlaces(el.value, locale);
    for (const f of found) placeFound.set(f.label, f.value);
    const list = $('#vary-places');
    list.innerHTML = found.map((f) => `<option value="${escAttr(f.label)}"></option>`).join('');
  }, 300);
});
async function choosePlace(el: HTMLInputElement, id: string) {
  if (!presetGiven) return;
  const text = el.value.trim();
  const value = placeFound.get(text) ?? (await searchPlaces(text, locale))[0]?.value;
  const note = $('#vary').querySelector<HTMLElement>(`[data-place-note="${id}"]`);
  if (!value) {
    if (note) note.textContent = t().placeNone;
    return;
  }
  startPreset(presetGiven, { ...presetVals, [id]: value });
}
$('#vary').addEventListener('click', (e) => {
  if (!(e.target as HTMLElement).closest('[data-vary-reset]') || !presetGiven) return;
  startPreset(presetGiven);
});
/** A guided procedure under the scene: the step, what to do, one button — and at the end the table to look the result up in. */
function renderGuide(): boolean {
  if (!preset?.guided) return false;
  const u = t().guide;
  if (running) {
    setHtml('#quiz', `<div class="guide"><span class="guide-step">${u.step(planTotal - plan.length, planTotal)}</span><p>${u.running}</p></div>`);
    return true;
  }
  if (plan.length) {
    const s = plan[0]!;
    const k = planTotal - plan.length + 1;
    const done = allReadings();
    const added = session.result().log.some((e) => e.ok && e.command.type === 'thermal.add');
    const again = (q: 'mass' | 'volume') => done.some((x) => x.record.quantity === q);
    const what = s.kind === 'add' || s.kind === 'hang' ? tr(('label' in s && s.label) || SUBSTANCES[s.substance].name, locale).toLowerCase() : '';
    // Salt is poured in and dissolves; a body is lowered in; a liquid is poured in.
    const salt = s.kind === 'add' && dissolves(SUBSTANCES[s.substance]);
    const liquid = s.kind === 'add' && !s.frozen && SUBSTANCES[s.substance].category.startsWith('liquid.');
    const temp = s.kind === 'add' ? `${temperatureText(s.temperature, locale)}` : '';
    const opKind = s.kind === 'operation' ? (OPERATIONS[s.action].uses === 'supply' ? 'current' : s.heater || OPERATIONS[s.action].uses === 'heater' || (s.cooler && COOLERS[s.cooler.id].spec.hot) ? 'heat' : s.cooler || OPERATIONS[s.action].uses === 'cooler' ? 'cool' : 'wait') : 'wait';
    // «Нагріти до 40 °C», not «Нагріти до…»: the step's own target.
    const op = s.kind === 'operation' ? (s.label ? tr(s.label, locale) : s.target !== undefined && OPERATIONS[s.action].target ? `${tr(OPERATIONS[s.action].label, locale).replace('…', '')} ${temperatureText(s.target, locale)}` : tr(OPERATIONS[s.action].label, locale)) : '';
    // Time has passed since the last look at the marks (the ice melted): did the level change?
    const lastLevel = [...done].reverse().find((x) => x.record.quantity === 'volume');
    const waited = !!lastLevel && session.state.time > lastLevel.time + 1e-9 || history.length > 0 && !!lastLevel;
    const fresh = s.kind === 'fresh' ? tr(s.label ?? msg('main-start-afresh'), locale) : '';
    const bench = s.kind === 'bench' ? BENCH_TEXT[s.command.type](s.command) : null;
    const say = bench ? tr(bench.say, locale) : s.kind === 'fresh' ? u.fresh(fresh) : s.kind === 'weigh' ? u.weigh(again('mass') && added) : s.kind === 'level' ? u.level(again('volume') && added, waited) : s.kind === 'add' ? (salt ? u.dissolve(what) : liquid ? u.pour(what, temp) : u.add(what)) : s.kind === 'hang' ? u.hang(what, s.into) : u.wait(op);
    const btn = bench ? tr(bench.button, locale) : s.kind === 'fresh' ? `🔄 ${fresh}` : s.kind === 'weigh' ? u.btnWeigh : s.kind === 'level' ? u.btnLevel : s.kind === 'add' ? (salt ? u.btnDissolve(what) : liquid ? u.btnPour(what, temp) : u.btnAdd(what)) : s.kind === 'hang' ? u.btnHang(s.into) : u.btnRun(op, opKind);
    // Before the first step: the prediction, if the experiment asks for one.
    const q = k === 1 ? quizNow() : null;
    // A part one may skip: offered in its own words, with its first step's button and «skip».
    const offer = s.kind === 'bench' && s.optional ? `<p class="guide-offer">${tr(s.optional, locale)}</p>` : '';
    const skip = offer ? `<button type="button" class="guide-skip" data-skip="1"${instrumentBusy ? ' disabled' : ''}>${u.skip}</button>` : '';
    setHtml('#quiz', `${q ? quizHtml(q) : ''}<div class="guide${offer ? ' optional' : ''}"><span class="guide-step">${u.step(k, planTotal)}</span>${offer}<p>${say}</p><div class="guide-buttons"><button type="button" class="primary" data-plan="1"${instrumentBusy ? ' disabled' : ''}>${btn}</button>${skip}</div></div>`);
    return true;
  }
  // Measured out: the answer to the question (and the verdict on the prediction), here under the scene.
  if (preset.choiceTable !== 'density') {
    // The question asked at the end: the conclusion is picked from the choices, then judged against the run.
    if (preset.choicesAt === 'end' && preset.choices && !concluded()) {
      const q = t().quiz;
      const buttons = preset.choices.map((c) => `<button type="button" data-choice="${c.id}">${tr(c.label, locale)}</button>`).join('');
      const ask = tr(presetAsk(preset), locale);
      setHtml('#quiz', `<div class="quiz"><p class="quiz-head">${ask ? `<span class="quiz-ask">${ask}</span> <span class="quiz-title">${q.concludeAsk}</span>` : `<span class="quiz-title">${q.conclude}</span>`}</p><div class="quiz-options">${buttons}${showAnswerButton()}</div></div>`);
      return true;
    }
    // Settled, yet no answer (an experiment without one, or a page left behind its code): said, not a blank.
    if (!presetAnswer) return (setHtml('#quiz', concluded() && !PRESET_ANSWERS[preset.id] ? `<div class="guide"><p class="muted">${t().answerMissing}</p>${renewButton()}</div>` : ''), true);
    const text = presetAnswer === 'computing' ? `<p class="muted">${t().answerComputing}</p>` : `${predictionVerdict() ? `<p class="verdict">${predictionVerdict()}</p>` : ''}<p class="answer-text">${answerLines(tr(presetAnswer.text, locale)).join('<br>')}</p>${whyHtml()}`;
    setHtml('#quiz', `<div class="guide"><span class="guide-step">${t().answerTitle}</span>${text}${renewButton()}</div>`);
    return true;
  }
  if (preset.choiceTable === 'density' && preset.choices) {
    const rho = measuredDensity();
    const chosen = prediction?.preset === preset.id ? prediction.choice : null;
    // Asked for without a pick: the right row is marked, the answer shown.
    const revealed = !!chosen || answerShown === preset.id;
    const right = presetAnswer && presetAnswer !== 'computing' ? rightFor(presetAnswer, chosen) : undefined;
    // The rows nearest to what was measured; once one is picked, only it and the right one stay (the answer asked for — the right one).
    const near = nearestRows(preset.choices, rho, (id) => SUBSTANCES[id as SubstanceId].liquid.density.value);
    const rows = preset.choices
      .filter((c) => (chosen ? c.id === chosen || c.id === right : revealed ? c.id === right : near.includes(c)))
      .map((c) => {
        const x = SUBSTANCES[c.id as SubstanceId];
        const cls = chosen === c.id ? (right === undefined ? 'picked' : right === c.id ? 'right' : 'wrong') : right && revealed && right === c.id ? 'right' : '';
        return `<tr class="${cls}"><td>${tr(c.label, locale)}</td><td class="num">${sig(x.liquid.density.value, 4, locale)}</td><td>${revealed ? (cls === 'right' ? '✓' : cls === 'wrong' ? '✗' : '') : `<button type="button" data-choice="${c.id}">${u.pick}</button>`}</td></tr>`;
      })
      .join('');
    const rhoText = rho === null ? '—' : `${sig(rho / 1000, 3, locale)} ${tl(locale, 'unit-sym-g-per-cm3')} = ${sig(rho, 3, locale)} ${tl(locale, 'unit-sym-kg-per-m3')}`;
    const verdict = predictionVerdict();
    const answer = revealed && presetAnswer && presetAnswer !== 'computing' ? `${verdict ? `<p class="verdict">${verdict}</p>` : ''}<p class="answer-text">${answerLines(tr(presetAnswer.text, locale)).join('<br>')}</p>${whyHtml()}` : '';
    setHtml('#quiz', `<div class="guide table"><p class="guide-title">${u.tableTitle(rhoText)}</p>${answer}<table class="density-table"><thead><tr><th>${u.tableName}</th><th class="num">${u.tableDensity}</th><th></th></tr></thead><tbody>${rows}</tbody></table>${revealed ? renewButton() : showAnswerButton()}</div>`);
    return true;
  }
  return false;
}
function renderQuiz(q: Quiz | null) {
  setHtml('#quiz', q ? quizHtml(q) : '');
}
function quizHtml(q: Quiz): string {
  const mine = picked.key === q.key ? picked.ids : [];
  const solved = !q.predict && q.options.some((o) => o.right && mine.includes(o.id));
  // Once picked, the choices fold: the prediction shows only itself (and "Change" until the start), a solved question only the right answer.
  const folded = (q.predict && mine.length > 0) || solved;
  const buttons = q.options
    .filter((o) => !folded || (q.predict ? mine[mine.length - 1] === o.id : o.right && mine.includes(o.id)))
    .map((o) => {
      const was = mine.includes(o.id);
      const cls = q.predict ? (was && mine[mine.length - 1] === o.id ? 'picked' : '') : was ? (o.right ? 'right' : 'wrong') : '';
      const off = !q.predict && (folded || was);
      return `<button type="button" class="${cls}" data-choice="${o.id}"${off ? ' disabled' : ''}>${cls === 'right' ? '✓ ' : cls === 'wrong' ? '✗ ' : ''}${o.text}</button>`;
    })
    .join('');
  const change = q.predict && folded ? `<button type="button" class="link" data-rechoose="1">${t().quiz.rechoose}</button>` : '';
  return `<div class="quiz" data-key="${q.key}"><p class="quiz-head"><span class="quiz-title">${q.title}</span>${q.ask ? ` <span class="quiz-ask">${q.ask}</span>` : ''}</p><div class="quiz-options">${buttons}${change}</div></div>`;
}
const predictionVerdictRight = () => (prediction && presetAnswer && presetAnswer !== 'computing' && prediction.choice === presetAnswer.correct ? predictionVerdict() : null);
/** Beside the conclusions: the answer without picking one (picking is an invitation, not a must). */
function showAnswerButton(): string {
  return `<button type="button" class="link show-answer" data-show-answer="1">${t().quiz.showAnswer}</button>`;
}
/** «Чому так?»: the reasoning behind the answer, when it has one. */
function whyHtml(): string {
  // (ρ_тіла, F_A: subscripts, as on the board.)
  const reason = presetAnswer && presetAnswer !== 'computing' ? presetAnswer.why : undefined;
  const aside = presetAside;
  const text = reason && aside ? msg('main-why-with-aside', { why: (l: Locale) => reason[l], aside: (l: Locale) => aside[l] }) : reason;
  const why = text ? tr(text, locale).replace(/_([^\s/·=()+−<>;,—&]+)/g, '<sub>$1</sub>').replace(/\n\n/g, '<br><br>') : '';
  return why ? `<div class="answer-why"><strong>${t().whyTitle}</strong> ${why}</div>` : '';
}
/** An experiment with a catch, answered: the prediction fell for it, or there was none — the Professor giggles. */
function tricked(): boolean {
  if (!preset?.trick || preset.choicesAt === 'end' || !presetAnswer || presetAnswer === 'computing' || !presetAnswer.correct) return false;
  return !prediction || prediction.preset !== preset.id || prediction.choice !== presetAnswer.correct;
}
/** The verdict on a prediction, once the run has answered the question. */
/** The right choice for this pick: the pick itself when the run could not tell it from the right one. */
const rightFor = (a: PresetAnswer, picked: string | null | undefined): string | undefined => (picked && a.alsoCorrect?.includes(picked) ? picked : a.correct);
function predictionVerdict(): string {
  const q = t().quiz;
  const label = (id: string) => tr(preset!.choices?.find((c) => c.id === id)?.label ?? localized(() => id), locale);
  if (tricked()) {
    const real = label((presetAnswer as PresetAnswer).correct!);
    return prediction && prediction.preset === preset!.id ? q.trickWrong(label(prediction.choice), real) : q.trickNone(tr(preset!.trick!, locale), real);
  }
  if (!prediction || !preset || prediction.preset !== preset.id || !presetAnswer || presetAnswer === 'computing' || !presetAnswer.correct) return '';
  // Chosen at the end it is the conclusion of the experiment, not a prediction.
  if (preset.choicesAt === 'end') return prediction.choice === rightFor(presetAnswer, prediction.choice) ? q.concludedRight(label(prediction.choice)) : (preset.choiceTable === 'density' ? q.concludedWrong : q.concludedOther)(label(prediction.choice), label(presetAnswer.correct));
  return prediction.choice === presetAnswer.correct ? q.right(label(prediction.choice)) : q.wrong(label(prediction.choice), label(presetAnswer.correct));
}

/** The blackboard: recomputed a few times a second while running (it walks the step's recorded states). */
let boardCache: { at: number; key: string; lines: ReturnType<typeof boardLines> } | null = null;
/** Bumped by whatever changes the step without time passing (a weighing, salt added, a new step). */
let boardEpoch = 0;
/** The steps already done stay on the board: each new step adds its lines below theirs (a new experiment wipes it). */
let pastCache: { key: string; lines: ReturnType<typeof boardLines> } | null = null;
function pastBoard(): ReturnType<typeof boardLines> {
  const key = `${locale}|${history.length}|${history[0]?.result.initial.time ?? ''}`;
  if (pastCache?.key === key) return pastCache.lines;
  const lines = history.flatMap((h, i) => stepBoard(h.params, [...h.result.samples, h.result.final], h.result.log, true).map((l) => stepLine(l, h.params, i)));
  pastCache = { key, lines };
  return lines;
}
/** The board's lines of a step: all it worked out, or — where the experiment says so — only what was measured. */
function stepBoard(p: LabParams, states: SystemState[], log: ExperimentResult<LabCommand>['log'], done: boolean): ReturnType<typeof boardLines> {
  // (The board is in SI, as the school programme has it, whatever units the reader chose.)
  return inSI(() => (preset?.board === 'measurements' ? measuredLines(log, locale) : boardLines(p, states, locale, weighingsOf(log).map((w) => w.scale), done, log)));
}
/** A line of step `i`: its own id; when the steps differ only in the lid, its title says which. */
function stepLine(l: ReturnType<typeof boardLines>[number], p: LabParams, i: number): ReturnType<typeof boardLines>[number] {
  const lids = new Set([...history.map((h) => !!h.params.lid), !!params.lid]);
  const u = t();
  return { ...l, id: `${i}:${l.id}`, title: lids.size > 1 ? `${l.title},${p.lid ? u.withLid : u.withoutLid}` : l.title };
}
function boardNow(): ReturnType<typeof boardLines> {
  // The answer to the question asked at the end is not written before it is picked: those lines show the formula only.
  const hidden = preset?.answerOnBoard && !concluded() ? preset.answerOnBoard : null;
  const key = `${locale}|${boardEpoch}|${session.state.time}|${finished}|${hidden ? 'hidden' : ''}|${instrumentBusy}|${JSON.stringify(presetVals)}`;
  const now = performance.now();
  if (boardCache && (boardCache.key === key || (running && now - boardCache.at < 250))) return boardCache.lines;
  const r = session.result();
  const given: ReturnType<typeof boardLines> = (preset?.given ?? []).map((g) => ({ id: g.id, title: tr(g.title, locale), formula: tr(g.formula, locale) }));
  const lines = [...given, ...pastBoard(), ...stepBoard(stepP, [...r.samples, r.final], r.log, finished).map((l) => stepLine(l, stepP, history.length))].map((l) => {
    if (!hidden || !l.numbers || !hidden.some((h) => l.id.split(':').slice(1).join(':').startsWith(h))) return l;
    // (Where the numbers come from goes with them: it may name the answer too.)
    const { numbers: _, where: _w, ...rest } = l;
    return rest;
  });
  // While an instrument is still moving, what it will show is not on the board yet.
  const busy = instrumentBusy ? `:${r.log.length - 1}` : null;
  const shown = busy ? lines.filter((l) => !l.id.endsWith(busy)) : lines;
  boardCache = { at: now, key, lines: shown };
  return shown;
}

/** The latest weighing while nothing has happened since: the vessel still stands on the scales. */
function showingWeighing() {
  if (!lastWeigh || lastWeigh.step !== session || running || session.state.time !== lastWeigh.at) return null;
  const l = session.result().log;
  const last = l[l.length - 1];
  return last?.ok && last.command.type === 'lab.weigh' ? (weighingsOf([last])[0] ?? null) : null;
}

const formulaOf = (x: SubstanceItem) =>
  x.recipe ? RECIPES[x.recipe as RecipeId].parts.map((p) => COMPONENTS[p.component].formula ?? '').join('+') : (x.component && COMPONENTS[x.component as keyof typeof COMPONENTS]?.formula) || '';
/** The colour of the crystals on the bottom: of the substance with most of them, as its shelf picture is drawn. */
function crystalTintOf(mix: { readonly solutes: readonly { readonly component: string; readonly crystals: number }[] } | undefined): string | undefined {
  const most = mix?.solutes.filter((x) => x.crystals > 0).sort((a, b) => b.crystals - a.crystals)[0];
  const item = most && Object.values(SUBSTANCES).find((x) => x.component === most.component);
  return item ? BODY_COLOR[item.id] : undefined;
}
/** The shelf's picture of a substance: a bottle of a liquid or a powder, a block or a ball of a solid. */
const shelfPic = (x: SubstanceItem): string =>
  x.category.startsWith('liquid.')
    ? bottleSvg(liquidKindOf(x), formulaOf(x))
    : dissolves(x) || x.category === 'solid.salt'
      ? bottleSvg('salt', formulaOf(x), true)
      : x.bodyShape === 'ball'
        ? ballSvg(BODY_COLOR[x.id] ?? '#9aa1a8')
        : blockSvg(BODY_COLOR[x.id] ?? '#9aa1a8', formulaOf(x));

/**
 * A part of the page is shown only when it has something to show: no chart without a curve, no readouts of
 * the vessel's temperature or the "predict the minutes" card when nothing runs in time (a bench of springs
 * and weights), no "add during the experiment" on the bench, no "explain" before there is anything to explain.
 */
/** Does anything in this experiment run in time (heating, waiting, a current)? A measuring procedure does not. */
function timedExperiment(): boolean {
  return !preset?.guided || [...(presetGiven?.plan ?? []), ...plan].some((s) => s.kind === 'operation') || history.some((h) => h.result.final.time > h.result.initial.time);
}
function showOnlyWhatMatters() {
  const bench = !!preset?.bench;
  const timed = timedExperiment();
  const hide = (sel: string, h: boolean) => {
    const el = document.querySelector<HTMLElement>(sel);
    if (el && el.hidden !== h) el.hidden = h;
  };
  // Answered, the ready-made experiment is over: the knob and the readouts have nothing more to do.
  const over = !!preset && !plan.length && !!presetAnswer && presetAnswer !== 'computing' && !running;
  // (Nothing runs in time — a measuring procedure: no knob, no clock.)
  hide('.controls', bench || over || !timed);
  // No thermometer in the vessel: no temperatures under the scene either.
  const noThermo = !!preset && !needsThermometer(preset);
  hide('#r-water', noThermo);
  hide('#r-pot', noThermo);
  hide('.kitchen-head .weigh', bench);
  hide('.kitchen-head .speed', !timed);
  hide('#chart-box', points.sample.length < 2);
  hide('#energy', bench);
  // The prediction / goal card is put aside for now (it confused more than it helped).
  document.querySelector('#expect')?.closest<HTMLElement>('section.card')?.toggleAttribute('hidden', true);
  document.querySelector('#add')?.closest<HTMLElement>('section.card')?.toggleAttribute('hidden', bench);
  hide('.add-over', bench || (!preset && !tableSet) || !!assembly);
  // (A ready-made procedure keeps its action until it is answered.)
  hide('.action-over', bench || (!preset && !tableSet) || !!assembly || (!!preset?.guided && !presetDone()));
  hide('.edit-table', bench || !!preset || $('#setup').hidden || !!assembly || adding);
  scene.element.classList.toggle('editable', !bench && sandboxOpen() && !assembly && !adding);
  const somethingToExplain = stepsSoFar().some((x) => x.result.final.time > x.result.initial.time) || allReadings().length > 0;
  // (Not while an instrument is still on its way to its reading: that reading belongs in the explanation.)
  document.querySelector('#explain')?.closest<HTMLElement>('section.card')?.toggleAttribute('hidden', !somethingToExplain || instrumentBusy);
}

const finger = createFinger();
/**
 * Where to look next: the table empty — at the experiments (their list, or the shelf's strip when folded, or ☰ on a
 * phone; not in the sandbox); an experiment chosen and not begun — at its first step's button; done — at its
 * conclusion, then at «Пояснити».
 * Only in the lab, not on the site's other pages.
 */
/** The conclusion of a done experiment has been on the screen: the finger goes on from it to «Пояснити». */
let conclusionSeen = false;
function pointTheWay() {
  const lab = !onCatalog && !libraryTab && !onAbout;
  // (In the sandbox the table is built by hand: no finger.)
  if (lab && !preset && !tableSet && shelfTab === 'experiments') {
    const folded = store.get('shelf') === 'folded';
    // (On a phone the list is in the drawer: at ☰ while it is closed.)
    return finger.point(() => document.querySelector(phone() ? ($('#shelf').classList.contains('drawer-open') ? '#presets-list' : '#drawer-toggle') : folded ? '#shelf-open' : '#presets-list'));
  }
  if (lab && preset && !running && plan.length === planTotal && planTotal > 0) return finger.point(() => document.querySelector(phone() ? '.scene-go:not([hidden])' : '#quiz .guide button[data-plan]'));
  // The experiment done: first to its conclusion, and once that is in sight, on to «Пояснити» (till it is asked).
  const done = lab && !!preset && !running && !instrumentBusy && planTotal > 0 && !plan.length;
  if (!done) conclusionSeen = false;
  if (done && !$('#report').innerHTML)
    return finger.point(() => {
      const q = $('#quiz').getBoundingClientRect();
      if (!conclusionSeen && q.height && q.top < window.innerHeight * 0.8 && q.bottom > 0) conclusionSeen = true;
      return document.querySelector(conclusionSeen ? '#explain' : '#quiz');
    });
  finger.point(null);
}

function render() {
  const u = t();
  // Nothing on the table yet: no step, no instruments, no readings — only the choice.
  document.body.classList.toggle('table-bare', !preset && !tableSet);
  pointTheWay();
  // (When the buttons below are drawn.)
  queueMicrotask(renderGo);
  queueMicrotask(renderLive);
  $('#exp-title').classList.toggle('to-list', !!presetGiven);
  renderVary();
  document.documentElement.lang = locale;
  document.title = pageTitle();
  // The step is done (no run, no instrument moving): the bubble folded for it opens again, with what came out.
  if (foldedForStep && !running && !instrumentBusy) {
    foldedForStep = false;
    scene.fold(false);
  }
  $('#rotate-title').textContent = tl(locale, 'main-rotate-title');
  $('#rotate-text').textContent = tl(locale, 'main-rotate-text');
  $('#rotate-go').textContent = tl(locale, 'main-rotate-go');
  $('#title').textContent = u.title;
  $('#language').setAttribute('aria-label', u.language);
  $('#language').title = u.language;
  // A ready-made experiment is named: «2. Дослід: Як розтягується пружина?»
  $('#exp-title').textContent = preset ? `${u.experiment}: ${tr(preset.title, locale)}` : u.experiment;
  $('#top-exp').textContent = preset ? tr(preset.title, locale) : '';
  $('#to-kitchen').title = tl(locale, 'main-to-kitchen');
  $('#to-kitchen').setAttribute('aria-label', tl(locale, 'main-to-kitchen'));
  // The running experiment's page of the lab notebook, from its title.
  const sheetBtn = $<HTMLButtonElement>('#exp-sheet');
  sheetBtn.hidden = !preset;
  sheetBtn.title = u.presetMore;
  sheetBtn.setAttribute('aria-label', u.presetMore);
  renderSite();
  $('#explain').textContent = u.explain;
  $('#explain-hint').textContent = u.explainHint;
  $('#footer').textContent = u.footer;
  renderSide();

  // On the bench the vessel is not what the experiment is about: what stands on the table is named instead.
  $('#setup-line').textContent = preset?.bench && preset.bench !== 'balance' ? tr(preset.benchSetup ?? BENCH_SETUP[preset.bench], locale) : preset?.bench === 'balance' ? `${tr(BENCH_SETUP.balance, locale)}; ${labSubject(params, locale, session.state)}` : labSubject(params, locale, session.state);
  showOnlyWhatMatters();
  const sub = substance();
  const b = sample();
  const C = (k: number | undefined) => (k === undefined ? '—' : formatQuantity(k, 'K', { locale, level: 'school' }));
  const stateText = (() => {
    if (!b) return '—';
    const parts: string[] = [];
    const s = b.state.solidFraction ?? 0;
    const mix = b.state.mixture;
    if (mix && mix.water > 1e-9) parts.push(s >= 1 ? (sub.solidName ? tr(sub.solidName, locale) : tl(locale, 'main-solid')).toLowerCase() : s > 0 ? u.solidShare(Math.round(s * 100)) : u.liquid);
    else if (!mix) parts.push(s >= 1 ? (sub.solidName ? tr(sub.solidName, locale) : tl(locale, 'main-solid')).toLowerCase() : s > 0 ? u.solidShare(Math.round(s * 100)) : u.liquid);
    if (mix && s < 1 && mix.water - mix.ice > 1e-9) parts.push(...solutionLines(mix, b.state.temperature));
    for (const e of Object.values(session.state.entities)) {
      if (!isThermalBody(e) || !e.id.startsWith(`${SAMPLE_ID}+`) || !e.label) continue;
      // A block (no melting in the lab): its temperature; a piece of ice: how much of it is still solid.
      if (!('phase' in e.params && e.params.phase)) parts.push(`${tr(e.label, locale)}: ${C(e.state.temperature)}`);
      else parts.push(u.addedState(tr(e.label, locale), Math.round((e.state.solidFraction ?? 0) * 100)));
    }
    const lost = (b.state.boiledOff ?? 0) + (b.state.evaporated ?? 0);
    if (lost > 1e-4) parts.push(u.boiledOff(formatQuantity(lost, 'kg', { locale, level: 'school' })));
    // Gases of electrolysis so far (Faraday's law from the charge that passed).
    const supplyNow = Object.values(session.state.entities).find(isSupply);
    // What the cell made so far (counted at each electrode — and at a metal piece in the liquid).
    const made = supplyNow?.state.made ?? {};
    const gasMoles = (c: string) => Object.entries(made).reduce((a, [k, n]) => (k === c || k.endsWith(`|${c}`) ? a + n : a), 0);
    const gasList = (['hydrogen', 'chlorine', 'oxygen'] as const)
      .map((c) => ({ c, v: (gasMoles(c) * GAS_CONSTANT.value * celsius(params.roomTemp)) / STANDARD_ATMOSPHERE.value }))
      .filter((x) => x.v > 5e-8);
    if (gasList.length) parts.push(u.gases(gasList.map((x) => `${formatQuantity(x.v * 1e6, 'mL', { locale, level: 'school' })} ${tr(form(COMPONENTS[x.c].name, 'genitive'), locale).toLowerCase()}`).join(tl(locale, 'main-and'))));
    return parts.join(', ');
  })();
  $('#r-time').innerHTML = `<span>${u.time}</span><strong>${formatDuration(Math.floor(session.state.time), locale)}</strong>`;
  $('#r-water').innerHTML = `<span>${tr(b?.state.mixture && b.label ? b.label : sub.name, locale)}</span><strong>${C(b?.state.temperature)}</strong><small>${stateText}</small>`;
  $('#r-pot').innerHTML = `<span>${u.potTemp}</span><strong>${C(temperature(LAB_VESSEL_ID))}</strong>`;
  const sup = Object.values(session.state.entities).find(isSupply);
  if (params.supply && sup) {
    const I = sup.state.current;
    const U = sup.state.current > 0 ? sup.state.decomposition + I * ((sup.state.resistance ?? 0) + sup.params.internalResistance) : sup.params.voltage;
    const flat = sup.params.capacity !== undefined && sup.state.charge >= sup.params.capacity;
    const R = sup.state.resistance === null ? '' : formatQuantity(sup.state.resistance, 'Ω', { locale, level: 'school' });
    $('#r-power').innerHTML = `<span>${u.current}</span><strong>${I > 1e-4 ? formatQuantity(I, 'A', { locale, level: 'school' }) : flat ? u.batteryFlat : u.noCurrent}</strong><small>${u.supplyDetails(formatQuantity(U, 'V', { locale, level: 'school' }), R)}</small>`;
  } else if (params.heater) {
    const src = session.state.entities[entityId(LAB_HEATER_ID)];
    const pw = src && (isHeater(src) || isBurner(src)) && src.params.on ? src.params.power : 0;
    const thermo = Object.values(session.state.entities).find((e) => e.kind === 'thermal.thermostat') as { state: { heating: boolean } } | undefined;
    const blocked = thermo && !thermo.state.heating;
    $('#r-power').innerHTML = `<span>${u.power}</span><strong>${pw > 0 && !blocked ? formatQuantity(pw, 'W', { locale, level: 'school' }) : u.off}</strong>${thermo ? `<small>${tl(locale, 'main-thermostat')}</small>` : ''}`;
  } else {
    const around = params.cooler ? params.cooler.setpoint : params.roomTemp;
    const name = params.cooler ? tr(COOLERS[params.cooler.id].name, locale) : u.justRoom;
    $('#r-power').innerHTML = `<span>${u.surroundings}</span><strong>${C(celsius(around))}</strong><small>${name}</small>`;
  }

  const startBtn = $<HTMLButtonElement>('#start');
  startBtn.textContent = running ? u.pause : finished || history.length ? u.continueStep : u.start;
  // A guided procedure is led by its steps, not by "Start" — until it is answered: then it may go on.
  startBtn.hidden = !!preset?.guided && !presetDone();
  // Answered, it may go on — once there is something to go on with (a thing put in, another action); till then it waits.
  const idleStart = presetDone() && !goOnReady() && !running;
  startBtn.disabled = idleStart;
  startBtn.title = idleStart ? u.startNeedsSomething : '';
  $<HTMLButtonElement>('#reset').textContent = u.reset;
  $<HTMLButtonElement>('#weigh').textContent = u.weigh.button;
  $<HTMLButtonElement>('#read-level').textContent = u.measure.level;
  renderSound();
  renderMusic();
  renderTheme();
  renderVoice();
  signedLabel(newsButton, u.byTheWay.button);
  signedLabel(addOverButton, `➕ ${u.choose.add}`);
  signedLabel(actionOverButton, u.choose.actionButton);
  actionOverButton.title = u.action;
  editButton.textContent = !preset && !tableSet ? `🛠 ${u.choose.build}` : `✎ ${u.choose.change}`;
  addOverButton.title = u.choose.open;
  $('#chart-toggle').textContent = chartOpen ? u.chartHide : u.chartShow;
  const scaleSel = $<HTMLSelectElement>('#scale');
  scaleSel.setAttribute('aria-label', u.weigh.scales);
  const scaleOpts = MASS_SCALE_IDS.map((id) => `<option value="${id}"${id === scale ? ' selected' : ''}>${tr(SCALES[id].name, locale)}</option>`).join('');
  if (scaleSel.dataset['html'] !== scaleOpts) {
    scaleSel.innerHTML = scaleOpts;
    scaleSel.dataset['html'] = scaleOpts;
  }
  $('#console-toggle').title = tl(locale, 'main-console');
  $('#console-grip').setAttribute('aria-label', tl(locale, 'main-console-resize'));
  $('#lbl-speed').textContent = u.speed;

  // Knob, switch or nothing (cooling has no knob: the cooler holds its setpoint).
  const h = heaterItem();
  const turns = knobTurns();
  $('#knob-wrap').hidden = turns === 'supply' ? false : !h || h.spec.control !== 'knob';
  $('#switch-wrap').hidden = turns === 'supply' || !h || h.spec.control !== 'switch';
  const on = (params.heater?.knob ?? 0) > 0;
  $<HTMLButtonElement>('#switch').textContent = on ? `⏻ ${u.on}` : `⏻ ${u.off}`;
  $('#switch').classList.toggle('is-on', on);
  if (turns === 'supply') {
    const sp = SUPPLIES[params.supply!.id].spec.voltage;
    knob.setDisabled(finished);
    knob.value = params.supply!.knob;
    knob.setLabels({ min: u.min, max: u.max, off: u.off }, Array.from({ length: 7 }, (_, i) => String(Math.round(sp.min + (i * (sp.max - sp.min)) / 6))));
    knob.element.setAttribute('aria-label', tl(locale, 'main-voltage'));
  } else if (h && params.heater) {
    knob.setDisabled(finished);
    knob.value = params.heater.knob;
    knob.setLabels({ min: u.min, max: u.max, off: u.off }, h.spec.minFraction > 0 ? ['0', u.min, '', '', u.max] : ['0', '1', '2', '3', '4', '5', '6']);
    knob.element.setAttribute('aria-label', u.power);
  }

  // Something goes on again: back from looking at an earlier row.
  if (running) lookingAt = null;
  // (The snapshot first: the protocol offers the row as soon as its end is kept.)
  const live = sceneView();
  const row = liveRowKey();
  if (row) snapshots.set(row, live);
  renderProtocol();
  const view = (lookingAt && snapshots.get(lookingAt)) || live;
  scene.render(view);
  // While a current flows (electrolysis, heating by current), the power supply hums; quiet once it stops.
  const flowing = running && !lookingAt && view.current && view.current.amps > 0 ? view.current.amps : 0;
  if (flowing) hum(0.3 + flowing / 2);
  else if (humFlowing) hum(0);
  humFlowing = flowing > 0;
  renderLookBack();
  // A new line of the Professor: he burbles it (the same line again stays quiet).
  // Lines that change several times in a moment (the board filling up): only the last one is spoken.
  if (view.professor.says !== lastSaid) {
    hush();
    window.clearTimeout(sayTimer);
    // A long line is read page by page: now its first page, the rest as the bubble's pages are turned.
    const line = scene.page;
    // A catch sprung: first he giggles, then says it.
    const laugh = view.professor.act === 'giggle';
    if (line && !scene.reading && !lookingAt)
      sayTimer = window.setTimeout(() => {
        // (The giggle goes with its animation: a sound of the scene, there whatever the voice; 🔇 alone silences it.)
        const g = laugh ? giggle() : 0;
        if (g) scene.talk(g);
        if (isOn('speaker')) sayTimer = window.setTimeout(() => scene.talk(babble(line, currentVoice(), locale)), g ? g * 1000 + 150 : 0);
      }, 140);
  }
  lastSaid = view.professor.says;
  if (!renderGuide()) {
    const q = quizNow();
    // The experiment is over (nothing left in its plan, no question on screen): offer a new one.
    if (!q && finished && !plan.length && !running) setHtml('#quiz', `<div class="renew-bar">${renewButton()}</div>`);
    else renderQuiz(q);
  }

  // Messages: impossibility before the start, headline after, warnings.
  const msg: string[] = [];
  const offer: string[] = [];
  const fixButtons = () =>
    Array.isArray(fixes) ? fixes.map((f, i) => `<button type="button" data-fix="${i}">${tr(f.label, locale)}</button>`).join('') : `<span class="muted small">${u.computing}</span>`;
  if (headline) {
    msg.push(renderHtml(headline()));
    // A guided procedure answers in its own panel under the scene; once is enough.
    if (presetAnswer && !preset?.guided) {
      msg.push(
        presetAnswer === 'computing'
          ? `<div class="answer"><h4>${u.answerTitle}</h4><p class="muted">${u.answerComputing}</p></div>`
          : `<div class="answer"><h4>${u.answerTitle}</h4>${preset ? `<p class="q">${tr(preset.question, locale)}</p>` : ''}<p>${answerLines(tr(presetAnswer.text, locale)).join('<br>')}</p>${whyHtml()}${predictionVerdict() ? `<p class="verdict">${predictionVerdict()}</p>` : ''}</div>`,
      );
    }
    // A ready-made experiment goes on along its plan.
    if (plan.length && !preset?.guided) offer.push(`<div class="offer plan"><p>${u.planNext(planLabel(plan))}</p><div class="fixes"><button type="button" class="primary" data-plan="1">▶ ${planLabel(plan)}</button></div></div>`);
    // The goal was not reached: offer what would reach it — the experiment continues from where it is.
    if (fixes === 'computing' || fixes.length) offer.push(`<div class="offer"><p>${doneRecord?.status.kind === 'stalls' || doneRecord?.status.kind === 'vessel-fails' ? u.offerAfterStall : u.offerAfterImpossible}</p><div class="fixes">${fixButtons()}</div></div>`);
  } else {
    // A flat line on the chart is not "nothing happens": say what is going on and how far it got.
    const phase = phaseNote();
    if (phase) msg.push(`<div class="phase"><p>${phase.text}</p><div class="progress"><span style="--p:${phase.pct}%"></span></div></div>`);
    for (const w of warnings) msg.push(`<p>⚠ ${tr(w, locale)}</p>`);
    // Between the steps of a guided procedure the setup only waits for the next one (a crucible on the table before the furnace).
    const impossible = waitingForPlan() ? undefined : labImpossibility(stepP);
    if (impossible) {
      // No point going on as it is: say why, offer to stop or to change the conditions.
      const stop = running || stepElapsed() > 0 ? `<button type="button" class="stop" data-stop="1">${u.offerStop}</button>` : '';
      offer.push(`<div class="offer"><p>⚠ ${tr(impossible, locale)}</p><p>${u.offerTitle}</p><div class="fixes">${fixButtons()}${stop}</div></div>`);
    }
    for (const c of labCautions(params)) msg.push(`<p>⚠ ${tr(c, locale)}</p>`);
  }
  setHtml('#messages', msg.join(''));
  // Buttons must not be rebuilt every frame, or a click may land on a replaced element.
  setHtml('#offer', offer.join(''));

  // Energy.
  const split = energySplit(initialState, session.state);
  const E = (j: number) => formatQuantity(j, 'J', { locale, level: 'school' });
  const sup0 = sup ? initialState.entities[sup.id] : undefined;
  if (sup && sup0 && isSupply(sup0) && sup.state.delivered - sup0.state.delivered > 1) {
    // A current: the source's energy goes into Joule heat, chemistry (gases) and its own warming.
    const total = sup.state.delivered - sup0.state.delivered;
    const chem = sup.state.chemical - sup0.state.chemical;
    const inside = sup.state.internal - sup0.state.internal;
    const rows = [
      [total - chem - inside, u.supplyHeat],
      [chem, u.supplyChemistry],
      [inside, u.supplyInside],
    ]
      .filter(([j]) => (j as number) > 1)
      .map(([j, what]) => `<li><span class="bar" style="--w:${((100 * (j as number)) / total).toFixed(1)}%"></span><b>${((100 * (j as number)) / total).toFixed(0)} %</b> ${what} <small>(${E(j as number)})</small></li>`);
    $('#energy').innerHTML = `<h3>${u.energyTitle}</h3><p>${u.supplyEnergy(E(total))}</p><ul class="shares">${rows.join('')}</ul>`;
  } else if (split.produced > 0) {
    const label = (id: string) => entityLabel(session.state, id, locale);
    const rows = split.shares
      .filter((s) => Math.abs(s.energy) > 1)
      .map((s) => {
        const pct = (100 * s.energy) / split.produced;
        const what = s.role === 'room' ? u.shareRoom : s.role === 'vapour' ? u.shareVapour : s.role === 'source' ? u.shareSource(label(s.entity)) : u.shareBody(label(s.entity));
        return `<li><span class="bar" style="--w:${Math.max(0, pct).toFixed(1)}%"></span><b>${pct.toFixed(0)} %</b> ${what} <small>(${E(s.energy)})</small></li>`;
      });
    $('#energy').innerHTML = `<h3>${u.energyTitle}</h3><p>${u.produced(E(split.produced))}</p><ul class="shares">${rows.join('')}</ul>`;
  } else {
    const gave = -(split.shares.find((s) => s.entity === SAMPLE_ID)?.energy ?? 0);
    $('#energy').innerHTML = gave > 1 ? `<h3>${u.energyTitle}</h3><p>${tl(locale, 'main-heat-given', { gave: E(gave) })}</p>` : '';
  }

  // Chart with the phase temperatures of this substance.
  // Only the temperatures that matter for this action, so the interesting part is not squeezed.
  const markers: { v: number; label: string }[] = [];
  const op = OPERATIONS[params.action];
  const heating = op.direction === 'heating';
  if (sub.freezing && op.markers.includes('freezing') && (!heating || params.startTemp <= sub.freezing.point.value)) markers.push({ v: sub.freezing.point.value, label: `${u.meltLine} ${temperatureText(sub.freezing.point.value, locale)}` });
  if (sub.boiling && op.markers.includes('boiling')) markers.push({ v: sub.boiling.point.value, label: `${u.boilLine} ${temperatureText(sub.boiling.point.value, locale)}` });
  if (!sub.boiling && sub.decomposes && op.markers.includes('smoke')) markers.push({ v: sub.decomposes.value, label: `${tl(locale, 'main-smoke')} ${temperatureText(sub.decomposes.value, locale)}` });
  if (params.target !== undefined && op.target) markers.push({ v: params.target, label: `${u.targetLine} ${temperatureText(params.target, locale)}` });
  const sampleName = tr(b?.state.mixture && b.label ? b.label : sub.name, locale);
  $('#legend').innerHTML = [['water', sampleName], ['pot', u.potTemp], ...(h?.spec.method === 'contact' ? [['source', tr(h.name, locale)]] : [])]
    .map(([c, n]) => `<span class="key ${c}">${n}</span>`)
    .join('');
  chart.render(
    [
      { name: sampleName, className: 'water', points: points.sample },
      { name: u.potTemp, className: 'pot', points: points.vessel },
      { name: h ? tr(h.name, locale) : '', className: 'source', points: points.source },
    ],
    u.chartTime,
    markers,
  );
}

// ---------- protocol (right panel) ----------
function renderProtocol() {
  const u = t();
  const D = (s: number) => formatDuration(s, locale);
  const place = (p: LabParams) =>
    p.supply ? `${tr(SUPPLIES[p.supply.id].name, locale)}, ${formatQuantity(supplyVoltage(SUPPLIES[p.supply.id], p.supply.knob), 'V', { locale, level: 'school' })}` : p.heater ? tr(HEATERS[p.heater.id].name, locale) : p.cooler ? `${tr(COOLERS[p.cooler.id].name, locale)}, ${temperatureText(p.cooler.setpoint, locale)}` : u.justRoom;
  // When the steps differ only in the lid (the lid experiment), each row says which one it was.
  const lids = new Set([...history.map((h) => !!h.params.lid), !!params.lid]);
  const lidNote = (p: LabParams) => (lids.size > 1 ? (p.lid ? u.withLid : u.withoutLid) : '');
  const what = (p: LabParams) =>
    `${tr(OPERATIONS[p.action].label, locale).replace('…', '')}${lidNote(p)}${p.target !== undefined && OPERATIONS[p.action].target ? ` ${temperatureText(p.target, locale)}` : ''}${p.duration !== undefined && OPERATIONS[p.action].duration ? `, ${p.duration} ${tl(locale, 'unit-sym-min')}` : ''}`;
  const adds = (a: readonly Added[]) => a.map((x) => `<span class="added">${u.added(tr(x.what, locale).toLowerCase(), formatQuantity(x.mass, 'kg', { locale, level: 'school' }))}</span>`).join('');
  const outcome = (st: LabStatus, r: ExperimentResult<LabCommand>, p: LabParams) =>
    st.kind === 'reached' && OPERATIONS[p.action].duration ? `✓ ${D(st.at)}` : st.kind === 'reached' ? u.stepReached(D(st.at)) : st.kind === 'will-reach' ? u.stepStopped(D(r.final.time - r.initial.time)) : u.stepFailed;
  // Weighings before the step ran, and after it (in the pause before the next one).
  const weighed = (log: ExperimentResult<LabCommand>['log'], start: number, before: boolean, step: number) =>
    readingsOf(log)
      .map((w, i) => ({ ...w, look: lookAttr(`m:${step}:${i}`) }))
      .filter((w) => (w.time <= start + 1e-9) === before)
      .map(({ command: c, record: r, look }) => {
        const text =
          c.type === 'lab.weigh' ? u.weigh.row(formatReading(c.scale, r.value, locale))
          : c.type === 'lab.read-level' ? u.measure.rowLevel(formatMeasured('volume', r.value, r.inputs?.['division'] ?? 1e-6, locale))
          : c.type === 'lab.hang' ? u.measure.rowHang(formatMeasured('force', r.value, 0.1, locale), c.into)
          : c.type === 'lab.ohm' ? `Ω ${formatMeasured('resistance', r.value, r.inputs?.['division'] ?? 0.01, locale)} (${temperatureText(r.inputs?.['temperature'] ?? 20, locale)})`
          : '';
        return `<span class="weighed"${look}>${text}</span>`;
      })
      .join('');
  const timed = timedExperiment();
  const rows = history.map((h, i) => {
    // A run of a measuring procedure (before «почати знову»): what was put in and measured.
    if (!timed) return `<li class="done"><span class="what">${u.measuring}</span>${adds(h.adds)}${weighed(h.result.log, h.result.initial.time, true, i)}</li>`;
    const ok = h.status.kind === 'reached' || h.status.kind === 'will-reach';
    const t0 = h.result.initial.time;
    const ran = h.result.final.time > t0;
    return `<li class="${ok ? 'done' : 'failed'}"${lookAttr(`s:${i}`)}><span class="what">${what(h.params)}</span><span class="where">${place(h.params)}</span>${adds(h.adds)}${weighed(h.result.log, t0, true, i)}<span class="outcome">${outcome(h.status, h.result, h.params)}</span>${ran ? weighed(h.result.log, t0, false, i) : ''}</li>`;
  });
  const curLog = session.result().log;
  // A measuring procedure on the bench: the protocol is its measurements, each with what it showed.
  if (preset?.bench) {
    const done = curLog.filter((e) => e.ok && readingsOf([e]).length).map((e, i) => {
      const c = e.command as LabCommand;
      const r = readingsOf([e])[0]!.record;
      const label = 'type' in c && c.type in BENCH_TEXT ? tr(BENCH_TEXT[c.type as keyof typeof BENCH_TEXT](c as never).plan, locale) : c.type === 'lab.hang' ? (c.into === 'air' ? u.measure.hangAir : u.measure.hangLiquid) : u.measure.level;
      // (The black box's milliammeter: milliamperes to a tenth.)
      // (A body in a liquid: the times at the marks.)
      // (Induction: the milliammeter's signed milliamperes.)
      // (The electromagnet: the ammeter and the compass.)
      // (Pascal's device: the water poured and the manometer.)
      // (The pistons' two diameters.)
      // (The U-tube with oil: both columns.)
      // (Two dynamometers: both readings.)
      // (The method of rows: millimetres.)
      // (A ball's bounce: whole centimetres.)
      // (An experiment module's own words for the step.)
      const modShown = experimentOf(c.type)?.shown(c as never, readingsOf([e]).map((x) => x.record), locale) ?? null;
      const shown = modShown ?? readingText(r, locale);
      return `<li class="done"${lookAttr(`m:${history.length}:${i}`)}><span class="what">${lowerFirst(label).replace(/^./, (x) => x.toUpperCase())}</span><span class="outcome">${shown}</span></li>`;
    });
    const next = plan.map((s) => `<li class="planned"><span class="what">${s.kind === 'bench' ? tr(BENCH_TEXT[s.command.type](s.command).button, locale) : s.kind === 'level' ? u.measure.level : s.kind === 'hang' ? (s.into === 'air' ? u.measure.hangAir : u.measure.hangLiquid) : ''}</span></li>`);
    $('#protocol-title').textContent = u.protocolTitle;
    $('#protocol').innerHTML = [...done, ...next].join('');
    $('#protocol-hint').textContent = snapshots.size && !instrumentBusy ? u.lookBackHint : '';
    // (Recording a bench procedure is not supported yet.)
    const save = document.querySelector<HTMLButtonElement>('.rec-save-btn');
    if (save) save.disabled = true;
    return;
  }
  const now = doneRecord ? outcome(doneRecord.status, doneRecord.result, doneRecord.params) : running || stepElapsed() > 0 ? u.stepRunning(formatDuration(Math.floor(stepElapsed()), locale)) : u.stepWaiting;
  const cur = history.length;
  // A measuring procedure (nothing runs in time): one row of what was measured, not a step waiting for its start.
  // A guided procedure before its operation has begun: the operation is in the plan below, in its place —
  // here only what was already put in or measured (nothing yet — no row), not the same step a second time.
  const ahead = !!preset?.guided && timed && !running && stepElapsed() === 0 && !doneRecord && plan.some((s) => s.kind === 'operation');
  const doneHere = stepAdds.length > 0 || readingsOf(curLog).length > 0;
  if (ahead) {
    if (doneHere) rows.push(`<li class="done"><span class="what">${u.measuring}</span>${adds(stepAdds)}${weighed(curLog, initialState.time, true, cur)}</li>`);
  } else rows.push(
    timed
      ? `<li class="current"${finished ? lookAttr(`s:${cur}`) : ''}><span class="what">${what(stepP)}</span><span class="where">${place(stepP)}</span>${adds(stepAdds)}${weighed(curLog, initialState.time, true, cur)}<span class="outcome">${now}</span>${weighed(curLog, initialState.time, false, cur)}${adds(pendingAdds)}</li>`
      : `<li class="${plan.length ? 'current' : 'done'}"><span class="what">${u.measuring}</span>${adds(stepAdds)}${weighed(curLog, initialState.time, true, cur)}${weighed(curLog, initialState.time, false, cur)}${adds(pendingAdds)}</li>`,
  );
  const { shown, hidden } = unspoiled(plan);
  for (const s of shown) rows.push(`<li class="planned"><span class="what">${planStepLabel(s)}</span></li>`);
  if (hidden) rows.push(`<li class="planned more"><span class="what">${u.moreSteps(hidden)}</span></li>`);
  $('#protocol-title').textContent = u.protocolTitle;
  $('#protocol').innerHTML = rows.join('');
  $('#protocol-hint').textContent = replaying ? u.rec.replaying(replaying.rec.name, replaying.index + 1, replaying.rec.steps.length) : preset?.guided && !presetDone() ? (snapshots.size && !running ? u.lookBackHint : '') : [snapshots.size && !running ? u.lookBackHint : '', finished ? u.protocolNext : u.protocolHint].filter(Boolean).join(' ');
  // The save button follows the experiment; the list is rebuilt only on its own events.
  const saveBtn = document.querySelector<HTMLButtonElement>('.rec-save-btn');
  if (saveBtn) saveBtn.disabled = !history.length && stepElapsed() <= 0 && !doneRecord;
}

/** The steps to come that may be shown before a prediction is answered (experiment-sheet.ts). */
function unspoiled(steps: readonly ProtocolStep[], p: Preset | null = preset): { shown: readonly ProtocolStep[]; hidden: number } {
  return unspoiledSteps(steps, !!p && predictsFirst(p) && (p !== preset || presetAnswer === null));
}
const planStepLabel = (s: ProtocolStep) => planStepLabelIn(s, locale);
/** A row of the protocol that can be looked back at: its key, and marked when it is on the scene now. Only in a pause or at the end — not while the experiment runs or an instrument is moving. */
function lookAttr(key: string): string {
  return snapshots.has(key) && !running && !instrumentBusy ? ` data-look="${key}"${lookingAt === key ? ' data-looking="1"' : ''}` : '';
}
/** Over the scene while an earlier row is looked at: which one, and the way back. */
function renderLookBack() {
  const bar = $('#look-back');
  const row = lookingAt ? document.querySelector<HTMLElement>(`#protocol [data-look="${lookingAt}"]`) : null;
  bar.hidden = !row;
  if (!row) return;
  const what = (row.querySelector('.what')?.textContent ?? row.textContent ?? '').trim();
  setHtml('#look-back', `<span>👁 ${t().lookBack(what)}</span><button type="button" data-look-return="1">${t().lookBackReturn}</button>`);
}
$('#protocol').addEventListener('click', (e) => {
  const row = (e.target as HTMLElement).closest<HTMLElement>('[data-look]');
  if (!row || running || instrumentBusy) return;
  // The same row again: back to the experiment as it is now.
  const key = row.dataset['look']!;
  lookingAt = lookingAt === key ? null : key;
  // The table back in front: it is the instruments one comes to look at (on a phone, scrolled to: the scene fills the screen).
  if (lookingAt) scene.read(false);
  if (lookingAt && phone()) return toGame(() => {}, false);
  render();
});
$('#look-back').addEventListener('click', (e) => {
  if (!(e.target as HTMLElement).closest('[data-look-return]')) return;
  lookingAt = null;
  render();
});

// ---------- choosing over the table ----------
/**
 * Setting the table up thing by thing: the action, its device, the vessel, its material, the substance
 * are offered in a row over the table; each chosen one flies down to its place. Under way, only the action
 * and the device (the vessel and its contents stay). What is being chosen is not drawn until it lands.
 * Afterwards «✎ Змінити» (or a click on the device or the vessel) changes one of them.
 */
const stage = scene.element.querySelector<HTMLElement>('.scene-stage')!;
const chooser = createChooser(stage, () => ({ prev: t().choose.prev, next: t().choose.next, close: t().choose.close, up: t().choose.up, down: t().choose.down }));
/** Where each stage's choice stands on the table (the action and "what to change" stand nowhere). */
const TARGET: Partial<Record<AssemblyStage, 'device' | 'vessel' | 'liquid'>> = { device: 'device', vessel: 'vessel', substance: 'liquid' };

/** The picture over the table: the device as it is drawn on the table, an empty vessel, a bottle or a block. */
function choicePic(c: Choice): string {
  if ('device' in c.look) {
    if (c.look.device === 'none') return `<span class="dev-pic">${icon(c.look.icon, 'ic huge')}</span>`;
    const shape = (vesselItem().look ?? 'pot') as VesselShape;
    const g = vesselGeom(shape, baseFor(c.look.device, shape));
    // (Without the ids: those belong to the drawing on the table.)
    return `<svg data-fit viewBox="0 0 ${W} ${H}" aria-hidden="true"><g>${deviceSvg(c.look.device, g).replace(/ id="[^"]*"/g, '')}</g></svg>`;
  }
  if ('vessel' in c.look) return vesselPreview(c.look.vessel, c.look.material, liquidKindOf(substance()), 0);
  if ('action' in c.look) return `<span class="dev-pic">${icon(OPERATIONS[c.look.action].icon, 'ic huge')}</span>`;
  return shelfPic(c.look.substance);
}

/** The actions (under way — only those that can be done with what is in the vessel). */
function actionChoices(): Choice[] {
  const started = experimentStarted();
  const sub = substance();
  return LAB_ACTIONS.filter((a) => !started || (OPERATIONS[a].accepts?.(sub) ?? true)).map((a) => ({ key: a, name: OPERATIONS[a].label, look: { action: a }, selected: a === params.action, pick: () => setAction(a) }));
}
const flat = (gs: readonly ChoiceGroup[]) => gs.flatMap((g) => g.items);
function choicesFor(at: Exclude<AssemblyStage, 'what'>): { title: string; choices: Choice[] } {
  const u = t();
  if (at === 'action') return { title: u.action, choices: actionChoices() };
  if (at === 'device') {
    const d = deviceChoices();
    return { title: d.title, choices: flat(d.groups) };
  }
  if (at === 'vessel') return { title: u.vessel, choices: flat(vesselChoices()) };
  return { title: u.substance, choices: flat(substanceChoices()).filter((x) => x.sample) };
}

/**
 * Start choosing over the table: from the action (a new setup), or from the stage after it. `edit` — one
 * thing is changed on a set table: only it (and what follows from it: an action brings its device, a vessel
 * its material) is chosen; the rest stays drawn.
 */
function startAssembly(from: AssemblyStage = 'action', edit = false) {
  adding = false;
  scene.read(false);
  const started = experimentStarted();
  const all: AssemblyStage[] = started ? ['action', 'device'] : ['action', 'device', 'vessel', 'substance'];
  const follow: Partial<Record<AssemblyStage, AssemblyStage[]>> = { what: ['what'], action: ['action', 'device'] };
  const stages = edit ? (follow[from] ?? [from]) : all.slice(Math.max(0, all.indexOf(from)));
  assembly = { stages, at: 0, placed: new Set(edit || started ? ['device', 'vessel', 'liquid'] : []), edit };
  showAssembly();
}
function showAssembly() {
  const a = assembly;
  if (!a) return;
  const u = t();
  const at = a.stages[a.at]!;
  if (at === 'what') return showWhat();
  const { title, choices } = choicesFor(at);
  if (!choices.length) return nextAssembly();
  // What is being chosen leaves the table until the new one lands.
  const target = TARGET[at];
  if (target) a.placed.delete(target);
  render();
  const view: ChooserStage = {
    title,
    ...(a.stages.length > 1 ? { step: { at: a.at, of: a.stages.length } } : {}),
    start: Math.max(0, choices.findIndex((x) => x.selected)),
    cards: choices.map((x) => ({
      key: x.key,
      name: tr(x.name, locale),
      note: x.note,
      pic: choicePic(x),
      action: 'substance' in x.look ? (x.look.substance.category.startsWith('liquid.') ? u.choose.pour : u.choose.putIn) : at === 'action' ? '' : u.choose.put,
      variants: x.variants ? { labels: x.variants.labels, at: x.variants.at } : undefined,
    })),
  };
  chooser.show(view, (card, pic, variant) => void place(choices.find((x) => x.key === card.key)!, pic, at, variant), endAssembly);
}
/** "What to change?": the action, the device, the vessel, its material, the substance — each as it is now. */
function showWhat() {
  const u = t();
  const now = (at: Exclude<AssemblyStage, 'what'>): ChoiceCard | null => {
    const { title, choices } = choicesFor(at);
    const x = choices.find((c) => c.selected);
    // (Nothing to change it to — under way, a vessel with one material.)
    return x && choices.length > 1 ? { key: at, name: title, note: tr(x.name, locale), pic: choicePic(x), action: u.choose.change } : null;
  };
  const cards = (['action', 'device', 'vessel', 'substance'] as const).map(now).filter((c): c is ChoiceCard => !!c);
  render();
  chooser.show({ title: u.choose.what, start: 0, cards }, (card) => startAssembly(card.key as AssemblyStage, true), endAssembly);
}
/** The chosen thing is set on the table (still not drawn), flies to where it now stands, and shows. */
async function place(x: Choice, pic: HTMLElement, at: AssemblyStage, variant?: number) {
  if (variant !== undefined && x.variants) x.variants.choose(variant);
  else x.pick();
  if (!assembly) return;
  const target = TARGET[at];
  if (target) {
    await fly(stage, pic, scene.rectOf(target === 'device' ? 'device' : 'vessel'), target === 'liquid');
    if (!assembly) return;
    assembly.placed.add(target);
  }
  render();
  nextAssembly();
}
function nextAssembly() {
  if (!assembly) return;
  assembly.at++;
  if (assembly.at >= assembly.stages.length) return endAssembly();
  showAssembly();
}
/** Closed or done: everything chosen stands on the table. */
function endAssembly() {
  assembly = null;
  chooser.hide();
  render();
}
/** Set up the table (an empty one), or change something on it. */
const editButton = el('button', { type: 'button', className: 'news-button edit-table' });
editButton.onclick = () => (!preset && !tableSet ? startAssembly('action') : startAssembly('what', true));
scene.element.querySelector('.table-buttons')!.prepend(editButton);
/** In the sandbox the device and the vessel on the table can be clicked: changed over the table. */
const sandboxOpen = () => !$('#setup').hidden && !preset && tableSet;
// (The blackboard's layer lies over the whole drawing: the thing under the pointer is found by where it stands.)
const thingAt = (e: MouseEvent): 'device' | 'vessel' | null => {
  if (!scene.element.classList.contains('editable') || (e.target as Element).closest?.('button, .chooser, .bubble')) return null;
  const inside = (r: DOMRect | null) => !!r && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
  return inside(scene.rectOf('vessel')) ? 'vessel' : inside(scene.rectOf('device')) ? 'device' : null;
};
scene.element.addEventListener(
  'click',
  (e) => {
    const at = thingAt(e);
    if (!at) return;
    e.stopPropagation();
    startAssembly(at, true);
  },
  true,
);
scene.element.addEventListener('mousemove', (e) => {
  const at = thingAt(e);
  scene.element.dataset['over'] = at ?? '';
});
/** Something taken from the shelf directly: no row over the table any more. */
function closeChooser() {
  if (!assembly && !adding) return;
  assembly = null;
  adding = false;
  chooser.hide();
}

/** What can be put into the contents now, in a row over the table; the chosen one is dropped (or poured) in. */
function openAdding(error?: string) {
  assembly = null;
  adding = true;
  // (The dynamometer, if one hangs over the vessel, goes now: what is chosen is put into the vessel.)
  render();
  scene.read(false);
  const u = t();
  const addable = new Set(addableTo(session.state, commands).map((x) => x.id));
  const list = SUBSTANCE_FAMILIES.flatMap((f) => Object.values(SUBSTANCES).filter((x) => f.categories.includes(x.category) && addable.has(x.id)));
  const g = (x: number) => `${sig(x, 3, locale)} ${tl(locale, 'unit-sym-g')}`;
  // The one chosen in the "add" panel keeps its settings there; another comes with its usual ones.
  const portion = (id: SubstanceId) => (id === addSub ? { frozen: addFrozen, temp: addTemp, grams: addGrams } : addDefaults(id));
  chooser.show(
    {
      title: u.addTitle,
      start: Math.max(0, list.findIndex((x) => x.id === addSub)),
      ...(error ? { error } : {}),
      cards: list.map((x) => {
        const p = portion(x.id as SubstanceId);
        // Frozen — a piece of ice, not the bottle.
        const pic = p.frozen ? blockSvg('#dff1ff', formulaOf(x)) : shelfPic(x);
        return { key: x.id, name: tr(x.name, locale), note: `${g(p.grams)} · ${temperatureText(p.temp, locale)}${p.frozen ? ` · ${u.addFrozen}` : ''}`, pic, action: u.choose.add };
      }),
    },
    (card, pic) => void dropIn(card.key as SubstanceId, pic),
    () => {
      adding = false;
      render();
    },
  );
  render();
}
async function dropIn(id: SubstanceId, pic: HTMLElement) {
  if (id !== addSub) chooseAdd(id);
  const sub = SUBSTANCES[id];
  // A liquid or a powder is poured from its bottle; a block or ice is dropped in.
  const pour = !addFrozen && !(sub.category.startsWith('solid.') && !dissolves(sub));
  await fly(stage, pic, scene.rectOf('vessel'), pour);
  if (!adding) return;
  const error = addPortion(addSub, addGrams, addTemp, addFrozen);
  buildAdd();
  if (error) return openAdding(error);
  adding = false;
  chooser.hide();
  render();
}

// ---------- shelf (left panel) ----------
/** Which group is open in each shelf section (substances, devices, vessels, instruments) — by its label. */
const openFamilies: Record<string, string> = (() => {
  try {
    return JSON.parse(store.get('families') ?? '{}') as Record<string, string>;
  } catch {
    return {};
  }
})();
const openSections = new Set<string>((store.get('open') ?? 'action,substance,vessel,device,instruments,conditions').split(','));
let query = '';

function buildShelf() {
  const u = t();
  const root = $('#setup');
  const shelf = $('#shelf');
  const scroll = shelf.scrollTop;
  root.innerHTML = '';
  const rebuild = freshSetup;
  const matches = (name: LocalizedText) => !query || name.uk.toLowerCase().includes(query) || name.en.toLowerCase().includes(query);

  const section = (id: string, title: string, chosen: string, ...content: HTMLElement[]) => {
    const d = el('details', { className: 'shelf-section', open: openSections.has(id) || !!query });
    d.append(el('summary', {}, el('span', {}, title), el('span', { className: 'chosen' }, chosen)), ...content);
    d.addEventListener('toggle', () => {
      if (d.open) openSections.add(id);
      else openSections.delete(id);
      store.set('open', [...openSections].join(','));
    });
    root.append(d);
  };
  const chips = (options: readonly (readonly [string, string])[], selected: string, onPick: (v: string) => void) =>
    el(
      'div',
      { className: 'chips' },
      ...options.map(([v, label]) => {
        const b = el('button', { type: 'button', className: `chip${v === selected ? ' selected' : ''}` }, label);
        b.setAttribute('aria-pressed', String(v === selected));
        b.onclick = () => onPick(v);
        return b;
      }),
    );
  const number = (label: string, value: number, min: number, max: number, step: number, apply: (v: number) => void, after: () => void = rebuild) => {
    const f = unitInput(label, value, min, max, step, (v) => {
      apply(v);
      after();
    });
    return el('label', { className: 'mini-field' }, el('span', {}, f.label), f.input);
  };
  /** One selectable card with a picture; the "i" button opens the reference card. */
  const card = (o: { name: LocalizedText; note?: string | undefined; badge?: string; selected: boolean; pic: string; ref?: string; variants?: Choice['variants']; onPick: () => void }) => {
    const li = el('li', { className: 'card-li' });
    const b = el('button', { type: 'button', className: `card-item${o.selected ? ' selected' : ''}` });
    b.setAttribute('aria-pressed', String(o.selected));
    b.innerHTML = `<span class="card-pic">${o.pic}</span>`;
    b.append(el('span', { className: 'card-name' }, tr(o.name, locale)), ...(o.badge ? [el('span', { className: 'badge' }, o.badge)] : []), ...(o.note ? [el('span', { className: 'card-note' }, o.note)] : []));
    // Anything picked on the shelf (even what is already chosen) sets the table.
    b.onclick = () => {
      const was = tableSet;
      tableSet = true;
      closeChooser();
      o.onPick();
      if (!was) render();
    };
    li.append(b);
    // Its variants (sizes, models, strengths): turning them picks that one.
    if (o.variants && o.variants.labels.length > 1) {
      const v = o.variants;
      li.classList.add('has-variants');
      li.append(variantStepper(v, (i) => {
        tableSet = true;
        closeChooser();
        v.choose(i);
      }, { up: u.choose.up, down: u.choose.down }));
    }
    if (o.ref) {
      const info = el('button', { type: 'button', className: 'info', title: u.reference }, 'i');
      info.setAttribute('aria-label', `${u.reference}: ${tr(o.name, locale)}`);
      info.dataset['ref'] = o.ref;
      li.append(info);
    }
    return li;
  };
  const describe = (i: { description: Parameters<typeof textFor>[0]; safety?: Parameters<typeof textFor>[0]; modelNotes?: readonly LocalizedText[] }): HTMLElement[] => [
    el('p', {}, tr(textFor(i.description, level), locale)),
    ...(i.safety ? [el('p', { className: 'safety' }, `⚠ ${u.safety}: ${tr(textFor(i.safety, level), locale)}`)] : []),
  ];
  /** Cards in groups; the selected card's settings follow the cards. */
  /**
   * The substances: one family open at a time (the sample's, or the one opened last), the others
   * folded into a header with their count; inside, a carousel of cards two at a time. While searching,
   * every family with a match is open.
   */
  const familyShelf = (key: string, groups: readonly { label: string; cards: HTMLElement[] }[], detail?: HTMLElement[]) => {
    const out: HTMLElement[] = [];
    const shown = groups.filter((g) => g.cards.length);
    // Open: the group last opened here, else the one with the chosen card, else the first.
    if (openFamilies[key] !== '' && !shown.some((g) => g.label === openFamilies[key])) openFamilies[key] = shown.find((g) => g.cards.some((c) => c.querySelector('.selected')))?.label ?? shown[0]?.label ?? '';
    // What is said about the chosen item (its description, settings) comes right under its family — not after all the others.
    const home = shown.find((g) => g.cards.some((c) => c.querySelector('.selected')));
    const info = detail?.length ? el('div', { className: 'item-detail' }, ...detail) : null;
    for (const g of shown) {
      const open = query ? true : g.label === openFamilies[key];
      const head = el('button', { type: 'button', className: `family-head${open ? ' open' : ''}` }, el('span', {}, g.label), el('span', { className: 'family-count' }, String(g.cards.length)));
      head.setAttribute('aria-expanded', String(open));
      head.onclick = () => {
        openFamilies[key] = open && !query ? '' : g.label;
        store.set('families', JSON.stringify(openFamilies));
        buildShelf();
      };
      out.push(head);
      if (open) out.push(...carousel(g.cards, 2, Math.max(0, g.cards.findIndex((c) => c.querySelector('.selected')))));
      if (info && g === home) out.push(info);
    }
    if (info && !home) out.push(info);
    return out;
  };
  const cardGroups = (groups: readonly { label: string; cards: HTMLElement[] }[], detail?: HTMLElement[]) => {
    const out: HTMLElement[] = [];
    for (const g of groups) {
      if (!g.cards.length) continue;
      out.push(el('div', { className: 'group-label' }, g.label), el('ul', { className: 'cards' }, ...g.cards));
    }
    if (detail?.length) out.push(el('div', { className: 'item-detail' }, ...detail));
    return out;
  };
  const volume = (l: number) => (l < 1 ? `${Math.round(l * 1000)} ${u.ml}` : `${num(l)} ${u.liters}`);
  const num = (x: number) => sig(x, 4, locale);
  /** Once the experiment is under way, the vessel and its contents stay: only what fits them is offered. */
  const started = experimentStarted();
  const sub = substance();
  const v = vesselItem();
  const pick = pickParams;

  /**
   * A carousel: `perPage` items at a time, arrows and page dots; it opens on the page with item `start`.
   * Long lists stay short on screen — actions, and the substances of a family.
   */
  const carousel = (items: readonly HTMLElement[], perPage: number, start: number): HTMLElement[] => {
    const track = el('ul', { className: 'car-track' });
    track.style.setProperty('--per', String(perPage));
    track.append(...items);
    const prev = el('button', { type: 'button', className: 'car-btn' }, '‹');
    const next = el('button', { type: 'button', className: 'car-btn' }, '›');
    prev.setAttribute('aria-label', tl(locale, 'main-previous'));
    next.setAttribute('aria-label', tl(locale, 'main-next'));
    const pages = Math.ceil(items.length / perPage);
    const dots = el('div', { className: 'car-dots' }, ...Array.from({ length: pages > 1 ? pages : 0 }, () => el('span')));
    const sync = () => {
      const page = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
      [...dots.children].forEach((d, i) => d.classList.toggle('on', i === page));
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    };
    prev.onclick = () => track.scrollBy({ left: -track.clientWidth, behavior: 'smooth' });
    next.onclick = () => track.scrollBy({ left: track.clientWidth, behavior: 'smooth' });
    track.addEventListener('scroll', sync, { passive: true });
    requestAnimationFrame(() => {
      track.scrollLeft = Math.floor(Math.max(0, start) / perPage) * track.clientWidth;
      sync();
    });
    return [el('div', { className: 'carousel' }, prev, track, next), dots];
  };

  // 1. What we do: a carousel of tiles, two at a time (like every card on the shelf).
  const actions = LAB_ACTIONS.filter((a) => !started || (OPERATIONS[a].accepts?.(sub) ?? true));
  const tiles = actions.map((a) => {
    const b = el('button', { type: 'button', className: `tile${a === params.action ? ' selected' : ''}` });
    b.innerHTML = `${icon(OPERATIONS[a].icon, 'ic big')}<span>${tr(OPERATIONS[a].label, locale)}</span>`;
    b.setAttribute('aria-pressed', String(a === params.action));
    // The action chosen, its things are chosen over the table one by one.
    b.onclick = () => {
      setAction(a);
      startAssembly('device');
    };
    return el('li', { className: 'car-li' }, b);
  });
  const actionContent: HTMLElement[] = carousel(tiles, 2, actions.indexOf(params.action));
  const op = OPERATIONS[params.action];
  if (op.target) {
    actionContent.push(number(u.target, params.target ?? op.target.default, op.target.min, op.target.max, 1, (x) => (params = { ...params, target: x }), stepChanged));
  }
  if (op.duration) {
    actionContent.push(number(u.duration, params.duration ?? op.duration.default, op.duration.min, op.duration.max, 1, (x) => (params = { ...params, duration: x }), stepChanged));
  }
  if (!query) section('action', u.action, tr(op.label, locale), ...actionContent);

  // 2. The device — it decides which vessels can be used.
  const devPic = (look: string | undefined) => `<span class="dev-pic">${icon(look, 'ic huge')}</span>`;
  const asCard = (c: Choice, pic: string) => card({ name: c.name, note: c.note, ...(c.badge ? { badge: c.badge } : {}), ...(c.ref ? { ref: c.ref } : {}), ...(c.variants ? { variants: c.variants } : {}), selected: c.selected, pic, onPick: c.pick });
  const shelfPicOf = (c: Choice) => ('device' in c.look ? devPic(c.look.icon) : 'vessel' in c.look ? vesselPreview(c.look.vessel, c.look.material, liquidKindOf(sub)) : 'action' in c.look ? devPic(OPERATIONS[c.look.action].icon) : shelfPic(c.look.substance));
  const cardsOf = (groups: readonly ChoiceGroup[]) => groups.map((g) => ({ label: g.label, cards: g.items.map((c) => asCard(c, shelfPicOf(c))) }));
  const devices = deviceChoices(matches);
  const uses = actionUses(params.action);
  if (uses === 'supply') {
    // What the electrodes are made of: graphite does not react; a steel anode dissolves.
    const electrodeChips = params.supply
      ? [el('span', { className: 'muted small' }, u.electrodes), chips(ELECTRODE_MATERIALS.map((m) => [m, tr(COMPONENTS[m].name, locale)] as const), params.supply.electrodes ?? 'graphite', (m) => {
          lastSupply = { ...params.supply!, electrodes: m as ElectrodeMaterial };
          pick({ ...params, supply: lastSupply }, stepChanged);
        })]
      : [];
    section('device', devices.title, params.supply ? tr(SUPPLIES[params.supply.id].name, locale) : '—', ...familyShelf('device', cardsOf(devices.groups), electrodeChips));
  } else if (uses === 'heater' || uses === 'either') {
    const h = params.heater ? HEATERS[params.heater.id] : undefined;
    const furnace = params.cooler && COOLERS[params.cooler.id].spec.hot ? COOLERS[params.cooler.id] : undefined;
    const furnaceDetail = furnace
      ? [number(`${u.furnaceSetpoint} (${furnace.spec.setpoint.min}…${furnace.spec.setpoint.max})`, params.cooler!.setpoint, furnace.spec.setpoint.min, furnace.spec.setpoint.max, 10, (sp) => {
          params = { ...params, cooler: { ...params.cooler!, setpoint: sp } };
        }, stepChanged)]
      : [];
    const detail = furnace ? furnaceDetail : [];
    section('device', devices.title, h ? tr(h.name, locale) : furnace ? tr(furnace.name, locale) : u.justRoom, ...familyShelf('device', cardsOf(devices.groups), detail));
  } else {
    const cool = params.cooler ? COOLERS[params.cooler.id] : undefined;
    const detail = cool && cool.spec.setpoint.max > cool.spec.setpoint.min
      ? [number(`${u.setpoint} (${cool.spec.setpoint.min}…${cool.spec.setpoint.max})`, params.cooler!.setpoint, cool.spec.setpoint.min, cool.spec.setpoint.max, 1, (sp) => {
          lastCooler = { ...params.cooler!, setpoint: sp };
          params = { ...params, cooler: lastCooler };
        }, stepChanged)]
      : [];
    section('device', devices.title, cool ? tr(cool.name, locale) : u.justRoom, ...familyShelf('device', cardsOf(devices.groups), detail));
  }

  // 3. Substance — only what the chosen operation can be done with.
  const small = params.size < 0.1;
  section(
    'substance',
    u.substance,
    tr(sub.name, locale),
    // What the substance is (and what is only an estimate about it), in words, first; then the cards with their numbers.
    el('div', { className: 'item-detail item-about' }, ...describe(sub)),
    ...familyShelf(
      'substance',
      cardsOf(substanceChoices(matches)),
      [
        ...(started
          ? [el('p', { className: 'muted small' }, u.lockedDuringExperiment)]
          : [
              isDrySample(sub)
                ? number(u.mass, Math.round(params.liters * sub.liquid.density.value), 1, Math.floor(params.size * sub.liquid.density.value), 1, (g) => (params = { ...params, liters: g / sub.liquid.density.value }))
                : number(`${u.amount} (≤ ${volume(params.size)})`, params.liters, small ? 0.001 : 0.01, params.size, small ? 0.001 : 0.01, (x) => (params = { ...params, liters: x })),
              number(u.startTemp, params.startTemp, -30, 300, 1, (x) => (params = { ...params, startTemp: x })),
            ]),
      ],
    ),
  );

  // 4. Vessel — only what the chosen device can work with.
  const fit = vesselsFor(params).find((f) => f.vessel.id === params.vessel);
  section(
    'vessel',
    u.vessel,
    `${tr(v.name, locale)}, ${volume(params.size)}`,
    ...familyShelf(
      'vessel',
      cardsOf(vesselChoices(matches)),
      started || !fit
        ? [el('p', { className: 'muted small' }, started ? u.lockedDuringExperiment : '')]
        : [
            number(u.vesselMass, params.vesselMass ?? typicalVesselMass(v, params.size), 0.01, 20, 0.01, (m) => (params = { ...params, vesselMass: m })),
            ...(v.spec.lid === 'optional'
              ? (() => {
                  const lid = el('input', { type: 'checkbox', checked: params.lid });
                  lid.onchange = () => pick({ ...params, lid: lid.checked }, rebuild);
                  return [el('label', { className: 'check' }, lid, el('span', {}, u.lid))];
                })()
              : []),
          ],
    ),
  );

  // 5. Measuring instruments: the scales to weigh on, and the dynamometer (a body is hung on it in the "add" panel).
  section(
    'instruments',
    u.instruments,
    tr(SCALES[scale].name, locale),
    ...familyShelf(
      'instruments',
      childrenOf('device.measuring').map((c) => ({
        label: tr(c.name, locale),
        cards: SCALE_IDS.filter((id) => SCALES[id].category === c.id && matches(SCALES[id].name)).map((id) => {
          const x = SCALES[id];
          const force = x.spec.quantity === 'force';
          const unit = force ? 'force' : 'mass';
          return card({
            name: x.name,
            pic: devPic(x.look),
            ref: `equipment:${id}`,
            note: `${force ? `${num(x.spec.capacity.value)} ${tl(locale, 'unit-sym-N')}` : formatReading(id, x.spec.capacity.value, locale)} · ${tl(locale, 'main-division')} ${formatMeasured(unit, x.spec.resolution.value, x.spec.resolution.value, locale)}`,
            selected: !force && id === scale,
            onPick: () => {
              if (force) {
                // A body is hung on it: the "add" panel has the body and the buttons.
                const solid = SUBSTANCES[addSub].category.startsWith('solid.') && !dissolves(SUBSTANCES[addSub]);
                prepareAdd(solid ? addSub : 'aluminium');
                return;
              }
              scale = id;
              store.set('scale', id);
              buildShelf();
              render();
            },
          });
        }),
      })),
    ),
  );

  // 6. Conditions.
  if (!query) section('conditions', tl(locale, 'main-conditions'), `${temperatureText(params.roomTemp, locale)}`, number(u.room, params.roomTemp, -20, 45, 1, (x) => (params = { ...params, roomTemp: x })));

  shelf.scrollTop = scroll;
}

/** Another substance or vessel: a new, free experiment (a ready-made one's plan no longer fits). */
function freshSetup() {
  tableSet = true;
  preset = null;
  plan = [];
  buildShelf();
  newSession();
}
const pickParams = (next: LabParams, after: () => void) => {
  params = fitChoices(next);
  after();
};

/**
 * A thing to choose for the table — on the shelf a card, over the table a picture that flies down
 * onto it. The shelf and the row over the table offer the same things, made here.
 */
interface Choice {
  readonly key: string;
  readonly name: LocalizedText;
  readonly note?: string | undefined;
  readonly badge?: string;
  readonly ref?: string;
  readonly selected: boolean;
  /** How it looks: a device (its drawing on the table, its shelf icon), a vessel, a substance. */
  readonly look: { readonly device: DeviceKind; readonly icon: string | undefined } | { readonly vessel: VesselShape; readonly material: string } | { readonly substance: SubstanceItem } | { readonly action: LabAction };
  /** A substance that becomes the sample (a liquid poured in, salt heated dry) — not one put into it. */
  readonly sample?: boolean;
  readonly pick: () => void;
  /** Variants of the same thing (a vessel's sizes, a heater's models, a solution's strengths): `pick` takes the one shown, `choose(i)` another. */
  readonly variants?: { readonly labels: readonly string[]; readonly at: number; readonly choose: (i: number) => void };
}
interface ChoiceGroup {
  readonly label: string;
  readonly items: readonly Choice[];
}
type Matches = (name: LocalizedText) => boolean;
const everything: Matches = () => true;

/** The devices the action works with (a heater, a cooler, a power supply — or just the room), in their families. */
function deviceChoices(matches: Matches = everything): { title: string; groups: ChoiceGroup[] } {
  const u = t();
  const uses = actionUses(params.action);
  const started = experimentStarted();
  const v = vesselItem();
  const room = (selected: boolean, pick: () => void): Choice[] =>
    matches(localized((l: Locale) => UI[l].justRoom)) ? [{ key: 'room', name: localized((l: Locale) => UI[l].justRoom), look: { device: 'none', icon: 'room' }, note: `${temperatureText(params.roomTemp, locale)}`, selected, pick }] : [];
  if (uses === 'supply') {
    return {
      title: u.supplyWhat,
      groups: childrenOf('device.power').map((c) => ({
        label: tr(c.name, locale),
        items: Object.values(SUPPLIES)
          .filter((x) => x.category === c.id && matches(x.name))
          .map((x) => ({
            key: x.id,
            name: x.name,
            look: { device: 'supply', icon: x.look },
            ref: `equipment:${x.id}`,
            note: `${x.spec.voltage.min === x.spec.voltage.max ? `${x.spec.voltage.max} ${u.volts}` : `${x.spec.voltage.min}–${x.spec.voltage.max} ${u.volts}`} · ≤ ${sig(x.spec.currentLimit.value, 3, locale)} ${u.amps}`,
            ...([x.spec.currentLimit, x.spec.internalResistance].some((d) => d?.verification === 'estimate') ? { badge: u.estimateBadge } : {}),
            selected: x.id === params.supply?.id,
            pick: () => {
              lastSupply = { id: x.id as SupplyId, knob: lastSupply.knob, ...(lastSupply.electrodes ? { electrodes: lastSupply.electrodes } : {}) };
              pickParams({ ...params, supply: lastSupply }, stepChanged);
            },
          })),
      })),
    };
  }
  if (uses === 'heater' || uses === 'either') {
    const groups: ChoiceGroup[] = childrenOf('device.heater').map((c) => ({
      label: tr(c.name, locale),
      items: itemsUnder(c.id)
        .filter((x): x is NonNullable<ReturnType<typeof heaterItem>> => x.kind === 'heater' && matches(x.name))
        // During an experiment the vessel stays: only heaters that work with it.
        .filter((x) => !started || canHeat(x, v, params.material, params.size).ok)
        .map((x): Choice => {
          const watts = (r: number) => formatQuantity(r, 'W', { locale, level: 'school' });
          const mine = x.id === params.heater?.id;
          const ratings = x.spec.ratings;
          const at = Math.max(0, ratings.indexOf(mine ? params.heater!.rating : x.spec.defaultRating));
          // Its models (by power) are variants of it, turned by ▲▼.
          const choose = (i: number) => {
            lastHeater = { id: x.id as HeaterId, rating: ratings[i] ?? x.spec.defaultRating, knob: x.spec.control === 'switch' ? 0 : mine ? params.heater!.knob : lastHeater.knob || 0.7 };
            // A flame instead of a furnace.
            const { cooler: _c, ...rest } = params;
            void _c;
            pickParams({ ...rest, heater: lastHeater }, stepChanged);
          };
          return {
            key: x.id,
            name: x.name,
            look: { device: x.look as DeviceKind, icon: x.look },
            ref: `equipment:${x.id}`,
            ...(ratings.length > 1 ? {} : { note: watts(ratings[0]!) }),
            ...(x.spec.ratingData.verification === 'estimate' ? { badge: u.estimateBadge } : {}),
            selected: mine,
            pick: () => choose(at),
            ...(ratings.length > 1 ? { variants: { labels: ratings.map(watts), at, choose } } : {}),
          };
        }),
    }));
    if (uses === 'either') {
      groups.unshift({
        label: tl(locale, 'main-no-heater'),
        items: room(!params.heater && !params.cooler, () => {
          const { heater: _h, cooler: _c, ...rest } = params;
          void _h;
          void _c;
          pickParams(rest, stepChanged);
        }),
      });
      // Hot surroundings instead of a flame: a muffle furnace holds its temperature around the vessel.
      for (const c of childrenOf('device.furnace')) {
        groups.push({
          label: tr(c.name, locale),
          items: itemsUnder(c.id)
            .filter((x): x is (typeof COOLERS)[CoolerId] => x.kind === 'cooler' && matches(x.name))
            .map((x) => ({
              key: x.id,
              name: x.name,
              look: { device: x.look as DeviceKind, icon: x.look },
              ref: `equipment:${x.id}`,
              note: `${temperatureText(x.spec.setpoint.min, locale)}…${temperatureText(x.spec.setpoint.max, locale)}`,
              selected: x.id === params.cooler?.id,
              pick: () => {
                const { heater: _h, ...rest } = params;
                void _h;
                // (Not remembered as "the cooler": cooling down in a furnace makes no sense.)
                pickParams({ ...rest, cooler: { id: x.id as CoolerId, setpoint: x.spec.setpoint.default } }, stepChanged);
              },
            })),
        });
      }
    }
    return { title: uses === 'either' ? u.meltWith : u.device, groups };
  }
  return {
    title: u.coolWhere,
    groups: [
      {
        label: tl(locale, 'main-no-cooler'),
        items: room(!params.cooler, () => {
          const { cooler: _c, ...rest } = params;
          void _c;
          pickParams(rest, stepChanged);
        }),
      },
      ...childrenOf('device.cooler').map((c) => ({
        label: tr(c.name, locale),
        items: itemsUnder(c.id)
          .filter((x): x is (typeof COOLERS)[CoolerId] => x.kind === 'cooler' && matches(x.name))
          .map((x): Choice => ({
            key: x.id,
            name: x.name,
            look: { device: x.look as DeviceKind, icon: x.look },
            ref: `equipment:${x.id}`,
            note: x.spec.setpoint.max > x.spec.setpoint.min ? `${temperatureText(x.spec.setpoint.min, locale)}…${temperatureText(x.spec.setpoint.max, locale)}` : temperatureText(x.spec.setpoint.default, locale),
            selected: x.id === params.cooler?.id,
            pick: () => {
              lastCooler = { id: x.id as CoolerId, setpoint: x.spec.setpoint.default };
              pickParams({ ...params, cooler: lastCooler }, stepChanged);
            },
          })),
      })),
    ],
  };
}

/** The vessels the device can work with (none once the experiment is under way: the vessel stays). */
function vesselChoices(matches: Matches = everything): ChoiceGroup[] {
  const u = t();
  const volume = (l: number) => (l < 1 ? `${Math.round(l * 1000)} ${u.ml}` : `${sig(l, 4, locale)} ${u.liters}`);
  const fits = experimentStarted() ? [] : vesselsFor(params);
  // Each vessel in each of its materials is a thing of its own (steel and aluminium pots are not the same pot);
  // its sizes are variants of it, turned by ▲▼.
  return childrenOf('vessel').map((c) => ({
    label: tr(c.name, locale),
    items: fits
      .filter((f) => f.vessel.category === c.id && matches(f.vessel.name))
      .flatMap((f) =>
        f.materials.map((m): Choice => {
          const mine = f.vessel.id === params.vessel && m === params.material;
          const at = mine ? Math.max(0, f.sizes.indexOf(params.size)) : Math.max(0, f.sizes.indexOf(f.vessel.spec.defaultSize));
          const choose = (i: number) => {
            const size = f.sizes[i] ?? f.sizes[0]!;
            const keep = mine && params.liters <= size;
            const q = { ...params, vessel: f.vessel.id as VesselId, size, material: m, lid: mine ? params.lid : false, liters: keep ? params.liters : round(size * 0.7, size < 0.1 ? 3 : 2) };
            delete (q as { vesselMass?: number }).vesselMass;
            pickParams(q, freshSetup);
          };
          return {
            key: `${f.vessel.id}|${m}`,
            // (The material in the name: the pictures at the sides show no notes.)
            name: f.materials.length > 1 ? msg('main-name-material', { name: (l: Locale) => f.vessel.name[l], materials: (l: Locale) => UI[l].materials[m] ?? m }) : f.vessel.name,
            look: { vessel: (f.vessel.look ?? 'pot') as VesselShape, material: m },
            ref: `equipment:${f.vessel.id}`,
            ...(f.sizes.length > 1 ? {} : { note: volume(f.sizes[0]!) }),
            selected: mine,
            pick: () => choose(at),
            ...(f.sizes.length > 1 ? { variants: { labels: f.sizes.map(volume), at, choose } } : {}),
          };
        }),
      ),
  }));
}

/**
 * Everything in the catalog, by family. A liquid is poured into the vessel as the sample (before the
 * start, and only what the chosen action can do something with); a solid — a block, salt — is put into
 * the liquid or hung on the dynamometer: picking it gets it ready in the "add" panel.
 */
function substanceChoices(matches: Matches = everything): ChoiceGroup[] {
  const u = t();
  const num = (x: number) => sig(x, 4, locale);
  const hasEstimate = (vals: readonly ({ verification: string } | undefined)[]) => vals.some((v) => v?.verification === 'estimate');
  const started = experimentStarted();
  const sub = substance();
  const accepted = new Set(substancesFor(params.action).map((x) => x.id));
  /** A solid this action can take as the sample itself (salt heated dry, tin melted in a crucible). */
  const asSample = (x: SubstanceItem) => !started && accepted.has(x.id) && isDrySample(x);
  return SUBSTANCE_FAMILIES.map((f) => ({
    label: tr(f.name, locale),
    items: Object.values(SUBSTANCES)
      .filter((x) => f.categories.includes(x.category) && matches(x.name))
      .filter((x) => (x.category.startsWith('liquid.') ? !started && accepted.has(x.id) : true))
      .map((x): Choice =>
        x.category.startsWith('liquid.')
          ? {
              key: x.id,
              name: x.name,
              look: { substance: x },
              ref: `substance:${x.id}`,
              note: [x.freezing ? `${u.meltLine} ${temperatureText(x.freezing.point.value, locale)}` : null, x.boiling ? `${u.boilLine} ${temperatureText(x.boiling.point.value, locale)}` : null].filter(Boolean).join(' · ') || undefined,
              ...(hasEstimate([x.liquid.specificHeat, x.freezing?.point, x.boiling?.point]) ? { badge: u.estimateBadge } : {}),
              selected: x.id === params.substance,
              sample: true,
              // From a dry sample back to a liquid: a usual amount of it.
              pick: () => pickParams({ ...params, substance: x.id as SubstanceId, startTemp: OPERATIONS[params.action].startTemp(x), ...(isDrySample(sub) ? { liters: Math.round(params.size * 0.7 * 1000) / 1000 } : {}) }, freshSetup),
            }
          : {
              key: x.id,
              name: x.name,
              look: { substance: x },
              ref: `substance:${x.id}`,
              note: `ρ ${num(x.liquid.density.value)} ${tl(locale, 'unit-sym-kg-per-m3')} · ${dissolves(x) ? u.dissolves : u.putIn}`,
              ...(hasEstimate([x.liquid.density, x.liquid.specificHeat]) ? { badge: u.estimateBadge } : {}),
              // Heating or melting it dry: it becomes the sample itself; otherwise it is put into the liquid.
              selected: asSample(x) ? x.id === params.substance : x.id === addSub && $<HTMLDetailsElement>('#add').open,
              sample: asSample(x),
              pick: () => (asSample(x) ? pickParams({ ...params, substance: x.id as SubstanceId, liters: Math.min(params.size * 0.8, DRY_GRAMS / x.liquid.density.value), startTemp: OPERATIONS[params.action].startTemp(x) }, freshSetup) : prepareAdd(x.id as SubstanceId)),
            },
      )
  })).map((g) => ({ ...g, items: foldVariants(g.items) }));
}

/**
 * Variants of one thing (solutions of one salt at their strengths) folded into one card: its name the thing's, ▲▼
 * turns the strength; it stands where the first of them stood, showing the one chosen (or the first).
 */
function foldVariants(items: readonly Choice[]): Choice[] {
  const variantOf = (c: Choice) => ('substance' in c.look ? c.look.substance.variant : undefined);
  const out: Choice[] = [];
  for (const c of items) {
    const v = variantOf(c);
    const members = v ? items.filter((x) => variantOf(x)?.group === v.group) : [];
    if (!v || members.length < 2) {
      out.push(c);
      continue;
    }
    const key = `variants:${v.group}`;
    if (out.some((x) => x.key === key)) continue;
    const at = Math.max(0, members.findIndex((x) => x.selected));
    const shown = members[at]!;
    out.push({
      ...shown,
      key,
      name: v.of,
      selected: members.some((x) => x.selected),
      variants: { labels: members.map((x) => tr(variantOf(x)!.label, locale)), at, choose: (i) => members[i]!.pick() },
    });
  }
  return out;
}

function setAction(a: LabAction) {
  if (presetDone() && a !== params.action) goOnMark();
  const op = OPERATIONS[a];
  const uses = op.uses;
  // Freezing and cooling take hours of model time: such operations start faster.
  speed = op.speed;
  $<HTMLSelectElement>('#speed').value = String(speed);
  let next: LabParams = { ...params, action: a, startTemp: op.startTemp(substance()) };
  if (op.target) next = { ...next, target: op.target.default };
  else {
    const { target: _t, ...rest } = next;
    void _t;
    next = rest;
  }
  {
    const { duration: _d, ...rest } = next;
    void _d;
    next = op.duration ? { ...rest, duration: op.duration.default } : rest;
  }
  // Each operation brings its own device: a heater, a cooler, a power supply (or none).
  const { cooler: _c, heater: _h, supply: _s, ...bare } = next;
  void _c;
  void _h;
  void _s;
  next = uses === 'heater' ? { ...bare, heater: lastHeater } : uses === 'cooler' ? { ...bare, cooler: lastCooler } : uses === 'supply' ? { ...bare, supply: lastSupply } : bare;
  const started = experimentStarted();
  if (started && next.heater && !canHeat(HEATERS[next.heater.id], vesselItem(), next.material, next.size).ok) {
    // The vessel stays during an experiment: take the first heater that works with it.
    const ok = (Object.keys(HEATERS) as HeaterId[]).find((id) => canHeat(HEATERS[id], vesselItem(), next.material, next.size).ok);
    if (ok) next = { ...next, heater: { id: ok, rating: HEATERS[ok].spec.defaultRating, knob: 1 } };
  }
  if (!started) next = fitChoices(next);
  params = next;
  stepChanged();
}

// ---------- about the project, "found a mistake?" ----------
function buildInfo() {
  const a = ABOUT_UI[locale];
  const b = BUG_TEXT[locale];
  $('#about-open').textContent = `ⓘ ${a.about}`;
  $('#bug-open').textContent = `🐞 ${a.bug}`;
  $('#about-open-2').textContent = a.about;
  $('#bug-open-2').textContent = a.bug;
  const lib = LIBRARY_UI[locale];
  const libOpen = $<HTMLAnchorElement>('#library-open');
  libOpen.textContent = `📚 ${lib.open}`;
  libOpen.href = siteHref(pagePath({ page: 'library', tab: 'glossary' }, locale));
  $('#library-links').innerHTML = [`<a href="${siteHref(pagePath({ page: 'catalog' }, locale))}">${catalogUi(locale).title}</a>`, ...LIBRARY_PAGES.map((p) => `<a href="${siteHref(pagePath({ page: 'library', tab: p }, locale))}">${lib.tabs[p]}</a>`)].join('');
  $('#safety').textContent = `⚠ ${SAFETY_LINE[locale]}`;
  $('#made-by').innerHTML = `${a.madeBy} <a href="${DEVELOPER.url}" target="_blank" rel="noopener">${DEVELOPER.name}</a>`;
  $('#contact').innerHTML = `<span>${a.contact}</span> <a href="mailto:${DEVELOPER.email}">${DEVELOPER.email}</a>`;
  $('#footer-lab').textContent = a.footerLab;
  $('#footer-project').textContent = a.footerProject;
  $('#about-back').textContent = lib.back;
  $<HTMLAnchorElement>('#about-back').href = siteHref(pagePath({ page: 'lab' }, locale));
  $('#bug-close').setAttribute('aria-label', a.close);
  $('#about-body').innerHTML = aboutHtml(locale);
  $('#bug-title').textContent = b.title;
  $('#bug-intro').textContent = b.intro;
  $<HTMLTextAreaElement>('#bug-text').placeholder = b.placeholder;
  $('#bug-attach-label').textContent = b.attach;
  $('#bug-send').textContent = b.send;
  $('#bug-copy').textContent = b.copy;
  $('#bug-note').textContent = b.note;
}
/** The experiment as plain text for a report: setup, protocol, settings — nothing personal. */
function bugContext(): string {
  const text = (sel: string) => (document.querySelector<HTMLElement>(sel)?.innerText ?? '').trim();
  return [
    `Spark · ${new Date().toISOString().slice(0, 10)} · ${locale} · ${level}`,
    `${text('#exp-title')}: ${text('#setup-line')}`,
    preset ? `preset: ${preset.id}` : 'free play',
    `params: ${JSON.stringify(params)}`,
    text('#protocol').replace(/\n+/g, ' / '),
    text('#messages').replace(/\n+/g, ' / ').slice(0, 600),
    navigator.userAgent,
  ].filter(Boolean).join('\n');
}
function openBug() {
  $('#bug-error').textContent = '';
  $('#bug-context').textContent = $<HTMLInputElement>('#bug-attach').checked ? bugContext() : '';
  $<HTMLDialogElement>('#bug').showModal();
}
function bugReportNow(): ReturnType<typeof bugReport> | null {
  const what = $<HTMLTextAreaElement>('#bug-text').value;
  if (!what.trim()) {
    $('#bug-error').textContent = BUG_TEXT[locale].empty;
    return null;
  }
  return bugReport(what, $<HTMLInputElement>('#bug-attach').checked ? bugContext() : null);
}
$('#about-open').onclick = $('#about-open-2').onclick = () => go({ page: 'about' });
$('#bug-open').onclick = $('#bug-open-2').onclick = openBug;
$('#bug-close').onclick = () => $<HTMLDialogElement>('#bug').close();
$<HTMLInputElement>('#bug-attach').onchange = () => ($('#bug-context').textContent = $<HTMLInputElement>('#bug-attach').checked ? bugContext() : '');
$('#bug-send').onclick = () => {
  const r = bugReportNow();
  if (r) window.open(bugUrl(r), '_blank', 'noopener');
};
$('#bug-copy').onclick = async () => {
  const r = bugReportNow();
  if (!r) return;
  try {
    await navigator.clipboard.writeText(`${r.title}\n\n${r.body}`);
    $('#bug-copy').textContent = BUG_TEXT[locale].copied;
    window.setTimeout(() => ($('#bug-copy').textContent = BUG_TEXT[locale].copy), 2000);
  } catch {
    $('#bug-error').textContent = `${r.title}\n\n${r.body}`;
  }
};
/** "About the project" is a page of its own (/about/), like the library: the lab steps aside. */
function renderAbout() {
  document.body.classList.toggle('in-about', onAbout);
  $('#about-page').hidden = !onAbout;
}

// ---------- the site: all the experiments, an experiment's own address, sharing it ----------
/** A link within the site: the same under a folder, on a server and in dev. */
const siteHref = (path: string) => `${where.root}${path}`;
/** Served (not a file opened from the disk): the address can follow what is on the screen. */
const onServer = /^https?:$/.test(location.protocol);
/**
 * The page on the screen besides the lab: all the experiments, a page of the library, about the project — one at a
 * time, each at an address of its own (/experiments/, /glossary/, /about/…); none — the lab.
 */
let onCatalog = where.route.page === 'catalog';
let libraryTab: LibraryPage | null = where.route.page === 'library' ? where.route.tab : null;
let onAbout = where.route.page === 'about';
// An old address: the library and «about» were once on the lab's page (#glossary/cathode, #about).
{
  const old = libraryRoute(location.hash);
  if (old || location.hash === '#about') {
    if (old) libraryTab = old.page;
    else onAbout = true;
    if (onServer) window.history.replaceState(null, '', `${siteHref(pagePath(old ? { page: 'library', tab: old.page } : { page: 'about' }, locale))}${old?.item ? `#${encodeURIComponent(old.item)}` : ''}`);
  }
}
/** The page as it is now: one of the site's, the chosen experiment, or the lab. */
const siteRoute = (): Route => (onAbout ? { page: 'about' } : libraryTab ? { page: 'library', tab: libraryTab } : onCatalog ? { page: 'catalog' } : preset && presetGiven ? { page: 'experiment', id: presetGiven.id } : { page: 'lab' });
/** To a page of the site (or back to the lab), as a page of its own: the browser's "back" returns; `item` — a place on it (a term). */
function go(r: Route, item = '') {
  onCatalog = r.page === 'catalog';
  libraryTab = r.page === 'library' ? r.tab : null;
  onAbout = r.page === 'about';
  if (onServer) window.history.pushState(null, '', `${siteHref(pagePath(siteRoute(), locale))}${item ? `#${encodeURIComponent(item)}` : ''}`);
  showPage(!item);
}
/** Shows the page the state names. */
function showPage(toTop = true) {
  render();
  renderLibrary(toTop);
  renderAbout();
  if (toTop && !libraryTab) window.scrollTo(0, 0);
}
function pageTitle(): string {
  if (libraryTab) return `${LIBRARY_UI[locale].tabs[libraryTab]} · Spark`;
  if (onAbout) return `${ABOUT_UI[locale].about} · Spark`;
  const r = siteRoute();
  if (r.page === 'catalog') return `${catalogUi(locale).title} · ${SITE.name}`;
  if (r.page === 'experiment') return `${tr(presetGiven!.title, locale)} · ${SITE.name}`;
  return t().title;
}
/** The address of a page of the site, in full (to share); none for a lab opened from a file, unless the site's address is known. */
function siteUrl(r: Route): string | null {
  const path = pagePath(r, locale);
  if (onServer) return new URL(siteHref(path), location.origin).href;
  return SITE.url ? `${SITE.url.replace(/\/$/, '')}/${path}` : null;
}
let catalogKey = '';
/** The catalogue page, the share button, the address. */
function renderSite() {
  const c = catalogUi(locale);
  const cat = $('#catalog-open') as HTMLAnchorElement;
  cat.textContent = c.all;
  cat.href = siteHref(pagePath({ page: 'catalog' }, locale));
  document.body.classList.toggle('in-catalog', onCatalog);
  $('#catalog').hidden = !onCatalog;
  if (onCatalog && catalogKey !== locale) {
    catalogKey = locale;
    $('#catalog').innerHTML = catalogHtml(locale, siteHref);
    filterCatalog();
  }
  // Nothing to share from a file opened from the disk, while the site's address is not known.
  $('#catalog').classList.toggle('no-share', !siteUrl({ page: 'catalog' }));
  const p = preset && presetGiven ? presetGiven : null;
  const share = $<HTMLButtonElement>('#exp-share');
  share.hidden = !p || !siteUrl({ page: 'experiment', id: p.id });
  share.title = c.share;
  share.setAttribute('aria-label', c.share);
  // The address follows the screen, so that it can be copied, bookmarked or shared as it is.
  if (onServer) {
    const want = `${siteHref(pagePath(siteRoute(), locale))}${location.search}${location.hash}`;
    if (want !== `${location.pathname}${location.search}${location.hash}`) window.history.replaceState(window.history.state, '', want);
  }
}
/**
 * A link to a page of the site opens it here, without loading the lab again (the links stay real addresses — for
 * robots, and for "open in a new tab"). A link within the page (#letter-А, #cathode) stays the browser's.
 */
document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href]');
  if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin || (url.pathname === location.pathname && url.hash)) return;
  const to = parsePath(url.pathname);
  if (to.root !== where.root || to.route.page === 'experiment') return;
  e.preventDefault();
  go(to.route, decodeURIComponent(url.hash.slice(1)));
});
/** What the catalogue's filters are set to; the cards (and then empty groups) that do not fit are hidden. */
const catalogFilter = { subject: '', grade: '', program: '', query: '' };
function filterCatalog() {
  const root = $('#catalog');
  const f = catalogFilter;
  const q = f.query.trim().toLowerCase();
  root.querySelectorAll<HTMLElement>('.cat-subject').forEach((sec) => (sec.hidden = !!f.subject && sec.id !== `cat-${f.subject}`));
  const shown = new Set<string>();
  root.querySelectorAll<HTMLElement>('.cat-item').forEach((card) => {
    const hit =
      !card.closest<HTMLElement>('.cat-subject')!.hidden &&
      (!f.grade || (card.dataset['grades'] ?? '').split(' ').includes(f.grade)) &&
      (!f.program || (card.dataset['programs'] ?? '').split(' ').includes(f.program)) &&
      (!q || (card.textContent ?? '').toLowerCase().includes(q));
    card.hidden = !hit;
    if (hit) shown.add(card.dataset['id']!);
  });
  root.querySelectorAll<HTMLElement>('.cat-grade').forEach((g) => (g.hidden = !g.querySelector('.cat-item:not([hidden])')));
  root.querySelectorAll<HTMLElement>('[data-subject], [data-grade]').forEach((chip) => {
    const on = chip.dataset['subject'] !== undefined ? chip.dataset['subject'] === f.subject : chip.dataset['grade'] === f.grade;
    chip.classList.toggle('selected', on);
    chip.setAttribute('aria-pressed', String(on));
  });
  const pick = root.querySelector<HTMLSelectElement>('.cat-program');
  if (pick) pick.value = f.program;
  const search = root.querySelector<HTMLInputElement>('.cat-search');
  if (search && search.value !== f.query) search.value = f.query;
  const c = catalogUi(locale);
  const count = root.querySelector('.cat-count');
  // (An experiment of both subjects is in each: counted once.)
  if (count) count.textContent = shown.size === PRESETS.length ? c.count(PRESETS.length) : c.shown(shown.size, PRESETS.length);
  root.querySelector<HTMLElement>('.cat-nothing')!.hidden = shown.size > 0;
}
$('#catalog').addEventListener('input', (e) => {
  const t = e.target as HTMLElement;
  if (t.matches('.cat-search')) catalogFilter.query = (t as HTMLInputElement).value;
  else if (t.matches('.cat-program')) catalogFilter.program = (t as HTMLSelectElement).value;
  else return;
  filterCatalog();
});
$('#catalog').addEventListener('click', (e) => {
  const el = e.target as HTMLElement;
  const chip = el.closest<HTMLElement>('[data-subject], [data-grade]');
  if (chip) {
    if (chip.dataset['subject'] !== undefined) catalogFilter.subject = chip.dataset['subject'];
    else catalogFilter.grade = chip.dataset['grade']!;
    return filterCatalog();
  }
  const byId = (id: string | undefined) => PRESETS.find((p) => p.id === id);
  // «Детальніше»: the experiment's page of the notebook, with its own «Почати».
  const more = el.closest<HTMLElement>('[data-sheet]');
  if (more) return void openLabSheet(byId(more.dataset['sheet'])!);
  const share = el.closest<HTMLButtonElement>('[data-share]');
  if (share) return void shareExperiment(byId(share.dataset['share'])!, share);
  // An experiment opens in the lab here (the links stay real addresses — for robots, and for "open in a new tab").
  const a = el.closest<HTMLAnchorElement>('a[href]');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
  const to = parsePath(new URL(a.href, location.href).pathname).route;
  if (to.page === 'catalog') return;
  e.preventDefault();
  if (to.page === 'experiment') startPreset(byId(to.id)!);
  else go(to);
});
window.addEventListener('popstate', () => {
  const to = parsePath(location.pathname).route;
  onCatalog = to.page === 'catalog';
  libraryTab = to.page === 'library' ? to.tab : null;
  onAbout = to.page === 'about';
  if (to.page === 'experiment' && presetGiven?.id !== to.id) startPreset(PRESETS.find((p) => p.id === to.id)!);
  else showPage(false);
});
/** Share an experiment's link: on a phone, the system's own "share" (messengers, mail…); elsewhere the link is copied, and the button says so. */
async function shareExperiment(p: Preset, button: HTMLButtonElement) {
  const url = siteUrl({ page: 'experiment', id: p.id });
  if (!url) return;
  try {
    if (navigator.share) return void (await navigator.share({ title: tr(p.title, locale), text: presetDescription(p, locale), url }));
    await navigator.clipboard.writeText(url);
    const was = button.textContent;
    button.textContent = '✓';
    button.title = catalogUi(locale).copied;
    window.setTimeout(() => ((button.textContent = was), (button.title = catalogUi(locale).share)), 2000);
  } catch {
    /* the share sheet was closed, or no clipboard: nothing to do */
  }
}
$('#exp-share').onclick = () => presetGiven && void shareExperiment(presetGiven, $<HTMLButtonElement>('#exp-share'));
$('#top-share').onclick = () => presetGiven && void shareExperiment(presetGiven, $<HTMLButtonElement>('#top-share'));
$('#top-sheet').onclick = () => $<HTMLButtonElement>('#exp-sheet').click();

/** The units changed: everything that shows a number is drawn again in them. */
function unitsChanged() {
  buildShelf();
  buildAdd();
  renderVary();
  render();
  reshowUnits();
}

function buildHeader() {
  // The system of units: the conditions of every experiment are offered in its units.
  const units = $<HTMLSelectElement>('#units');
  units.innerHTML = '';
  for (const x of UNIT_SYSTEMS) units.append(el('option', { value: x, selected: x === unitSystem }, tl(locale, `unit-system-${x}`)));
  units.setAttribute('aria-label', tl(locale, 'unit-system-label'));
  units.title = tl(locale, 'unit-system-label');
  units.onchange = () => {
    unitSystem = units.value === 'imperial' ? 'imperial' : 'metric';
    store.set('units', unitSystem);
    setDisplayUnits({ system: unitSystem, scale: temperatureScale });
    varyUnits.clear();
    buildHeader();
    unitsChanged();
  };
  // The temperature scale: three to choose, the system's own chosen by itself. Choosing the system's own keeps it
  // following the system ('auto'); another is set apart.
  const temp = $<HTMLSelectElement>('#temperature');
  temp.innerHTML = '';
  const shown = scaleOf(unitSystem, temperatureScale);
  for (const x of TEMPERATURE_SCALES.filter((x) => x !== 'auto')) temp.append(el('option', { value: x, selected: x === shown }, tl(locale, `unit-sym-${x}`)));
  temp.setAttribute('aria-label', tl(locale, 'unit-temperature-label'));
  temp.title = tl(locale, 'unit-temperature-label');
  temp.onchange = () => {
    const picked = TEMPERATURE_SCALES.find((x) => x === temp.value) ?? 'auto';
    temperatureScale = picked === scaleOf(unitSystem, 'auto') ? 'auto' : picked;
    store.set('temperature', temperatureScale);
    setDisplayUnits({ system: unitSystem, scale: temperatureScale });
    unitsChanged();
  };
  const lang = $<HTMLSelectElement>('#language');
  lang.innerHTML = '';
  for (const l of LOCALES) lang.append(el('option', { value: l, selected: l === locale }, tl(l, 'language-name')));
  lang.onchange = async () => {
    const next = lang.value as Locale;
    // Another language's texts come when it is chosen; the page stays in its own till then.
    await loadLocale(next);
    locale = next;
    store.set('locale', locale);
    renderDrawer();
    renderGrip();
    buildHeader();
    buildInfo();
    buildShelf();
    buildExpect();
    buildAdd();
    buildShelfTabs();
    renderRecords();
    render();
    if (refTarget) openRef(refTarget);
    renderLibrary(false);
    renderAbout();
    renderSite();
    if ($('#report').innerHTML) explain();
  };

}

function explain() {
  running = false;
  // Every step with all that was done in it (weighed, salted, the knob turned); the last one in detail.
  const steps = stepsSoFar();
  const ran = steps.filter((x) => x.result.final.time > x.result.initial.time);
  const last = ran[ran.length - 1];
  // Nothing ran in time — a measuring procedure: what was measured, and the laws behind it.
  if (!last) {
    if (!allReadings().length) return;
    // The laws the run applied: worked out on its board first, then those of the instruments' model. (The card's list
    // too, for a module that does not record all of its own yet; a test keeps it within the run's for the others.)
    // (The whole run's log at once, as for the readings: a line of the board may need those of earlier steps.)
    const applied = measuredFormulas([...history.map((h) => h.result.log), session.result().log].flat(), locale);
    const ids = [...new Set([...applied.board, ...presetAnswerFormulas, ...(preset?.formulas ?? []), ...applied.run])];
    const formulas = ids.map((id) => LAB_KNOWLEDGE.formulas.find((f) => f.id === id)).filter((f): f is NonNullable<typeof f> => !!f);
    $('#report').innerHTML = renderHtml(
      buildMeasuredReport({
        title: tl(locale, 'main-explain-measured'),
        level,
        locale,
        country: 'UA',
        measured: boardNow().map((l) => `${l.title}: ${l.formula}${l.numbers ? ` ${l.numbers}` : ''}${l.where ? ` (${l.where})` : ''}`),
        formulas,
        laws: LAB_KNOWLEDGE.laws,
      }),
    );
    render();
    $('#report').scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  const result = last.result;
  if (!headline) setHeadline();
  const ctx = { locale, level };
  const title = tl(locale, 'main-explain-happened');
  const notes: Block[] = (substance().modelNotes ?? []).map((n) => ({ kind: 'note', tone: 'info', text: tr(n, locale) }));
  const course = steps.length > 1 || result.log.length ? labCourse(steps, ctx) : [];
  const n = steps.indexOf(last) + 1;
  const lastTitle: Block[] = steps.length > 1 ? [{ kind: 'heading', depth: 2, text: tl(locale, 'main-step-in-detail', { n: String(n) }) }] : [];
  // The earlier steps, each with its own explanation, folded.
  const earlier: Block[] = ran.slice(0, -1).map((x) => ({
    kind: 'details',
    summary: `${tl(locale, 'main-step')} ${steps.indexOf(x) + 1}. ${tr(OPERATIONS[x.params.action].label, locale).replace('…', '')} — ${tl(locale, 'main-explain-in-detail')}`,
    blocks: buildReport({ title: stepPlace(x.params, locale), level, locale, country: 'UA', result: x.result, simulation, domain: LAB_KNOWLEDGE, focusTime: (x.result.initial.time + x.result.final.time) / 2, summary: labSummary(x.params, x.result, x.status, ctx) }),
  }));
  $('#report').innerHTML = renderHtml([
    ...buildReport({ title, level, locale, country: 'UA', result, simulation, domain: LAB_KNOWLEDGE, focusTime: (result.initial.time + result.final.time) / 2, summary: [...headline!(), ...notes, ...course, ...lastTitle] }),
    ...(earlier.length ? [{ kind: 'heading', depth: 2, text: tl(locale, 'main-earlier-steps') } as Block, ...earlier] : []),
  ]);
  render();
  $('#report').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/** "Add salt, then pass a current": the next steps of the plan up to and including an operation. */
function planLabel(steps: readonly ProtocolStep[]): string {
  const u = t();
  const parts: string[] = [];
  for (const s of steps) {
    if (s.kind === 'bench') {
      parts.push(tr(BENCH_TEXT[s.command.type](s.command).plan, locale));
      break;
    }
    if (s.kind === 'weigh' || s.kind === 'level' || s.kind === 'hang') {
      parts.push(s.kind === 'weigh' ? (tl(locale, 'main-weigh')) : s.kind === 'level' ? u.measure.planLevel : u.measure.planHang((s.label ? tr(s.label, locale) : nameOfBody(s.substance)).toLowerCase(), s.into));
      // A measurement is a stop of its own: the reading first.
      break;
    }
    if (s.kind === 'add') {
      const what = SUBSTANCES[s.substance];
      const mass = formatQuantity(s.mass, 'kg', { locale, level: 'school' });
      // Its own name ("кристалик-затравка") is a noun of its own: said with the amount in brackets.
      parts.push(s.label ? `${tr(s.label, locale).toLowerCase()} (${mass})` : u.planAdd(tr(form(what.name, 'genitive'), locale).toLowerCase(), mass));
      continue;
    }
    if (s.kind === 'fresh') {
      parts.push(tr(s.label ?? msg('main-start-afresh-lower'), locale).toLowerCase());
      break;
    }
    // The step's own name, or the operation's — with its target ("охолодити до 22 °C").
    parts.push(s.label ? lowerFirst(tr(s.label, locale)) : `${tr(OPERATIONS[s.action].label, locale).replace('…', '').toLowerCase()}${s.target !== undefined ? ` ${temperatureText(s.target, locale)}` : ''}`);
    break;
  }
  return parts.join(tl(locale, 'main-then'));
}

/** Do the next plan steps: additions at once, then the operation runs as a new protocol step. */
function nextPlanStep() {
  // An instrument still on its way to its reading: the next step waits (as one waits for a spring to settle).
  if (instrumentBusy) return;
  lookingAt = null;
  while (plan.length) {
    const s = plan.shift()!;
    if (s.kind === 'add') {
      const entry = session.apply(stepCommand(s, params));
      if (entry.ok) splash(s.substance, s.mass, !!s.frozen);
      if (entry.ok) (finished ? pendingAdds : stepAdds).push({ what: s.label ?? SUBSTANCES[s.substance].name, mass: s.mass });
      boardEpoch++;
      // In a guided procedure dropping the body is a step of its own: watch it go in.
      if (preset?.guided) {
        lastDrop = { at: session.state.time, step: session };
        break;
      }
      continue;
    }
    if (s.kind === 'weigh' || s.kind === 'level' || s.kind === 'hang' || s.kind === 'bench') {
      // Stop at the instrument: the reading (and the Professor's question) first, the next step on the next press.
      if (s.kind === 'weigh') weighNow(s.scale);
      else measureNow(s.kind === 'bench' ? takeLive(stepCommand(s, params)) : stepCommand(s, params));
      // The plan ended with a measurement: the question can be answered now (or once the table is looked into).
      if (!plan.length && (preset?.choicesAt !== 'end' || instant())) {
        // An instrument still moving: the answer comes once it is at rest.
        if (instrumentBusy) answerWhenSettled = true;
        else answerPreset();
      }
      // A guided procedure is measured out: once the readings have been seen, the table moves aside — the whole board is there to read.
      if (!plan.length && preset?.guided) {
        if (instrumentBusy) readWhenSettled = true;
        else readBoardSoon();
      }
      break;
    }
    if (s.kind === 'fresh') {
      // A second run beside the first: the same setup from the start (cold vessel, fresh contents),
      // changed as said; the first run stays in the protocol, the chart starts again.
      params = freshParams(params, s);
      closeStep();
      points = { sample: [], vessel: [], source: [] };
      lastPointAt = -Infinity;
      beginStep(labSetup(params));
      buildShelf();
      break;
    }
    params = stepParams(params, s);
    if (params.heater) lastHeater = params.heater;
    // (A furnace is not remembered as "the cooler".)
    if (params.cooler && !COOLERS[params.cooler.id].spec.hot) lastCooler = params.cooler;
    if (params.supply) lastSupply = params.supply;
    speed = s.speed ?? OPERATIONS[s.action].speed;
    $<HTMLSelectElement>('#speed').value = String(speed);
    stepChanged();
    running = true;
    setChart(false);
    lastFrame = 0;
    break;
  }
  render();
  goOnByItself();
}

// ---------- ready-made experiments ----------
const escAttr = esc;
/** Physics, chemistry…: the ready-made experiments by subject, then by grade (both remembered). */
let presetSubject: Subject = store.get('subject') === 'chemistry' ? 'chemistry' : 'physics';
const gradeStored = store.get('grade');
let presetGrade: number | null = gradeStored === 'all' ? null : gradeStored ? Number(gradeStored) : (PRESET_GRADES[0] ?? null);
/** The left panel shows the free sandbox or the ready-made experiments (remembered). */
let shelfTab: 'sandbox' | 'experiments' = store.get('shelfTab') === 'sandbox' ? 'sandbox' : 'experiments';
function buildShelfTabs() {
  const u = t();
  const tabs = $('#shelf-tabs');
  tabs.innerHTML = '';
  for (const id of ['experiments', 'sandbox'] as const) {
    const b = el('button', { type: 'button', className: `shelf-tab${id === shelfTab ? ' selected' : ''}`, role: 'tab' }, u.shelfTabs[id]);
    b.setAttribute('aria-selected', String(id === shelfTab));
    b.onclick = () => {
      if (id === shelfTab) return;
      shelfTab = id;
      store.set('shelfTab', id);
      clearTable();
      buildShelfTabs();
      // The sandbox starts with what we do: chosen over the table.
      if (id === 'sandbox') startAssembly('action');
    };
    tabs.append(b);
  }
  $('#shelf-jump').textContent = `${u.shelfTabs.experiments} ↓`;
  $('#setup').hidden = shelfTab !== 'sandbox';
  $('#presets').hidden = shelfTab !== 'experiments';
  $<HTMLInputElement>('#search').placeholder =
    shelfTab === 'sandbox' ? (tl(locale, 'main-search-sandbox')) : tl(locale, 'main-search-experiments');
  if (shelfTab === 'experiments') buildPresets();
}
// The experiment's title in the kitchen: the list of experiments scrolls (smoothly) to it — shown if filtered away.
/** The subject and grade tabs of the list set to where an experiment stands (kept, if they already show it). */
function tabsFor(p: Preset) {
  if (!presetSubjects(p).includes(presetSubject)) presetSubject = presetSubjects(p)[0] ?? presetSubject;
  if (!presetGradesIn(p, presetSubject).includes(presetGrade)) presetGrade = presetGradesIn(p, presetSubject)[0] ?? null;
}
$('#exp-title').onclick = () => {
  const p = presetGiven;
  if (!p) return;
  // (Already on the table: to the experiments' tab without clearing it.)
  shelfTab = 'experiments';
  store.set('shelfTab', shelfTab);
  if (store.get('shelf') === 'folded') store.set('shelf', 'open'), renderSide();
  buildShelfTabs();
  const cardOf = () => document.querySelector<HTMLElement>(`#presets-list .preset[data-id="${p.id}"]`);
  if (!cardOf()) {
    query = '';
    $<HTMLInputElement>('#search').value = '';
    tabsFor(p);
    buildPresets();
  }
  const card = cardOf();
  if (!card) return;
  card.scrollIntoView({ behavior: 'smooth', block: 'start' });
  card.classList.remove('flash');
  void card.offsetWidth;
  card.classList.add('flash');
};
// On a phone the panel stands below the scene: a button in the header goes down to the experiments.
$('#shelf-jump').onclick = () => {
  if (shelfTab !== 'experiments') clearTable();
  shelfTab = 'experiments';
  store.set('shelfTab', shelfTab);
  if (store.get('shelf') === 'folded') store.set('shelf', 'open'), renderSide();
  buildShelfTabs();
  $('#shelf').scrollIntoView({ behavior: 'smooth' });
};
/**
 * From the ready-made experiments to the sandbox or back: the table is cleared — no experiment, nothing
 * on it, the sandbox's choices as at the start, no report.
 */
function clearTable() {
  closeChooser();
  tableSet = false;
  preset = null;
  presetGiven = null;
  presetVals = {};
  prediction = null;
  plan = [];
  planTotal = 0;
  params = SANDBOX_START;
  lastHeater = params.heater!;
  speed = OPERATIONS[params.action].speed;
  $<HTMLSelectElement>('#speed').value = String(speed);
  $('#report').innerHTML = '';
  buildShelf();
  newSession();
}
function buildPresets() {
  const u = t();
  const tabs = $('#presets-tabs');
  tabs.innerHTML = '';
  // A search looks through all of them; otherwise a subject, then a grade (or those for everyone).
  tabs.hidden = !!query;
  const inSubject = PRESETS.filter((p) => presetSubjects(p).includes(presetSubject));
  // (An experiment stands under each grade its programmes put it in.)
  const gradesOf = (p: Preset) => presetGradesIn(p, presetSubject);
  const grades = [...new Set(inSubject.flatMap(gradesOf))].sort((a, b) => (a ?? 99) - (b ?? 99));
  if (!grades.includes(presetGrade)) presetGrade = grades[0] ?? null;
  const subjects = el('div', { className: 'subject-tabs' });
  for (const sub of ['physics', 'chemistry'] as const) {
    const b = el('button', { type: 'button', className: `subject-tab${sub === presetSubject ? ' selected' : ''}` }, u.subjects[sub]);
    b.onclick = () => {
      presetSubject = sub;
      store.set('subject', sub);
      buildPresets();
    };
    subjects.append(b);
  }
  tabs.append(subjects);
  for (const g of grades) {
    const b = el('button', { type: 'button', className: `chip${g === presetGrade ? ' selected' : ''}` }, g === null ? u.forEveryone : u.grade(g));
    b.onclick = () => {
      presetGrade = g;
      store.set('grade', g === null ? 'all' : String(g));
      buildPresets();
    };
    tabs.append(b);
  }
  const list = $('#presets-list');
  list.innerHTML = '';
  const formulas = new Map(LAB_KNOWLEDGE.formulas.map((f) => [f.id, f]));
  const found = (p: Preset) => [p.title, p.question, p.topic].some((x) => tr(x, locale).toLowerCase().includes(query));
  const graded = query ? PRESETS.filter(found) : inSubject.filter((x) => gradesOf(x).includes(presetGrade));
  // Those under one heading stand together (in the order the headings first come).
  const headOf = (p: Preset) => (query ? '' : presetTopicIn(p, presetSubject, locale).replace(TOPIC_NUMBER, ''));
  const heads = [...new Set(graded.map(headOf))];
  const shown = [...graded].sort((a, b) => heads.indexOf(headOf(a)) - heads.indexOf(headOf(b)));
  if (!shown.length) list.append(el('p', { className: 'muted small' }, u.presetsNone));
  // A topic's number: the one its experiments' programmes (of this subject and grade) give it most often; «Вступ» — the introduction.
  const numberOf = (name: string): number | 'intro' | null => {
    if (query) return null;
    const counts = new Map<number | 'intro', number>();
    for (const p of shown.filter((x) => headOf(x) === name))
      for (const x of presetPrograms(p)) {
        const c = getCurriculum(x.program);
        if (x.match === 'related' || c?.subject !== presetSubject || (x.grade !== undefined && x.grade !== presetGrade)) continue;
        const label = x.topic ?? x.item ?? '';
        const n = /^Тема\s*(\d+)\./.exec(label)?.[1];
        const key = n ? Number(n) : /^Вступ/.test(label) ? 'intro' : null;
        if (key !== null) counts.set(key, (counts.get(key) ?? 0) + 1);
      }
    return [...counts].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
  };
  // Folded topics are remembered (for this subject and grade).
  const folded = new Set<string>(((): string[] => {
    try {
      return JSON.parse(store.get('topics-folded') ?? '[]') as string[];
    } catch {
      return [];
    }
  })());
  let topic = '';
  let group: HTMLElement = list;
  const headingOf = (p: Preset) => (query ? `${presetSubjects(p).map((x) => u.subjects[x]).join(', ')} · ${p.grade === null ? u.forEveryone : u.grade(p.grade)} · ${tr(p.topic, locale)}` : headOf(p));
  for (const p of shown) {
    const heading = headingOf(p);
    if (heading !== topic) {
      topic = heading;
      // A topic: its heading (sticking to the top while its experiments scroll by) folds and unfolds them.
      const key = `${presetSubject}|${presetGrade}|${heading}`;
      const count = shown.filter((x) => headingOf(x) === heading).length;
      group = el('section', { className: `presets-group${!query && folded.has(key) ? ' folded' : ''}` });
      const head = el('button', { type: 'button', className: 'presets-topic' });
      const label = () => (group.classList.contains('folded') ? u.topicUnfold(count) : u.topicFold);
      head.innerHTML = `<span class="presets-topic-fold" aria-hidden="true">▾</span><span class="presets-topic-name">${escAttr(u.topicHead(heading, numberOf(heading)))}</span><span class="presets-topic-count" title="${escAttr(u.topicCount(count))}">${count}</span>`;
      head.setAttribute('aria-expanded', String(!group.classList.contains('folded')));
      head.title = label();
      const own = group;
      head.onclick = () => {
        const fold = !own.classList.contains('folded');
        // (Folding the topic it is in: back up to its heading, so the list does not jump away.)
        own.classList.toggle('folded', fold);
        if (fold) folded.add(key);
        else folded.delete(key);
        store.set('topics-folded', JSON.stringify([...folded]));
        head.setAttribute('aria-expanded', String(!fold));
        head.title = label();
        if (fold && own.getBoundingClientRect().top < 0) own.scrollIntoView({ block: 'start' });
      };
      group.append(head);
      list.append(group);
    }
    // The question with this language's defaults (in English the example city is another).
    const question = tr(withValues(p, defaultValues(p, locale)).question, locale);
    // Where it is in the programme: the formulas' curriculum quotes (newest programme first).
    const quotes = [...new Set(p.formulas.flatMap((id) => (formulas.get(id)?.curriculum ?? []).filter((c) => c.program === 'ua-nus-2023-holovko' && (!p.quoteHas || c.quote.includes(p.quoteHas))).map((c) => c.quote)))];
    // Which programmes it is in: a chip each (the exact wording on hover); "≈" — the same idea, another substance.
    const programs = presetPrograms(p)
      .map((x) => {
        const c = getCurriculum(x.program)!;
        const label = `${tr(c.short ?? c.name, locale)}${x.grade !== undefined ? ` · ${u.grade(x.grade)}` : ''}${x.item ? ` · ${x.item}` : ''}${x.match === 'related' ? ' ≈' : ''}`;
        const book = x.textbook ? getSource(x.textbook.source) : undefined;
        const hint = [x.topic, `«${x.quote}»`, book && x.textbook ? `${book.title.split('. —')[0]}: ${x.textbook.at}` : ''].filter(Boolean).join('\n');
        // The programme's chip opens its document; the textbook's page — the textbook.
        const doc = getSource(c.source)?.url;
        const chip = doc ? `<a class="program-chip" href="${escAttr(doc)}" target="_blank" rel="noopener" title="${escAttr(hint)}" data-program="${x.program}">${label}</a>` : `<span class="program-chip" title="${escAttr(hint)}" data-program="${x.program}">${label}</span>`;
        return `${chip}${x.topic ? `<span class="program-topic muted small">${escAttr(x.topic)}${x.textbook ? ` · ${sourceLink(x.textbook.source, x.textbook.at)}` : ''}</span>` : ''}`;
      })
      .join('');
    // The topic of the programme it is in (of this subject first): «Тема 3. Взаємодія тіл. Сили в природі».
    const progs = presetPrograms(p).filter((x) => x.match !== 'related');
    const topicOf = (x: (typeof progs)[number]) => x.topic ?? (x.item?.startsWith('Тема') ? x.item : undefined);
    // (A programme's topic is quoted in its own language: to those reading in another — the experiment's own topic.)
    const topicLine = [...progs.filter((x) => getCurriculum(x.program)?.subject === presetSubject), ...progs].filter((x) => getCurriculum(x.program)?.language === locale).map(topicOf).find(Boolean)?.replace(TOPIC_NUMBER, '') ?? tr(p.topic, locale);
    // The programmes in one line, cut with «…»; opened — each with its topic and the textbook's page.
    const programLine = presetPrograms(p).map((x) => `${tr(getCurriculum(x.program)!.short ?? getCurriculum(x.program)!.name, locale)}${x.grade !== undefined ? ` · ${u.grade(x.grade)}` : ''}`).join(', ');
    const card = el('article', { className: `preset${preset && presetGiven?.id === p.id ? ' current' : ''}` });
    card.dataset['id'] = p.id;
    card.innerHTML = `<div class="preset-side"><div class="preset-ic">${icon(OPERATIONS[p.params.action].icon, 'ic')}</div><button type="button" class="preset-more-btn" aria-haspopup="dialog" title="${escAttr(u.presetMore)}" aria-label="${escAttr(u.presetMore)}">ⓘ</button></div>
      <div><h4>${tr(p.title, locale)}</h4><p class="preset-q" title="${escAttr(question)}">${question}</p>${quotes.length && p.grade !== null ? `<p class="muted small preset-quote">${u.inProgramme}: «${quotes.join(' ')}»</p>` : ''}${topicLine ? `<p class="preset-topic small"><span class="muted">${u.topic}:</span> ${escAttr(topicLine)}</p>` : ''}${programs ? `<details class="programs"><summary><span class="muted">${u.programs}:</span> <span class="programs-line">${escAttr(programLine)}</span></summary><div class="programs-all">${programs}</div></details>` : ''}</div>`;
    const go = el('button', { type: 'button', className: 'primary preset-go' }, u.presetStart);
    go.onclick = () => {
      startPreset(p);
      // The kitchen's top to the top of the screen, whatever the screen.
      void glideToTop($('.kitchen'));
    };
    card.append(go);
    // The full description: a page of a lab notebook, in the middle of the screen.
    card.querySelector<HTMLButtonElement>('.preset-more-btn')!.onclick = () => openLabSheet(p);
    group.append(card);
  }
}

/** «Тема 3. Взаємодія тіл» → «Взаємодія тіл»: the number belongs to the programme's own order. */
/**
 * Everything about a ready-made experiment before it starts, written as a lab work is written in a notebook:
 * its number (in the programme that numbers it), title, topic, aim, equipment, the course of the work, how the
 * results are worked out, and a place for the conclusion; the programmes it is in at the foot of the page.
 */
function labSheetHtml(p: Preset, running = false): string {
  return labSheetHtmlIn(p, locale, { running, predicting: unspoiled(guidedPlan(p), p).hidden > 0 });
}
let labSheetFor: Preset | null = null;
/** The page is written by hand; it can be read in print instead (remembered). */
function renderLabSheetHand() {
  const printed = store.get('sheet') === 'print';
  const u = t().details;
  $('.lab-sheet').classList.toggle('printed', printed);
  const b = $('#lab-sheet-hand');
  b.textContent = printed ? u.handwritten : u.printed;
  b.setAttribute('aria-pressed', String(printed));
}
function openLabSheet(p: Preset, running = false) {
  // Its steps are worded by its module: that comes first.
  if (!presetLoaded(p)) return void loadPreset(p).then(() => openLabSheet(p, running), (e: unknown) => console.error(e));
  labSheetFor = p;
  $('#lab-sheet-body').innerHTML = labSheetHtml(p, running);
  renderLabSheetHand();
  $<HTMLDialogElement>('#lab-sheet').showModal();
}
$('#lab-sheet-hand').onclick = () => {
  store.set('sheet', store.get('sheet') === 'print' ? 'hand' : 'print');
  renderLabSheetHand();
};
$('#lab-sheet-close').onclick = () => $<HTMLDialogElement>('#lab-sheet').close();
// (The running one: its steps as they are; those that tell the answer stay hidden until it is given.)
$('#exp-sheet').onclick = () => preset && openLabSheet(preset, true);
$('#lab-sheet').addEventListener('click', (e) => {
  const dlg = $<HTMLDialogElement>('#lab-sheet');
  // A click past the page (on the backdrop) closes it.
  if (e.target === dlg) return dlg.close();
  if ((e.target as HTMLElement).closest('[data-ls-start]') && labSheetFor) {
    dlg.close();
    startPreset(labSheetFor);
  }
});

function startPreset(chosen: Preset, chosenValues: PresetValues = {}) {
  goOnReset();
  // The experiment's module and picture come when it opens (chunks of their own): it starts once they are here.
  if (!presetLoaded(chosen)) return void loadPreset(chosen).then(() => startPreset(chosen, chosenValues), (e: unknown) => console.error(e));
  closeChooser();
  // (A place's example follows the language: Kyiv, New York.)
  const values = { ...defaultValues(chosen, locale), ...chosenValues };
  // Chosen on a page of the site (the catalogue, the library): to the lab, on the experiment's address (the browser's "back" returns there).
  if (onCatalog || libraryTab || onAbout) {
    onCatalog = false;
    libraryTab = null;
    onAbout = false;
    renderLibrary();
    renderAbout();
    if (onServer) window.history.pushState(null, '', siteHref(pagePath({ page: 'experiment', id: chosen.id }, locale)));
    window.scrollTo(0, 0);
  }
  tableSet = true;
  presetGiven = chosen;
  presetVals = chosenValues;
  // Built with the values chosen under the scene (its amounts, materials), within its own frame.
  const given = withValues(chosen, { ...values, ...drawnValues(chosen) });
  // Led step by step: what goes in first, the operation, the rest — no "Start" (see guidedPlan).
  const p: Preset = { ...given, guided: true, plan: guidedPlan(given) };
  delete (p as { setup?: unknown }).setup;
  preset = p;
  prediction = null;
  plan = [...(p.plan ?? [])];
  planTotal = plan.length;
  params = p.params;
  if (params.heater) lastHeater = params.heater;
  if (params.cooler && !COOLERS[params.cooler.id].spec.hot) lastCooler = params.cooler;
  if (params.supply) lastSupply = params.supply;
  // (The prediction / goal card is put aside for now: nothing is expected there.)
  expectKind = 'none';
  speed = OPERATIONS[p.params.action].speed;
  $<HTMLSelectElement>('#speed').value = String(speed);
  buildShelf();
  // The list's tabs show where the opened experiment stands (it may come by a link from another grade or subject).
  tabsFor(chosen);
  buildPresets();
  buildExpect();
  newSession();
  presetSetup();
  // No motion: no prediction asked — the answer comes with the result; the steps run by themselves.
  if (instant()) {
    answerShown = p.id;
    goOnByItself();
  }
  // On a phone: the kitchen ready for the experiment — the scene, its step on the table, the panel folded to its tab.
  if (phone()) {
    $('.kitchen').classList.add('panel-folded');
    renderGrip();
    toGame(() => {}, false);
  }
  else if (matchMedia('(max-width: 900px)').matches) void glideToTop($('.kitchen'));
}
/** What a ready-made experiment puts into the vessel before the start (hot water, a block from boiling water). */
function presetSetup() {
  for (const s of preset?.setup ?? []) {
    if (s.kind === 'fresh') continue;
    const entry = session.apply(stepCommand(s, params));
    if (entry.ok && s.kind === 'add') stepAdds.push({ what: s.label ?? SUBSTANCES[s.substance].name, mass: s.mass });
  }
  if (preset?.setup?.length) {
    boardEpoch++;
    buildAdd();
    render();
  }
}

/** Apply an offered change: the vessel moves on with its contents and the experiment goes on at once. */
function applyFix(f: LabFix) {
  params = f.params;
  if (params.heater) lastHeater = params.heater;
  if (params.cooler && !COOLERS[params.cooler.id].spec.hot) lastCooler = params.cooler;
  if (params.supply) lastSupply = params.supply;
  stepChanged();
  running = true;
  lastFrame = 0;
  render();
}

// ---------- recordings: save, replay, share ----------
let replaying: { readonly rec: Recording; index: number; step: ReplayStep } | null = null;
let savingName: string | null = null;
let recordsNote = '';
const loadRecords = (): Recording[] => {
  try {
    const x = JSON.parse(store.get('recordings') ?? '[]') as unknown[];
    return x.map((r) => parseRecording(JSON.stringify(r))).flatMap((r) => (r.ok ? [r.recording] : []));
  } catch {
    return [];
  }
};
const saveRecords = (list: readonly Recording[]) => store.set('recordings', JSON.stringify(list));

/** The steps of the experiment so far, the current one included (as it is now). */
function stepsSoFar() {
  const steps = history.map((h) => ({ params: h.params, result: h.result, status: h.status }));
  if (doneRecord) steps.push({ params: doneRecord.params, result: { ...doneRecord.result, log: session.result().log }, status: doneRecord.status });
  else if (stepElapsed() > 0 || stepAdds.length) {
    const result = session.result(labGoalReached(stepP, session.state));
    steps.push({ params: stepP, result, status: labStatus(stepP, result, simulation, warnings) });
  }
  return steps;
}
function saveRecording(name: string): string {
  const steps = stepsSoFar();
  if (!steps.length) return t().rec.empty;
  const rec = recordingOf(name.trim() || labSubject(params, locale), steps);
  saveRecords([rec, ...loadRecords()]);
  return t().rec.saved(rec.name);
}

/** Replay a recording on the page: the first step from a fresh setup, then each from where the last ended. */
function startReplay(rec: Recording) {
  // A step of an experiment not opened yet: the experiments come first (a command is known by its module).
  const unknown = rec.steps.some((st) => st.commands.some((x) => !LAB_COMMANDS.some((h) => h.type === x.command.type)));
  if (unknown) return void loadAllExperiments().then(() => startReplay(rec), (e: unknown) => console.error(e));
  closeChooser();
  tableSet = true;
  preset = null;
  plan = [];
  closeRef();
  params = rec.steps[0]!.params;
  history = [];
  pendingAdds = [];
  points = { sample: [], vessel: [], source: [] };
  lastPointAt = -Infinity;
  buildShelf();
  beginReplayStep(rec, 0, null);
}
function beginReplayStep(rec: Recording, index: number, from: SystemState | null) {
  const step = replayStep(rec.steps[index]!, from, simulation, commands, 10);
  params = step.params;
  if (params.heater) lastHeater = params.heater;
  if (params.cooler && !COOLERS[params.cooler.id].spec.hot) lastCooler = params.cooler;
  if (params.supply) lastSupply = params.supply;
  beginStep({ state: step.session.state, warnings: [] });
  // beginStep made a new session; the replay's own one carries the recorded actions.
  session = step.session;
  replaying = { rec, index, step };
  running = true;
  setChart(false);
  lastFrame = 0;
  buildShelf();
  render();
}
function nextReplayStep() {
  const r = replaying;
  if (!r || running) return;
  // What was done in the pause after this step (salt on the ice…).
  const before = session.result().log.length;
  r.step.finish();
  const fin = session.result().log;
  const lastE = fin[fin.length - 1];
  if (fin.length > before && lastE?.ok && lastE.command.type === 'lab.weigh') lastWeigh = { at: session.state.time, step: session };
  for (const e of session.result().log.slice(before)) {
    if (e.ok && e.command.type === 'thermal.add') pendingAdds.push({ what: SUBSTANCES[e.command.substance as SubstanceId].name, mass: e.command.mass });
  }
  if (r.index + 1 >= r.rec.steps.length) {
    recordsNote = t().rec.replayDone(r.rec.name);
    replaying = null;
    renderRecords();
    return render();
  }
  closeStep();
  const from = session.state;
  beginReplayStep(r.rec, r.index + 1, from);
}

function download(rec: Recording) {
  const blob = new Blob([JSON.stringify(rec, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${rec.name.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'spark'}.spark.json`;
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function renderRecords() {
  const u = t().rec;
  const box = $('#records');
  const list = loadRecords();
  box.innerHTML = '';
  if (savingName !== null) {
    const input = el('input', { type: 'text', value: savingName, placeholder: u.namePlaceholder });
    const ok = el('button', { type: 'button', className: 'primary' }, u.saveConfirm);
    const no = el('button', { type: 'button' }, u.cancel);
    const save = () => {
      recordsNote = saveRecording(input.value);
      savingName = null;
      renderRecords();
    };
    ok.onclick = save;
    input.onkeydown = (e) => e.key === 'Enter' && save();
    no.onclick = () => {
      savingName = null;
      renderRecords();
    };
    box.append(el('div', { className: 'rec-save' }, input, ok, no));
    window.setTimeout(() => input.select(), 0);
  } else {
    const b = el('button', { type: 'button', className: 'rec-save-btn' }, u.save);
    b.disabled = !history.length && stepElapsed() <= 0 && !doneRecord;
    b.onclick = () => {
      savingName = labSubject(params, locale);
      renderRecords();
    };
    box.append(b);
  }
  if (recordsNote) box.append(el('p', { className: 'muted small' }, recordsNote));
  box.append(el('h4', { className: 'rec-title' }, u.title));
  if (!list.length) box.append(el('p', { className: 'muted small' }, u.empty));
  const ul = el('ul', { className: 'rec-list' });
  for (const [i, r] of list.entries()) {
    const ops = r.steps.map((s) => tr(OPERATIONS[s.params.action].label, locale).replace('…', '')).join(' → ');
    const play = el('button', { type: 'button', className: 'primary' }, u.replay);
    play.onclick = () => startReplay(r);
    const file = el('button', { type: 'button' }, u.download);
    file.onclick = () => download(r);
    const del = el('button', { type: 'button', title: tl(locale, 'main-delete') }, u.remove);
    del.onclick = () => {
      saveRecords(list.filter((_, j) => j !== i));
      renderRecords();
    };
    ul.append(el('li', {}, el('div', { className: 'rec-name' }, r.name), el('div', { className: 'muted small' }, `${u.steps(r.steps.length)}: ${ops}`), el('div', { className: 'rec-buttons' }, play, file, del)));
  }
  box.append(ul);
  const imp = el('input', { type: 'file', accept: '.json,application/json', className: 'rec-file' });
  imp.onchange = async () => {
    const f = imp.files?.[0];
    if (!f) return;
    const r = parseRecording(await f.text());
    recordsNote = r.ok ? u.saved(r.recording.name) : u.importBad(r.reason);
    if (r.ok) saveRecords([r.recording, ...list]);
    renderRecords();
  };
  box.append(el('label', { className: 'rec-import' }, el('span', {}, u.import), imp));
}

// ---------- reference card ----------
let refTarget: RefTarget | null = null;
function openRef(target: RefTarget) {
  refTarget = target;
  $('#ref-body').innerHTML = referenceHtml(target, { locale, level });
  const r = $('#ref');
  r.classList.add('open');
  r.setAttribute('aria-hidden', 'false');
  $('#ref-body').scrollTop = 0;
  $<HTMLButtonElement>('#ref-close').focus();
}
function closeRef() {
  refTarget = null;
  const r = $('#ref');
  r.classList.remove('open');
  r.setAttribute('aria-hidden', 'true');
}
/** "substance:water", "equipment:pot", "component:sodium-chloride" → what to show. */
function refFor(key: string): RefTarget | null {
  const [kind, id] = key.split(':') as [string, string];
  if (kind === 'substance' && id in SUBSTANCES) return { kind: 'substance', item: SUBSTANCES[id as SubstanceId] };
  if (kind === 'component' && id in COMPONENTS) return { kind: 'component', id: id as keyof typeof COMPONENTS };
  const eq = EQUIPMENT.find((e) => e.id === id);
  return kind === 'equipment' && eq ? { kind: 'equipment', item: eq } : null;
}
document.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-ref]');
  if (!b) return;
  const target = refFor(b.dataset['ref']!.includes(':') ? b.dataset['ref']! : `component:${b.dataset['ref']}`);
  if (target) openRef(target);
});
$('#ref-close').onclick = closeRef;
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && refTarget) closeRef();
});

// ---------- side panel: fold / unfold ----------
// Both side panels fold from a button in their own header row into a narrow strip that opens them again.
function renderSide() {
  const u = t();
  const folded = store.get('side') === 'folded';
  $('.main').classList.toggle('side-folded', folded);
  const b = $<HTMLButtonElement>('#side-toggle');
  b.textContent = '⇥';
  b.title = u.sideFold;
  b.setAttribute('aria-label', u.sideFold);
  b.setAttribute('aria-expanded', String(!folded));
  $('#side-open').textContent = u.sideUnfold;
  const shelfFolded = store.get('shelf') === 'folded' && !document.documentElement.classList.contains('phone');
  $('.app').classList.toggle('shelf-folded', shelfFolded);
  $('#shelf').classList.toggle('folded', shelfFolded);
  const f = $<HTMLButtonElement>('#shelf-fold');
  f.textContent = '⇤';
  f.title = u.shelfFold;
  f.setAttribute('aria-label', u.shelfFold);
  f.setAttribute('aria-expanded', String(!shelfFolded));
  $('#shelf-open').textContent = u.shelfUnfold;
}
const flip = (key: string) => () => {
  store.set(key, store.get(key) === 'folded' ? 'open' : 'folded');
  renderSide();
};
$('#side-toggle').onclick = flip('side');
$('#side-open').onclick = flip('side');
$('#shelf-fold').onclick = flip('shelf');
$('#shelf-open').onclick = flip('shelf');

// ---------- a phone: the scene takes the screen ----------
/**
 * A phone (a touch screen, small): the experiments and the settings are a drawer on the right, closed till ☰; the
 * scene fills the screen's height with the steps beside it; a start or a step first folds the header and scrolls to
 * the scene, and only then moves anything; the bubble folds away while a step moves. Held upright, the lab asks for
 * the phone on its side.
 */
/**
 * The experiment's panel on a phone: all of the kitchen but the scene, laid over the wall right of the scene (the
 * protocol, the prediction and «Пояснити» stay under it, as on a computer, and open). Dragged by its grip it grows over the scene or shrinks to the grip alone; a tap on the
 * grip folds it or opens it. Its width is kept.
 */
const expPanel = document.createElement('div');
expPanel.id = 'exp-panel';
expPanel.className = 'exp-panel';
expPanel.innerHTML = `<button type="button" class="exp-grip"><span></span></button><div class="exp-panel-body"></div>`;
const KITCHEN_ORDER = [...$('.kitchen').children];
/** Narrower than this, a dragged panel folds to its grip. */
const PANEL_FOLD = 120;
function placePanel() {
  const kitchen = $('.kitchen');
  if (phone()) {
    expPanel.querySelector('.exp-panel-body')!.append(...KITCHEN_ORDER.filter((e) => e.id !== 'scene'));
    kitchen.append(expPanel);
  } else if (expPanel.parentElement) {
    expPanel.remove();
    kitchen.classList.remove('panel-gone');
    kitchen.append(...KITCHEN_ORDER);
  }
  const kept = store.get('panel-w');
  kitchen.classList.toggle('panel-folded', store.get('panel') === 'folded');
  kitchen.style.setProperty('--panel-drag', kept ? `${kept}px` : '');
  renderGrip();
}
function renderGrip() {
  const folded = $('.kitchen').classList.contains('panel-folded');
  const grip = expPanel.querySelector<HTMLButtonElement>('.exp-grip')!;
  grip.title = tl(locale, folded ? 'main-panel-open' : 'main-panel-fold');
  grip.setAttribute('aria-expanded', String(!folded));
}
{
  const grip = expPanel.querySelector<HTMLButtonElement>('.exp-grip')!;
  let from: { x: number; w: number } | null = null;
  let moved = false;
  grip.onpointerdown = (e) => {
    grip.setPointerCapture(e.pointerId);
    const kitchen = $('.kitchen');
    from = { x: e.clientX, w: kitchen.classList.contains('panel-folded') ? 0 : expPanel.getBoundingClientRect().width };
    moved = false;
  };
  grip.onpointermove = (e) => {
    if (!from) return;
    const kitchen = $('.kitchen');
    if (!moved && Math.abs(e.clientX - from.x) < 6) return;
    moved = true;
    const w = Math.max(0, Math.min(kitchen.clientWidth - 60, from.w + from.x - e.clientX));
    kitchen.classList.add('panel-dragged');
    kitchen.classList.toggle('panel-folded', w < PANEL_FOLD);
    if (w >= PANEL_FOLD) kitchen.style.setProperty('--panel-drag', `${w}px`);
  };
  const drop = () => {
    if (!from) return;
    const kitchen = $('.kitchen');
    kitchen.classList.remove('panel-dragged');
    if (!moved) kitchen.classList.toggle('panel-folded');
    // Folded by a drag, it keeps the width it had before: a tap opens it as it was.
    else if (kitchen.classList.contains('panel-folded') && from.w >= PANEL_FOLD) kitchen.style.setProperty('--panel-drag', `${from.w}px`);
    const w = kitchen.style.getPropertyValue('--panel-drag');
    store.set('panel', kitchen.classList.contains('panel-folded') ? 'folded' : 'open');
    if (w) store.set('panel-w', String(parseInt(w, 10)));
    from = null;
    renderGrip();
  };
  grip.onpointerup = drop;
  grip.onpointercancel = drop;
}
function placePhone() {
  document.documentElement.classList.toggle('phone', phone());
  // The settings: in the drawer on a phone, in the header elsewhere.
  const prefs = $('.prefs');
  const home = phone() ? $('#drawer-prefs') : $('header.top');
  if (prefs.parentElement !== home) home.append(prefs);
  placePanel();
  if (!phone()) {
    openDrawer(false);
    document.documentElement.classList.remove('playing');
  }
  renderSide();
}
function renderDrawer() {
  const open = $('#shelf').classList.contains('drawer-open');
  $('#drawer-toggle').setAttribute('aria-expanded', String(open));
  $('#drawer-toggle').title = tl(locale, open ? 'main-drawer-close' : 'main-drawer-open');
  $('#drawer-toggle').textContent = open ? '✕' : '☰';
  $('#shelf').classList.toggle('settings', drawerSettings);
  $('#drawer-settings').textContent = tl(locale, drawerSettings ? 'main-drawer-experiments' : 'main-drawer-settings');
}
/** The drawer opened (on the experiments, always) or closed. */
function openDrawer(open: boolean) {
  $('#shelf').classList.toggle('drawer-open', open);
  $('#drawer-shade').hidden = !open;
  if (open) {
    drawerSettings = false;
    if (shelfTab !== 'experiments') {
      shelfTab = 'experiments';
      store.set('shelfTab', shelfTab);
      buildShelfTabs();
    }
    // The experiment open now, in the middle of the list (its topic unfolded for it, not remembered): its topic's heading on top.
    const current = document.querySelector<HTMLElement>('#presets-list .preset.current');
    if (current) {
      const group = current.closest('.presets-group');
      group?.classList.remove('folded');
      group?.querySelector('.presets-topic')?.setAttribute('aria-expanded', 'true');
      current.scrollIntoView({ block: 'center' });
    }
  }
  renderDrawer();
}
$('#drawer-toggle').onclick = () => openDrawer(!$('#shelf').classList.contains('drawer-open'));
$('#drawer-shade').onclick = () => openDrawer(false);
// The drawer swiped to the right closes, as it came.
{
  let x0: number | null = null;
  const shelf = $('#shelf');
  shelf.addEventListener('touchstart', (e) => (x0 = e.touches[0]?.clientX ?? null), { passive: true });
  shelf.addEventListener('touchmove', (e) => {
    const dx = (e.touches[0]?.clientX ?? 0) - (x0 ?? 0);
    if (x0 !== null && phone() && dx > 0) shelf.style.transform = `translateX(${dx}px)`;
  }, { passive: true });
  shelf.addEventListener('touchend', (e) => {
    const dx = (e.changedTouches[0]?.clientX ?? 0) - (x0 ?? 0);
    shelf.style.transform = '';
    if (x0 !== null && phone() && dx > 80) openDrawer(false);
    x0 = null;
  });
}
// A link in the drawer (all the experiments, the library, about, a bug): the drawer closes as the page goes there.
$('#drawer-prefs').addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('a, button:not(#sound):not(#music)')) openDrawer(false);
});
$('#drawer-settings').onclick = () => {
  drawerSettings = !drawerSettings;
  renderDrawer();
};
/**
 * A start or a step on a phone: the drawer closes, the header folds, the page scrolls smoothly to the scene — and
 * only when it is there does the step begin (its motion is seen from its start), the bubble folded meanwhile.
 */
function toGame(action: () => void, step = true) {
  if (!phone()) return action();
  openDrawer(false);
  document.documentElement.classList.add('playing');
  document.documentElement.classList.remove('head-shown');
  steering = true;
  const run = () => {
    steering = false;
    document.documentElement.classList.remove('head-shown');
    if (step) {
      scene.fold(true);
      foldedForStep = true;
    }
    action();
    render();
  };
  const top = Math.max(0, $('.kitchen').getBoundingClientRect().top + window.scrollY - 2);
  if (Math.abs(window.scrollY - top) < 4) return run();
  void glide(top).then(run);
}
// Held upright: the lab asks for the phone on its side (where the browser can, it turns the screen itself).
const orientation = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
$('#rotate-go').hidden = !orientation?.lock || !document.documentElement.requestFullscreen;
$('#rotate-go').onclick = () => {
  void document.documentElement
    .requestFullscreen()
    .then(() => orientation.lock?.('landscape'))
    .catch(() => {});
};
// The header folded over the scene comes back on a scroll up away from it (with the experiment's name), and goes on a
// scroll down — and whenever the scene is back at the screen's top. A scroll counts once it has gone some way one way
// (Safari bounces and its bars move a few pixels at a time).
{
  let lastY = window.scrollY;
  let travel = 0;
  const html = document.documentElement;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const dy = y - lastY;
    lastY = y;
    // (The page's own scroll to the scene shows nothing.)
    if (!phone() || steering) return void (travel = 0);
    if ($('.kitchen').getBoundingClientRect().top > -HEAD_AWAY) {
      html.classList.remove('head-shown');
      return void (travel = 0);
    }
    travel = Math.sign(dy) === Math.sign(travel) ? travel + dy : dy;
    if (travel < -HEAD_SCROLL) html.classList.add('head-shown');
    else if (travel > HEAD_SCROLL / 3) html.classList.remove('head-shown');
  }, { passive: true });
}
// Scrolled away from the experiment (most of it off the screen): a button back up to it — on a phone, as a start
// does (the header folded, the scene filling the screen).
{
  const up = $<HTMLButtonElement>('#to-kitchen');
  new IntersectionObserver(([e]) => (up.hidden = !e || e.intersectionRatio >= 0.3 || e.boundingClientRect.top > 0 || !e.boundingClientRect.height), { threshold: [0, 0.3] }).observe($('.kitchen'));
  up.onclick = () => {
    if (phone()) return toGame(() => {}, false);
    void glideToTop($('.kitchen'));
  };
}
PHONE.addEventListener('change', placePhone);
placePhone();

/** A setting turned (by its button or in the console): kept, and what it changes changed now. */
function labSetting(k: Switch, on: boolean) {
  setOn(k, on);
  // The speaker gone: a scene that plays ends, and he stops talking.
  if (k === 'speaker' && !on) {
    idleAct = null;
    idleLine = -1;
    hush();
    window.clearTimeout(sayTimer);
  }
  // No motion from now on: a ready-made experiment goes on to its result by itself.
  if (k === 'motion' && !on && preset) {
    answerShown = preset.id;
    goOnByItself();
  }
  if (k === 'music') {
    setMusic(on);
    renderMusic();
  }
  render();
}
// ---------- console ----------
const labConsole = createConsole({
  locale: () => locale,
  params: () => params,
  started: () => experimentStarted(),
  setAction: (a) => setAction(a),
  choose(next, kind) {
    if (next.heater) lastHeater = next.heater;
    if (next.cooler) lastCooler = next.cooler;
    if (next.supply) lastSupply = next.supply;
    if (kind === 'experiment') {
      tableSet = true;
      // Another substance, vessel or conditions: a new, free experiment.
      preset = null;
      plan = [];
      params = fitChoices(next);
      buildShelf();
      newSession();
      return;
    }
    params = experimentStarted() ? next : fitChoices(next);
    stepChanged();
  },
  setSpeed(x) {
    speed = x;
    $<HTMLSelectElement>('#speed').value = String(x);
  },
  setKnob(x) {
    if (!knobTurns()) return false;
    knob.value = x;
    knobChanged(x);
    return true;
  },
  toggleStart: () => toggleStart(),
  isRunning: () => running,
  reset: () => resetExperiment(),
  add: (id, grams, tempC, frozen) => addPortion(id, grams, tempC, frozen),
  addable: () => addableTo(session.state, commands),
  predict(minutes) {
    expectKind = 'prediction';
    expectMinutes = minutes;
    buildExpect();
  },
  status() {
    const u = t();
    const b = sample();
    const lines = [`${u.time}: ${formatDuration(Math.floor(session.state.time), locale)}`];
    if (b) {
      lines.push(`${tr(b.state.mixture && b.label ? b.label : substance().name, locale)}: ${formatQuantity(b.state.temperature, 'K', { locale, level: 'school' })}`);
      const s = b.state.solidFraction ?? 0;
      if (s > 0) lines.push(u.solidShare(Math.round(s * 100)));
      const mix = b.state.mixture;
      if (mix && mix.water - mix.ice > 1e-9) lines.push(...solutionLines(mix, b.state.temperature));
      const lost = (b.state.boiledOff ?? 0) + (b.state.evaporated ?? 0);
      if (lost > 1e-4) lines.push(u.boiledOff(formatQuantity(lost, 'kg', { locale, level: 'school' })));
    }
    const sup = Object.values(session.state.entities).find(isSupply);
    if (sup) lines.push(`${u.current}: ${formatQuantity(sup.state.current, 'A', { locale, level: 'school' })}${sup.state.resistance !== null ? ` · ${formatQuantity(sup.state.resistance, 'Ω', { locale, level: 'school' })}` : ''}`);
    lines.push(`${u.setup}: ${labSubject(params, locale, session.state)}`);
    lines.push(running ? (tl(locale, 'main-running')) : finished ? (tl(locale, 'main-step-done')) : tl(locale, 'main-paused'));
    return lines;
  },
  explain: () => explain(),
  openRef(key) {
    const target = refFor(key);
    if (target) openRef(target);
    return !!target;
  },
  startPreset: (p) => startPreset(p),
  scenes: () => ACTS.map((a) => a.name),
  news: () => byTheWay(),
  setting: (k, on) => labSetting(k, on),
  weigh: (sc) => weighNow(sc ?? scale),
  voices: () => VOICE_IDS.map((v) => `${v}${v === currentVoice() ? ' ◀' : ''} — ${t().voice.names[v]}`),
  voice(v) {
    if (!(VOICE_IDS as string[]).includes(v)) return false;
    voiceSel.value = v;
    voiceSel.onchange?.(new Event('change'));
    return true;
  },
  level: () => measureNow({ type: 'lab.read-level', vessel: params.vessel, size: params.size }),
  hang: (id, grams, into) => measureNow({ type: 'lab.hang', substance: id, mass: grams / 1000, into }),
  save: (name) => {
    const note = saveRecording(name);
    renderRecords();
    return note;
  },
  records: () => loadRecords().map((r) => `${r.name} — ${t().rec.steps(r.steps.length)}`),
  replay(n) {
    const r = loadRecords()[n - 1];
    if (r) startReplay(r);
    return !!r;
  },
  playScene(name) {
    const a = ACTS.find((x) => x.name === name);
    if (!a) return;
    // Played at once, as if he got bored right now (the next key or click still ends it).
    const u = t();
    const idea = PRESETS[Math.floor(Math.random() * PRESETS.length)]!;
    idleAct = { ...a, lines: a.name === 'chalk' ? u.idle.chalk(tr(idea.title, locale)) : u.idle[a.name], started: performance.now() };
    lastActName = a.name;
    idleLine = 0;
    render();
  },
});
// A dock at the bottom of the window: slides up, its top edge is a handle to drag it taller or lower.
$('#console-wrap').append(labConsole);
let consoleHeight = Number(store.get('console-h')) || 260;
const clampConsole = (h: number) => Math.round(Math.max(120, Math.min(window.innerHeight * 0.85, h)));
function layoutConsole() {
  const open = $('#console-wrap').classList.contains('open');
  consoleHeight = clampConsole(consoleHeight);
  document.documentElement.style.setProperty('--console-h', `${consoleHeight}px`);
  // Room at the end of the page, so the dock never hides the last lines.
  document.body.style.paddingBottom = open ? `${consoleHeight}px` : '';
  document.body.classList.toggle('console-open', open);
}
function setConsole(open: boolean) {
  const wrap = $('#console-wrap');
  wrap.classList.toggle('open', open);
  wrap.setAttribute('aria-hidden', String(!open));
  $('#console-toggle').setAttribute('aria-expanded', String(open));
  store.set('console', open ? 'open' : 'closed');
  layoutConsole();
  if (open) wrap.querySelector('input')?.focus();
}
$('#console-toggle').onclick = () => setConsole(!$('#console-wrap').classList.contains('open'));
$('#console-wrap').addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    setConsole(false);
    $<HTMLButtonElement>('#console-toggle').focus();
  }
});
const grip = $('#console-grip');
grip.addEventListener('pointerdown', (e) => {
  grip.setPointerCapture(e.pointerId);
  const move = (ev: PointerEvent) => {
    consoleHeight = clampConsole(window.innerHeight - ev.clientY);
    layoutConsole();
  };
  const up = () => {
    grip.removeEventListener('pointermove', move);
    store.set('console-h', String(consoleHeight));
  };
  grip.addEventListener('pointermove', move);
  grip.addEventListener('pointerup', up, { once: true });
  grip.addEventListener('pointercancel', up, { once: true });
});
grip.addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
  consoleHeight = clampConsole(consoleHeight + (e.key === 'ArrowUp' ? 30 : -30));
  layoutConsole();
  store.set('console-h', String(consoleHeight));
  e.preventDefault();
});
window.addEventListener('resize', layoutConsole);
setConsole(store.get('console') === 'open');

// ---------- wiring ----------
$('#quiz').addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('button[data-renew]')) return renew();
  // Going on after the answer (the block under it; go-on.ts).
  if (goOnClick(e.target as HTMLElement, { add: () => openAdding(), action: () => startAssembly('action', true), start: () => toGame(() => ((lookingAt = null), toggleStart())), repeat: repeatWithOtherConditions })) return;
  if ((e.target as HTMLElement).closest('button[data-rechoose]')) {
    // The prediction opened again: all the choices, to pick anew.
    picked = { key: '', ids: [] };
    prediction = null;
    return render();
  }
  const step = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-plan]');
  if (step) {
    // The experiment begins: back up to the working view (the button was brought up from the bottom of the page).
    if (!phone() && plan.length === planTotal) void glideToTop($('.kitchen'));
    return toGame(nextPlanStep);
  }
  // An optional part skipped: on to the next one (or the conclusion); a part that follows it up goes with it.
  if ((e.target as HTMLElement).closest('button[data-skip]') && plan.length) {
    const starts = (s: ProtocolStep | undefined) => s?.kind === 'bench' && !!s.optional;
    const after = (from: number) => {
      let i = from + 1;
      while (i < plan.length && !starts(plan[i])) i++;
      return i;
    };
    let end = after(0);
    const followsUp = (s: ProtocolStep | undefined) => s?.kind === 'bench' && !!s.followUp;
    while (end < plan.length && followsUp(plan[end])) end = after(end);
    planTotal -= end;
    plan = plan.slice(end);
    return render();
  }
  if ((e.target as HTMLElement).closest('button[data-show-answer]') && preset) {
    answerShown = preset.id;
    answerPreset();
    return render();
  }
  if (preset?.guided && !plan.length) {
    const pick = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-choice]');
    if (!pick) return;
    // The conclusion of the procedure: what the table says — judged against the run.
    prediction = { preset: preset.id, choice: pick.dataset['choice']! };
    answerPreset();
    return render();
  }
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-choice]');
  const q = quizNow();
  if (!b || !q) return;
  const id = b.dataset['choice']!;
  if (picked.key !== q.key) picked = { key: q.key, ids: [] };
  if (q.predict) {
    picked.ids = [id];
    prediction = { preset: preset!.id, choice: id };
  } else if (!picked.ids.includes(id)) picked.ids.push(id);
  render();
});
$('#offer').addEventListener('click', (e) => {
  const target = (e.target as HTMLElement).closest<HTMLElement>('[data-fix], [data-stop], [data-plan]');
  if (!target) return;
  if (target.dataset['stop']) return stop();
  if (target.dataset['plan']) return toGame(nextPlanStep);
  const f = Array.isArray(fixes) ? fixes[Number(target.dataset['fix'])] : undefined;
  if (f) applyFix(f);
});
// An instrument has come to rest: tell its reading, write it on the board.
scene.element.addEventListener('instrument-settled', () => {
  if (!instrumentBusy) return;
  instrumentBusy = false;
  if (readWhenSettled) {
    readWhenSettled = false;
    readBoardSoon();
  }
  boardEpoch++;
  if (answerWhenSettled) {
    answerWhenSettled = false;
    answerPreset();
  }
  render();
});
$('#knob-wrap').append(knob.element);
$('#chart').append(chart.element);
$('#scene').append(scene.element);
$('#start').onclick = () => toGame(() => ((lookingAt = null), toggleStart()));
function toggleStart() {
  tableSet = true;
  goOnFreely();
  // A finished step: the next one continues with the same contents (the user may have changed nothing).
  if (finished) {
    closeStep();
    beginStep(configureStep(session.state, params));
    running = true;
    setChart(false);
    lastFrame = 0;
    return render();
  }
  running = !running;
  if (running) setChart(false);
  lastFrame = 0;
  render();
}
// Starting over wipes the board with the sponge, like «Новий дослід».
$('#reset').onclick = () => renew();
$('#weigh').onclick = () => void weighNow(scale);
$('#read-level').onclick = () => void measureNow({ type: 'lab.read-level', vessel: params.vessel, size: params.size });
$<HTMLSelectElement>('#scale').onchange = (e) => {
  scale = (e.target as HTMLSelectElement).value as ScaleId;
  store.set('scale', scale);
};
function resetExperiment() {
  // Starting over: a ready-made experiment starts over as it was chosen — the steps (a fresh pot without
  // the lid, waiting for the ice to melt) changed params on the way.
  if (preset && presetGiven && presetGiven.id === preset.id) return startPreset(presetGiven, presetVals);
  if (preset) plan = [...(preset.plan ?? [])];
  planTotal = plan.length;
  prediction = null;
  presetAnswer = null;
  presetAnswerFormulas = [];
  goOnReset();
  newSession();
  presetSetup();
}
$('#switch').onclick = () => {
  if (!params.heater) return;
  const v = params.heater.knob > 0 ? 0 : 1;
  params = { ...params, heater: { ...params.heater, knob: v } };
  lastHeater = params.heater!;
  if (stepElapsed() === 0 && !history.length) return newSession();
  sendPower(v);
};
const speedSel = $<HTMLSelectElement>('#speed');
for (const s of [1, 10, 60, 300, 600, 3600]) speedSel.append(el('option', { value: String(s), selected: s === speed }, `×${s}`));
speedSel.onchange = () => (speed = Number(speedSel.value));
$('#explain').onclick = explain;
$<HTMLInputElement>('#search').addEventListener('input', (e) => {
  query = (e.target as HTMLInputElement).value.trim().toLowerCase();
  buildShelf();
  if (shelfTab === 'experiments') buildPresets();
});

// The experiment's bar sticks to the top of the screen with a shadow; scrolled on down it folds to one line (the
// title and the buttons) so as not to hide the board, and a scroll back up unfolds it.
{
  const head = document.querySelector<HTMLElement>('.kitchen-head');
  let lastY = window.scrollY;
  // How far the page has gone one way in a row (a scroll comes in many small steps).
  let run = 0;
  if (head)
    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY;
        const dy = y - lastY;
        lastY = y;
        run = Math.sign(dy) === Math.sign(run) ? run + dy : dy;
        const stuck = head.getBoundingClientRect().top <= 0.5 && y > 0;
        head.classList.toggle('stuck', stuck);
        // (A few pixels either way are not a direction: the bar does not flicker on a trembling scroll.)
        const fold = stuck && (run > 12 || (head.classList.contains('compact') && run >= -12));
        if (fold === head.classList.contains('compact')) return;
        // Folding keeps the bar's room in the page (a margin under it), so the page below does not jump — which would
        // read as a scroll back up and unfold it.
        const before = head.offsetHeight;
        head.style.marginBottom = '';
        head.classList.toggle('compact', fold);
        if (fold) head.style.marginBottom = `${parseFloat(getComputedStyle(head).marginBottom) + before - head.offsetHeight}px`;
      },
      { passive: true },
    );
}

// Footnotes on terms (катод, розчинність…): the first mention in each text block is underlined, a tap shows the definition.
installFootnotes(() => locale, (id) => `${siteHref(pagePath({ page: 'library', tab: 'glossary' }, locale))}#${id}`);
{
  const roots = ['#messages', '#offer', '#quiz', '#report', '#ref-body', '#sc-says', '#about-body', '#paper-body'];
  let queued = false;
  const run = () => {
    queued = false;
    for (const sel of roots) {
      const el = document.querySelector(sel);
      if (el) annotate(el, locale);
    }
    // On the shelf only the descriptions (not card names or family headers); in the catalogue, not the titles (they are links).
    document.querySelectorAll('#setup .item-detail, #catalog .cat-item p:not(.cat-kind)').forEach((el) => annotate(el, locale));
  };
  const schedule = () => {
    if (!queued) (queued = true), requestAnimationFrame(run);
  };
  const obs = new MutationObserver(schedule);
  for (const sel of [...roots, '#setup', '#catalog']) {
    const el = document.querySelector(sel);
    if (el) obs.observe(el, { childList: true, subtree: true, characterData: true });
  }
  schedule();
}

/** Search: hides the entries (and then empty groups) that do not contain the text, in either language's name. */
function filterLibrary(root: Element, query: string): void {
  const q = query.trim().toLowerCase();
  let shown = 0;
  root.querySelectorAll<HTMLElement>('.lib-entry').forEach((e) => {
    const hit = !q || (e.textContent ?? '').toLowerCase().includes(q);
    e.hidden = !hit;
    if (hit) shown++;
  });
  root.querySelectorAll<HTMLElement>('.lib-group').forEach((g) => (g.hidden = !g.querySelector('.lib-entry:not([hidden])')));
  const bar = root.querySelector<HTMLElement>('.lib-letters');
  if (bar) bar.hidden = !!q;
  const none = root.querySelector<HTMLElement>('.lib-nothing');
  if (none) none.hidden = shown > 0;
}

// ---------- the library: a page of its own (/glossary/, /substances/, /equipment/) ----------
let libraryShown = '';
/** Shows the library's page (or nothing), and scrolls to the item the address names in it: /glossary/#cathode. */
function renderLibrary(toTop = true) {
  const item = location.hash.length > 1 ? decodeURIComponent(location.hash.slice(1)) : undefined;
  const route = libraryTab ? { page: libraryTab, item } : null;
  const lib = $('#library');
  document.body.classList.toggle('in-library', !!route);
  lib.hidden = !route;
  document.title = pageTitle();
  if (!route) {
    libraryShown = '';
    return;
  }
  // The glossary names each term in the other language too: its texts come now, and the page is drawn again.
  const other = otherLocale(locale);
  if (route.page === 'glossary' && !localeReady(other)) void loadLocale(other).then(() => renderLibrary(false));
  const key = `${route.page}|${locale}|${level}|${localeReady(other)}`;
  if (key !== libraryShown) {
    const query = libraryShown.startsWith(`${route.page}|`) ? (lib.querySelector<HTMLInputElement>('.lib-search')?.value ?? '') : '';
    libraryShown = key;
    lib.innerHTML = libraryHtml(route.page, { locale, level, picOf: shelfPic, iconOf: (look) => icon(look, 'ic huge'), href: (to) => siteHref(pagePath(to === 'lab' ? { page: 'lab' } : { page: 'library', tab: to }, locale)) });
    // Terms inside the definitions are footnotes too — except the term being defined.
    lib.querySelectorAll('.lib-desc').forEach((el) => annotate(el, locale, el.closest<HTMLElement>('[data-term-id]')?.dataset['termId']));
    const search = lib.querySelector<HTMLInputElement>('.lib-search')!;
    search.value = query;
    search.oninput = () => filterLibrary(lib, search.value);
    filterLibrary(lib, query);
  }
  const target = item ? (document.getElementById(item.startsWith('letter-') ? item : `term-${item}`) ?? document.getElementById(`item-${item}`)) : null;
  lib.querySelectorAll('.lib-flash').forEach((e) => e.classList.remove('lib-flash'));
  if (target) {
    target.scrollIntoView({ block: 'start' });
    if (!item!.startsWith('letter-')) target.classList.add('lib-flash');
  } else if (toTop) window.scrollTo(0, 0);
}
window.addEventListener('hashchange', () => renderLibrary());

watchUnits(() => locale);
buildHeader();
buildInfo();
renderLibrary();
renderAbout();
/** The walking Professor stays at least this long from the page's start, so a fast load does not flash him by. */
const PRELOADER_LEAST_MS = 1000;

/**
 * The lab starts when the page has loaded whole (its pictures and fonts too) and the Professor has walked his while:
 * he fades away, the experiment the address names is chosen (a shared link opens on it), the scene begins to move.
 */
function whenLoaded(start: () => void) {
  const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise<void>((done) => window.addEventListener('load', () => done(), { once: true }));
  const walked = new Promise<void>((done) => window.setTimeout(done, Math.max(0, PRELOADER_LEAST_MS - performance.now())));
  // The experiment the address names comes before the Professor goes: no bare table between.
  const r = where.route;
  const opened = r.page === 'experiment' ? PRESETS.find((p) => p.id === r.id) : undefined;
  const scene = opened ? loadPreset(opened).catch(() => undefined) : undefined;
  void Promise.all([loaded, document.fonts?.ready, walked, scene]).then(start);
}
buildShelfTabs();
buildShelf();
buildExpect();
newSession();
setChart(false);
renderRecords();
buildAdd();
whenLoaded(() => {
  const pre = document.getElementById('preloader');
  if (pre) {
    pre.classList.add('gone');
    window.setTimeout(() => pre.remove(), moving() ? 400 : 0);
  }
  if (where.route.page === 'experiment') {
    const id = where.route.id;
    startPreset(PRESETS.find((p) => p.id === id)!);
  }
  requestAnimationFrame(frame);
});
// A phone on the bare table: the experiments are what there is to do, so the drawer opens on them.
if (phone() && where.route.page === 'lab') openDrawer(true);
