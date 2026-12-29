/**
 * The domains' lists of laws and formulas, made from their folders: a law is a folder `src/domains/<domain>/laws/<law>/`
 * with its `law.ts` (the law: its statement, history, limits) and a file for each of its formulas (the function and
 * its description, `export default defineFormula(…)`); a file without a default export holds functions only.
 * Writes, for each domain, `laws/index.ts` (the lists `<DOMAIN>_LAWS`, `<DOMAIN>_FORMULAS`) and `laws/functions.ts`
 * (every function, for those who import them), and `laws/compute.ts` (each formula's function by its id, for
 * `apply` in `src/domains/apply.ts`: an experiment names the formula, the run records it).
 *
 *   npx tsx scripts/domains.ts          — write them
 *   npx tsx scripts/domains.ts --check  — only say whether they are as the folders say (a test runs this too)
 */
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DOMAINS = join(ROOT, 'src', 'domains');
const HEAD = '// Made by `npx tsx scripts/domains.ts` from the folders beside it — do not edit by hand: add a law as a folder, a formula as a file in it.\n';

const ident = (s: string) => s.replace(/[^a-zA-Z0-9]+(.)?/g, (_, c: string | undefined) => (c ? c.toUpperCase() : ''));

/** Every generated file: its path and what it must hold. */
export function generatedFiles(): Map<string, string> {
  const out = new Map<string, string>();
  for (const domain of readdirSync(DOMAINS).sort()) {
    const lawsDir = join(DOMAINS, domain, 'laws');
    if (!existsSync(lawsDir) || !statSync(lawsDir).isDirectory()) continue;
    const NAME = domain.toUpperCase();
    const laws: string[] = [];
    const formulas: string[] = [];
    const imports: string[] = [];
    const functions: string[] = [];
    const computes: [string, string][] = [];
    for (const law of readdirSync(lawsDir).filter((x) => statSync(join(lawsDir, x)).isDirectory()).sort()) {
      const dir = join(lawsDir, law);
      if (existsSync(join(dir, 'law.ts'))) {
        const id = `law_${ident(law)}`;
        imports.push(`import ${id} from './${law}/law.js';`);
        laws.push(id);
      }
      for (const file of readdirSync(dir).filter((x) => x.endsWith('.ts') && x !== 'law.ts').sort()) {
        const name = file.replace(/\.ts$/, '');
        functions.push(`export * from './${law}/${name}.js';`);
        if (/^export default /m.test(readFileSync(join(dir, file), 'utf8'))) {
          const id = `formula_${ident(law)}_${ident(name)}`;
          imports.push(`import ${id} from './${law}/${name}.js';`);
          formulas.push(id);
          const text = readFileSync(join(dir, file), 'utf8');
          const fid = /^\s*id: '([^']+)'/m.exec(text)?.[1];
          const fn = /^\s*compute: ([a-zA-Z0-9_]+)/m.exec(text)?.[1];
          if (!fid || !fn) throw new Error(`${law}/${file}: a formula needs its id and compute: <function>`);
          computes.push([fid, fn]);
        }
      }
    }
    const list = (xs: string[]) => (xs.length ? `[\n  ${xs.join(',\n  ')},\n]` : '[]');
    out.set(
      join(lawsDir, 'index.ts'),
      `${HEAD}import type { FormulaSpec, LawSpec } from '../../../knowledge/types.js';\n${imports.join('\n')}\n\nexport const ${NAME}_LAWS: readonly LawSpec[] = ${list(laws)};\n\nexport const ${NAME}_FORMULAS: readonly FormulaSpec[] = ${list(formulas)};\n`,
    );
    out.set(join(lawsDir, 'functions.ts'), `${HEAD}${functions.join('\n')}\n`);
    const fns = [...new Set(computes.map(([, fn]) => fn))].sort();
    out.set(
      join(lawsDir, 'compute.ts'),
      `${HEAD}import { ${fns.join(', ')} } from './functions.js';\n\n/** Each formula's function by the formula's id. */\nexport const ${NAME}_COMPUTE = {\n${computes.map(([id, fn]) => `  '${id}': ${fn},`).join('\n')}\n} as const;\n`,
    );
  }
  return out;
}

/** The generated files that are not as the folders say (missing or different). */
export function staleFiles(): string[] {
  return [...generatedFiles()].filter(([path, text]) => !existsSync(path) || readFileSync(path, 'utf8') !== text).map(([path]) => path);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv.includes('--check')) {
    const stale = staleFiles();
    if (stale.length) {
      console.error(`Not as the folders say — run npx tsx scripts/domains.ts:\n${stale.join('\n')}`);
      process.exit(1);
    }
    console.log('The domains’ lists are as their folders say.');
  } else {
    for (const [path, text] of generatedFiles()) writeFileSync(path, text);
    console.log(`Written: ${[...generatedFiles().keys()].length} files.`);
  }
}
