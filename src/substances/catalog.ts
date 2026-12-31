import { COMPONENTS, molarMass, NACL_SOLUTE, type Component, type ComponentGroup, type ComponentId } from '../components/index.js';
import { sv } from '../components/sourced.js';
import { ZERO_CELSIUS_IN_KELVIN } from '../core/units.js';
import { equilibriumAt, mixtureBoilingPoint } from '../domains/thermal/mixture.js';
import type { Locale, LocalizedText } from '../knowledge/i18n.js';
import { sig } from '../explain/format.js';
import { attribute, form, msg } from '../knowledge/messages.js';
import type { SourcedValue } from '../knowledge/types.js';
import { RECIPES, type Recipe, type RecipeId } from '../recipes/index.js';
import type { SubstanceCategory, SubstanceItem } from './types.js';

/**
 * The lab shelf: what can be poured into a vessel or added during an
 * experiment. A view of the components and recipes — no numbers of its own.
 */

/** The product on the shelf may have its own name: the component is "water", the bottle says "distilled water". */
interface ShelfName {
  /** A message `shelf-<id>`: its forms (`.genitive`, `.gender`) are its attributes. */
  readonly name: LocalizedText;
  readonly bodyShape?: 'block' | 'ball';
}

const CATEGORY: Partial<Record<ComponentGroup, SubstanceCategory>> = {
  water: 'liquid.water',
  alcohol: 'liquid.alcohol',
  acid: 'liquid.acid',
  oil: 'liquid.oil',
  salt: 'solid.salt',
  // Chalk, iron(II) hydroxide: on the shelf with the salts ("Солі й мінерали").
  mineral: 'solid.salt',
  sugar: 'solid.material',
  // Metal blocks: put into a liquid (heated in boiling water), or melted themselves in a crucible.
  metal: 'solid.metal',
  alloy: 'solid.metal',
  // Other solid bodies: a wooden block floats, a glass ball sinks.
  material: 'solid.material',
};

/** Molar mass as a sourced value: computed from the formula with standard atomic weights. */
const molarMassValue = (c: Component): SourcedValue | undefined => {
  const m = molarMass(c);
  return m === undefined
    ? undefined
    : sv(m, 'kg/mol', c.formula ?? c.id, 'single-source', 0.001, [{ source: 'wikipedia-standard-atomic-weight', locator: `computed from the formula ${c.formula ?? ''}`, conditions: 'standard atomic weights', value: m }]);
};

function fromComponent(c: Component, id: string = c.id, shelfName?: ShelfName): SubstanceItem {
  const category = CATEGORY[c.group];
  if (!category) throw new Error(`${c.id}: no shelf category for group "${c.group}"`);
  // A liquid is described by its liquid state; a solid we add (salt) by its solid state.
  const main = c.stateAtRoom === 'liquid' ? c.phases.liquid : c.phases.solid;
  if (!main?.specificHeat || !main.density) throw new Error(`${c.id}: needs density and specific heat to go on the shelf`);
  const solid = c.phases.solid;
  const mm = molarMassValue(c);
  return {
    id,
    component: c.id,
    category,
    name: shelfName?.name ?? c.name,
    ...(shelfName?.bodyShape ? { bodyShape: shelfName.bodyShape } : {}),
    ...(solid?.name ? { solidName: solid.name } : {}),
    description: c.description,
    ...(c.safety ? { safety: c.safety } : {}),
    media: c.media,
    ...(c.stateAtRoom === 'solid' && c.inWater?.model ? { mixture: { saltFraction: 1 } } : {}),
    liquid: { specificHeat: main.specificHeat, density: main.density, ...(main.conductivity ? { conductivity: main.conductivity } : {}) },
    ...(c.stateAtRoom === 'liquid' && c.melting?.latentHeat && solid?.specificHeat
      ? { freezing: { point: c.melting.point, latentHeat: c.melting.latentHeat, solidSpecificHeat: solid.specificHeat, ...(solid.density ? { solidDensity: solid.density } : {}) } }
      : {}),
    ...(c.stateAtRoom === 'solid' && c.melting?.latentHeat && c.phases.liquid?.specificHeat
      ? {
          melt: { point: c.melting.point, latentHeat: c.melting.latentHeat, liquidSpecificHeat: c.phases.liquid.specificHeat, ...(c.phases.liquid.density ? { liquidDensity: c.phases.liquid.density } : {}) },
          // The same transition seen from the solid: everything that asks "where does it melt / freeze" finds it here.
          freezing: { point: c.melting.point, latentHeat: c.melting.latentHeat, solidSpecificHeat: main.specificHeat, solidDensity: main.density },
        }
      : {}),
    ...(c.stateAtRoom === 'liquid' && c.boiling?.latentHeat ? { boiling: { point: c.boiling.point, latentHeat: c.boiling.latentHeat } } : {}),
    ...(c.vapour && mm
      ? { vapor: { molarMass: mm, pressure: c.vapour.pressure, pressureData: c.vapour.data, ...(c.vapour.latentLow ? { latentLow: c.vapour.latentLow } : {}) } }
      : {}),
    ...(c.decomposes ? { decomposes: c.decomposes.point } : {}),
    ...(c.hazards?.flammable ? { flammable: true } : {}),
    ...(c.modelNotes ? { modelNotes: c.modelNotes } : {}),
  };
}

