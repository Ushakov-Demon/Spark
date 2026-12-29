import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import '../../scripts/locales.js';
import { LOCALES } from '../../src/knowledge/i18n.js';
import { attribute, attributeOf, messageIds, t } from '../../src/knowledge/messages.js';
import { LAB_KNOWLEDGE } from '../../src/scenarios/lab-knowledge.js';

/** What a language needs that the code must not decide: in the language's own files (attributes of its messages). */
describe('the languages’ rules are in their files, not in the code', () => {
  it.each(LOCALES)('%s: every law names the stems it is found by in a text (.stems of its name)', (l) => {
    for (const law of LAB_KNOWLEDGE.laws.filter((x) => x.kind === 'law')) expect(attributeOf(law.name, l, 'stems'), `${l}: law-${law.id}`).toBeTruthy();
  });

  it('Ukrainian: every person of the laws’ history has a gender (.gender) — for «Відкрив» / «Відкрила»', () => {
    for (const id of messageIds('uk').filter((x) => x.startsWith('person-'))) expect(['m', 'f'], id).toContain(attribute('uk', id, 'gender'));
    expect(t('uk', 'glossary-discovered', { count: 1, gender: 'f', list: 'Марія Склодовська-Кюрі', when: '' })).toBe('Відкрила Марія Склодовська-Кюрі.');
    expect(t('uk', 'glossary-discovered', { count: 1, gender: 'm', list: 'Майкл Фарадей', when: '' })).toBe('Відкрив Майкл Фарадей.');
    expect(t('uk', 'glossary-discovered', { count: 2, gender: 'other', list: 'Джоуль і Ленц', when: '' })).toBe('Відкрили Джоуль і Ленц.');
  });

  it('the code reads no one language’s forms (attribute(\'uk\', …)): each message chooses by its own language’s word', () => {
    const code = ['src', 'web'].flatMap((d) => readdirSync(d, { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.ts')).map((f) => [`${d}/${f}`, readFileSync(`${d}/${f}`, 'utf8')] as const));
    expect(code.filter(([, s]) => /attribute\(\s*'(uk|en)'/.test(s)).map(([f]) => f)).toEqual([]);
  });
});
