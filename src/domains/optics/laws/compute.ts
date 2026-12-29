// Made by `npx tsx scripts/domains.ts` from the folders beside it — do not edit by hand: add a law as a folder, a formula as a file in it.
import { illuminance, isotropicIntensity, luminousFlux, pointIlluminance } from './functions.js';

/** Each formula's function by the formula's id. */
export const OPTICS_COMPUTE = {
  'optics.illuminance': illuminance,
  'optics.point-illuminance': pointIlluminance,
  'optics.luminous-flux': luminousFlux,
  'optics.isotropic-intensity': isotropicIntensity,
} as const;
