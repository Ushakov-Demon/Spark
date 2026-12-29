import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { SOURCES } from '../../src/knowledge/sources.js';

/** Every source the page names is a link (AGENTS.md § 8): so each has an address, and the page writes them in one place. */
describe('sources are links', () => {
  it('every source has an http(s) address', () => {
    const none = Object.values(SOURCES as Record<string, { id: string; url?: string }>).filter((s) => !/^https?:\/\//.test(s.url ?? ''));
    expect(none.map((s) => s.id)).toEqual([]);
  });

  it('the page reads a source’s title only through source-link.ts', () => {
    const files = readdirSync('web').filter((f) => f.endsWith('.ts') && f !== 'source-link.ts');
    const plain = files.filter((f) => /getSource\([^)]*\)\??\.title(?!\.split)/.test(readFileSync(join('web', f), 'utf8')));
    expect(plain).toEqual([]);
  });
});
