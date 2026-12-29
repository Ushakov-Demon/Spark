import type { CurriculumRef } from '../../knowledge/types.js';

/**
 * Where the thermal formulas are in the school programmes: the programmes' own words, quoted (see CURRICULA).
 */
// Ukraine — quotes checked against the programme PDFs on 2026-10-11.
export const UA_HEAT_QUANTITY: readonly CurriculumRef[] = [
  { program: 'ua-nus-2023-holovko', grade: 8, depth: 'quantitative', quote: 'Нагрівання. Кількість теплоти. Питома теплоємність. Розрахунок кількості теплоти при нагріванні/охолодженні тіла.' },
  { program: 'ua-2017', grade: 8, depth: 'quantitative', quote: 'Кількість теплоти. Розрахунок кількості теплоти при нагріванні/охолодженні тіла.' },
];
export const UA_HEAT_TRANSFER: readonly CurriculumRef[] = [
  { program: 'ua-nus-2023-holovko', grade: 8, depth: 'qualitative', quote: 'Види передавання тепла: теплопровідність, конвекція, теплове випромінювання.' },
  { program: 'ua-2017', grade: 8, depth: 'qualitative', quote: 'Види теплообміну.' },
];
export const UA_CHEM = (quote: string): readonly CurriculumRef[] => [{ program: 'ua-nus-2023-hryhorovych-chemistry', grade: 9, depth: 'quantitative', quote }];
