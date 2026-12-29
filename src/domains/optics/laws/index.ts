// Made by `npx tsx scripts/domains.ts` from the folders beside it — do not edit by hand: add a law as a folder, a formula as a file in it.
import type { FormulaSpec, LawSpec } from '../../../knowledge/types.js';
import law_illuminance from './illuminance/law.js';
import formula_illuminance_illuminance from './illuminance/illuminance.js';
import law_inverseSquareLight from './inverse-square-light/law.js';
import formula_inverseSquareLight_pointIlluminance from './inverse-square-light/point-illuminance.js';
import law_luminousEfficacy from './luminous-efficacy/law.js';
import formula_luminousEfficacy_luminousFlux from './luminous-efficacy/luminous-flux.js';
import law_luminousIntensity from './luminous-intensity/law.js';
import formula_luminousIntensity_isotropicIntensity from './luminous-intensity/isotropic-intensity.js';

export const OPTICS_LAWS: readonly LawSpec[] = [
  law_illuminance,
  law_inverseSquareLight,
  law_luminousEfficacy,
  law_luminousIntensity,
];

export const OPTICS_FORMULAS: readonly FormulaSpec[] = [
  formula_illuminance_illuminance,
  formula_inverseSquareLight_pointIlluminance,
  formula_luminousEfficacy_luminousFlux,
  formula_luminousIntensity_isotropicIntensity,
];