/**
 * A water + salt recipe as a shelf item. The card numbers come from the mixture
 * model; the experiment itself works with the composition.
 */
function fromRecipe(r: Recipe): SubstanceItem {
  const water = COMPONENTS.water;
  const salt = COMPONENTS['sodium-chloride'];
  const w = r.parts.find((p) => p.component === salt.id)?.fraction ?? 0;
  if (r.parts.some((p) => p.component !== water.id && p.component !== salt.id)) throw new Error(`${r.id}: only water + salt recipes are supported so far`);
  const pct = `${Math.round(w * 1000) / 10} % NaCl`;
  const fromModel = (value: number, unit: string, conditions: string, note: string): SourcedValue =>
    sv(value, unit, conditions, 'estimate', 0.05, [{ source: 'spark', locator: 'mixture model', conditions: 'computed from water + NaCl data', range: [value - Math.abs(value) * 0.05, value + Math.abs(value) * 0.05] }], note);
  const [solubility, freezing, density] = NACL_SOLUTE.data;
  void solubility;
  const wl = water.phases.liquid!;
  const ws = water.phases.solid!;
  const tb = mixtureBoilingPoint(equilibriumAt(1 - w, w, ZERO_CELSIUS_IN_KELVIN + 100)) - ZERO_CELSIUS_IN_KELVIN;
  return {
    id: r.id,
    recipe: r.id,
    category: 'liquid.solution',
    name: r.name,
    description: r.description,
    media: [],
    mixture: { saltFraction: w },
    liquid: {
      // Weighted by mass: water + solid salt (the heat of dissolution and non-ideal mixing ignored).
      specificHeat: fromModel(Math.round((1 - w) * wl.specificHeat!.value + w * salt.phases.solid!.specificHeat!.value), 'J/(kg·K)', pct, 'Mass-weighted average of water and salt; real brine is a few per cent lower.'),
      density: sv(Math.round(NACL_SOLUTE.solutionDensity(w)), 'kg/m³', pct, 'single-source', 0.01, density!.citations, 'Interpolated in the table.'),
    },
    freezing: {
      point: sv(Math.round(NACL_SOLUTE.freezingPointOf(w) * 100) / 100, '°C', `${pct}: ice starts to form`, 'single-source', 0.05, freezing!.citations, 'Ice starts to form here; the rest freezes gradually down to −21.1 °C.'),
      latentHeat: water.melting!.latentHeat!,
      solidSpecificHeat: ws.specificHeat!,
    },
    vapor: { molarMass: molarMassValue(water)!, pressure: water.vapour!.pressure, pressureData: water.vapour!.data, ...(water.vapour!.latentLow ? { latentLow: water.vapour!.latentLow } : {}) },
    boiling: {
      point: fromModel(Math.round(tb * 10) / 10, '°C', `${pct}, 1 atm, at the start`, "Raoult's law with full dissociation; rises as water boils away."),
      latentHeat: water.boiling!.latentHeat!,
    },
    ...(r.notes ? { modelNotes: r.notes } : {}),
  };
}

/** Things the shelf has in several variants (one card, ▲▼): solutions of one salt at their strengths. */
const VARIANT_GROUPS = {
  'salt-solution': { of: msg('shelf-salt-solution') },
} as const;

/** A shelf item as a variant of its thing: a solution is labelled by its strength («10 %»). */
function withVariant(item: SubstanceItem, group: keyof typeof VARIANT_GROUPS): SubstanceItem {
  const w = item.mixture?.saltFraction ?? 0;
  const pct = Math.round(w * 1000) / 10;
  return { ...item, variant: { group, of: VARIANT_GROUPS[group].of, label: msg('shelf-variant-percent', { pct: (l: Locale) => sig(pct, 3, l) }) } };
}

