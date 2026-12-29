import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { staleFiles } from '../../scripts/domains.js';
import { ELECTRICAL_FORMULAS, ELECTRICAL_LAWS } from '../../src/domains/electrical/laws/index.js';
import { MECHANICS_FORMULAS, MECHANICS_LAWS } from '../../src/domains/mechanics/laws/index.js';
import { OPTICS_FORMULAS, OPTICS_LAWS } from '../../src/domains/optics/laws/index.js';
import { THERMAL_FORMULAS, THERMAL_LAWS } from '../../src/domains/thermal/laws/index.js';

/** A law is a folder (laws/<law>/law.ts), a formula a file in its law's folder; the lists are made from them. */
const DOMAINS = { mechanics: [MECHANICS_LAWS, MECHANICS_FORMULAS], thermal: [THERMAL_LAWS, THERMAL_FORMULAS], electrical: [ELECTRICAL_LAWS, ELECTRICAL_FORMULAS], optics: [OPTICS_LAWS, OPTICS_FORMULAS] } as const;

describe('the domains: a folder per law, a file per formula', () => {
  it('the lists are as the folders say (npx tsx scripts/domains.ts makes them)', () => {
    expect(staleFiles()).toEqual([]);
  });

  it.each(Object.entries(DOMAINS))('%s: each law in the folder of its id, each formula in the folder of its law, in the file of its id', (domain, [laws, formulas]) => {
    const dir = join('src/domains', domain, 'laws');
    const folders = readdirSync(dir).filter((x) => statSync(join(dir, x)).isDirectory());
    expect([...laws.map((l) => l.id)].sort()).toEqual(folders.filter((f) => readdirSync(join(dir, f)).includes('law.ts')).sort());
    const lawIds = new Set([...Object.values(DOMAINS).flatMap(([ls]) => ls.map((l) => l.id))]);
    for (const f of formulas) {
      expect(f.id.startsWith(`${domain}.`), f.id).toBe(true);
      expect(readdirSync(join(dir, f.law)), f.id).toContain(`${f.id.slice(domain.length + 1)}.ts`);
      expect(lawIds.has(f.law), `${f.id}: its law ${f.law}`).toBe(true);
    }
  });

  it.each(Object.keys(DOMAINS))('%s: every function in a law folder is a described formula (no helpers nobody can look up)', (domain) => {
    const dir = join('src/domains', domain, 'laws');
    const bare = readdirSync(dir)
      .filter((x) => statSync(join(dir, x)).isDirectory())
      .flatMap((law) => readdirSync(join(dir, law)).filter((f) => f.endsWith('.ts') && f !== 'law.ts').map((f) => join(dir, law, f)))
      .filter((path) => !readFileSync(path, 'utf8').includes('export default defineFormula('));
    expect(bare).toEqual([]);
  });
});

describe('apply: a formula by its id', () => {
  it('every formula is applied by its id with its own function, and nothing else is', async () => {
    const { COMPUTE } = await import('../../src/domains/apply.js');
    const { LAB_KNOWLEDGE } = await import('../../src/scenarios/lab-knowledge.js');
    const specs = new Map(LAB_KNOWLEDGE.formulas.map((f) => [f.id, f]));
    expect(Object.keys(COMPUTE).sort()).toEqual([...specs.keys()].sort());
    for (const [id, fn] of Object.entries(COMPUTE)) expect(specs.get(id)?.compute, id).toBe(fn);
  });
});
