import type { SourcedValue } from '../../knowledge/types.js';

/** The Faraday constant F, C/mol — exact since the 2019 SI (F = e·N_A): the charge of a mole of electrons. */
export const FARADAY_CONSTANT: SourcedValue = {
  value: 96_485.33212,
  unit: 'C/mol',
  conditions: 'exact (SI 2019)',
  verification: 'single-source',
  tolerance: 0,
  citations: [{ source: 'wikipedia-faraday-constant', locator: 'Lead: F = 9.648533212… × 10⁴ C/mol', conditions: '—', value: 96_485.33212 }],
  note: 'Exact by definition of the SI units.',
};
