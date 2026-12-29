import type { CurriculumRef } from '../../knowledge/types.js';

/**
 * Where the electrical formulas are in the school programmes: the programmes' own words, quoted (see CURRICULA).
 * Checked against the programme PDFs on 2026-10-12.
 */
export const UA_RESISTANCE: readonly CurriculumRef[] = [
  { program: 'ua-nus-2023-holovko', grade: 8, depth: 'quantitative', quote: 'Залежність опору провідника від його довжини, площі перерізу та матеріалу.' },
  { program: 'ua-2017', grade: 8, depth: 'quantitative', quote: 'Електричний опір. Залежність опору провідника від його довжини, площі перерізу та матеріалу.' },
];
export const UA_TEMPERATURE: readonly CurriculumRef[] = [
  { program: 'ua-nus-2023-kreminskyi', grade: 9, depth: 'quantitative', quote: 'Електричний струм у металах. Залежність електричного опору металу від температури, температурний коефіцієнт опору.' },
];
export const UA_OHM: readonly CurriculumRef[] = [
  { program: 'ua-nus-2023-holovko', grade: 8, depth: 'quantitative', quote: 'Закон Ома для ділянки кола.' },
  { program: 'ua-2017', grade: 8, depth: 'quantitative', quote: 'Закон Ома для ділянки кола.' },
];
export const UA_CONNECTIONS: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 8, depth: 'quantitative', quote: 'Послідовне й паралельне з’єднання провідників та джерел струму.' }];
export const UA_POWER: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 8, depth: 'quantitative', quote: 'Робота й потужність електричного струму.' }];
export const UA_JOULE: readonly CurriculumRef[] = [
  { program: 'ua-nus-2023-holovko', grade: 8, depth: 'quantitative', quote: 'Робота й потужність електричного струму. Закон Джоуля–Ленца.' },
  { program: 'ua-2017', grade: 8, depth: 'quantitative', quote: 'Робота й потужність електричного струму. Закон Джоуля—Ленца.' },
];
export const UA_FARADAY: readonly CurriculumRef[] = [
  { program: 'ua-2017', grade: 8, depth: 'quantitative', quote: 'Природа електричного струму в розчинах і розплавах електролітах. Закон Фарадея для електролізу.' },
  { program: 'ua-nus-2023-holovko', grade: 8, depth: 'qualitative', quote: 'Природа електричного струму в різних середовищах.' },
];
export const UA_INDUCTION: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-kreminskyi', grade: 9, depth: 'quantitative', quote: 'Явище електромагнітної індукції.' }];
export const UA_ELECTROMAGNET: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-kreminskyi', grade: 9, depth: 'quantitative', quote: 'Магнітне поле провідника зі струмом. … Індукція магнітного поля. … Електромагніти.' }];
