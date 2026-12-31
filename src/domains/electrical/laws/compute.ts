// Made by `npx tsx scripts/domains.ts` from the folders beside it — do not edit by hand: add a law as a folder, a formula as a file in it.
import { cellCurrentOhm, cellResistance, electricPower, electrochemicalEquivalent, emfFromCurrent, faradayEquivalent, faradayMoles, fieldFromCompass, joulePower, ohmCurrent, ohmVoltage, parallelCurrent, parallelResistance, resistanceAtTemperature, resistanceFromReadings, seriesResistance, seriesVoltage, temperatureCoefficient } from './functions.js';

/** Each formula's function by the formula's id. */
export const ELECTRICAL_COMPUTE = {
  'electrical.power': electricPower,
  'electrical.compass-field': fieldFromCompass,
  'electrical.induced-emf': emfFromCurrent,
  'electrical.electrochemical-equivalent': electrochemicalEquivalent,
  'electrical.faraday-equivalent': faradayEquivalent,
  'electrical.faraday-moles': faradayMoles,
  'electrical.joule-power': joulePower,
  'electrical.cell-current': cellCurrentOhm,
  'electrical.ohm-current': ohmCurrent,
  'electrical.ohm-resistance': resistanceFromReadings,
  'electrical.ohm-voltage': ohmVoltage,
  'electrical.parallel-current': parallelCurrent,
  'electrical.parallel-resistance': parallelResistance,
  'electrical.cell-resistance': cellResistance,
  'electrical.resistance-temperature': resistanceAtTemperature,
  'electrical.temperature-coefficient': temperatureCoefficient,
  'electrical.series-resistance': seriesResistance,
  'electrical.series-voltage': seriesVoltage,
} as const;