/** What is on the shelf, in UI order: a component id, a recipe id, or a shelf name for a component. */
const SHELF = [
  { id: 'water', component: 'water', as: { name: msg('shelf-water') } },
  { id: 'sea-water', recipe: 'sea-water' },
  { id: 'salt-water-10', recipe: 'salt-water-10', variantOf: 'salt-solution' },
  { id: 'salt-water-20', recipe: 'salt-water-20', variantOf: 'salt-solution' },
  { id: 'ethanol', component: 'ethanol' },
  { id: 'glycerol', component: 'glycerol' },
  { id: 'acetic-acid', component: 'acetic-acid' },
  { id: 'sunflower-oil', component: 'sunflower-oil' },
  { id: 'table-salt', component: 'sodium-chloride', as: { name: msg('shelf-table-salt') } },
  { id: 'aluminium', component: 'aluminium' },
  { id: 'copper', component: 'copper' },
  { id: 'iron', component: 'iron' },
  { id: 'steel', component: 'steel' },
  { id: 'brass', component: 'brass' },
  { id: 'tin', component: 'tin' },
  { id: 'stearic-acid', component: 'stearic-acid' },
  { id: 'sugar', component: 'sucrose' },
  { id: 'baking-soda', component: 'sodium-bicarbonate' },
  { id: 'ammonium-chloride', component: 'ammonium-chloride' },
  { id: 'caustic-soda', component: 'sodium-hydroxide' },
  { id: 'sodium-acetate', component: 'sodium-acetate' },
  { id: 'copper-sulfate', component: 'copper-sulfate' },
  { id: 'chalk', component: 'calcium-carbonate' },
  { id: 'iron-ii-hydroxide', component: 'iron-ii-hydroxide' },
  { id: 'graphite', component: 'graphite' },
  { id: 'porcelain', component: 'porcelain' },
  { id: 'brick', component: 'brick' },
  { id: 'wood', component: 'wood', as: { name: msg('shelf-wood') } },
  { id: 'glass', component: 'glass', as: { name: msg('shelf-glass'), bodyShape: 'ball' } },
  { id: 'rubber', component: 'rubber', as: { name: msg('shelf-rubber') } },
  { id: 'acrylic', component: 'acrylic', as: { name: msg('shelf-acrylic') } },
  { id: 'polyethylene', component: 'polyethylene', as: { name: msg('shelf-polyethylene') } },
  { id: 'plasticine', component: 'plasticine', as: { name: msg('shelf-plasticine') } },
  { id: 'borosilicate-glass', component: 'borosilicate-glass', as: { name: msg('shelf-borosilicate-glass') } },
  { id: 'sand', component: 'sand', as: { name: msg('shelf-sand') } },
] as const satisfies readonly ({ id: string; component: ComponentId; as?: ShelfName } | { id: string; recipe: RecipeId; variantOf?: keyof typeof VARIANT_GROUPS })[];

export type SubstanceId = (typeof SHELF)[number]['id'];

export const SUBSTANCES: Readonly<Record<SubstanceId, SubstanceItem>> = Object.fromEntries(
  SHELF.map((s) => {
    const item = 'recipe' in s ? fromRecipe(RECIPES[s.recipe]) : fromComponent(COMPONENTS[s.component], s.id, 'as' in s ? s.as : undefined);
    return [s.id, 'variantOf' in s ? withVariant(item, s.variantOf) : item];
  }),
) as Record<SubstanceId, SubstanceItem>;

export const SUBSTANCE_CATEGORIES: readonly { readonly id: SubstanceItem['category']; readonly name: LocalizedText }[] = [
  { id: 'liquid.water', name: msg('shelf-group-liquid-water') },
  { id: 'liquid.solution', name: msg('shelf-group-liquid-solution') },
  { id: 'liquid.alcohol', name: msg('shelf-group-liquid-alcohol') },
  { id: 'liquid.acid', name: msg('shelf-group-liquid-acid') },
  { id: 'liquid.oil', name: msg('shelf-group-liquid-oil') },
  { id: 'solid.salt', name: msg('shelf-group-solid-salt') },
  { id: 'solid.metal', name: msg('shelf-group-solid-metal') },
  { id: 'solid.material', name: msg('shelf-group-solid-material') },
];

/**
 * Families of the shelf, as the experimenter looks for things: liquids, solutions,
 * salts and minerals, metals, other solids. Each groups some categories.
 */
export const SUBSTANCE_FAMILIES: readonly { readonly id: string; readonly name: LocalizedText; readonly categories: readonly SubstanceItem['category'][] }[] = [
  { id: 'liquids', name: msg('shelf-group-liquids'), categories: ['liquid.water', 'liquid.alcohol', 'liquid.acid', 'liquid.oil'] },
  { id: 'solutions', name: msg('shelf-group-solutions'), categories: ['liquid.solution'] },
  { id: 'salts', name: msg('shelf-group-salts'), categories: ['solid.salt'] },
  { id: 'metals', name: msg('shelf-group-metals'), categories: ['solid.metal'] },
  { id: 'solids', name: msg('shelf-group-solids'), categories: ['solid.material'] },
];
