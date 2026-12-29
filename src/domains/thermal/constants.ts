import type { SourcedValue } from '../../knowledge/types.js';

/** The molar gas constant R, J/(mol·K) — exact since the 2019 SI (R = N_A·k): the one value every ideal-gas sum in the project takes. */
export const GAS_CONSTANT: SourcedValue = {
  value: 8.31446261815324,
  unit: 'J/(mol·K)',
  conditions: 'exact (SI 2019)',
  verification: 'single-source',
  tolerance: 0,
  citations: [{ source: 'wikipedia-density-of-air', locator: 'Dry air: molar gas constant', conditions: '—', value: 8.31446261815324 }],
  note: 'Exact by definition of the SI units.',
};
