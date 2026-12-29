import type { CurriculumRef } from '../../knowledge/types.js';

/**
 * Where the mechanics formulas are in the school programmes: the programmes' own words, quoted (see CURRICULA).
 * Checked against the programme PDFs on 2026-10-20 (grade 7 in both).
 */
export const UA_DENSITY: readonly CurriculumRef[] = [
  { program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'Густина речовини.' },
  { program: 'ua-2017', grade: 7, depth: 'quantitative', quote: 'Маса тіла. Густина речовини.' },
  { program: 'ua-2017', grade: 7, depth: 'quantitative', quote: 'Визначення густини речовини (твердих тіл і рідин).' },
];
export const UA_WEIGHT: readonly CurriculumRef[] = [
  { program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'Вага тіла.' },
  { program: 'ua-2017', grade: 7, depth: 'quantitative', quote: 'Сила тяжіння. Вага тіла.' },
];
export const UA_ARCHIMEDES: readonly CurriculumRef[] = [
  { program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'Закон Архімеда.' },
  { program: 'ua-2017', grade: 7, depth: 'quantitative', quote: 'Виштовхувальна сила в рідинах і газах. Закон Архімеда.' },
];
export const UA_FLOATING: readonly CurriculumRef[] = [
  { program: 'ua-nus-2023-holovko', grade: 7, depth: 'qualitative', quote: 'Умови плавання у воді.' },
  { program: 'ua-2017', grade: 7, depth: 'qualitative', quote: 'З’ясування умов плавання тіла.' },
];
export const UA_HOOKE: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'Закон Гука.' }];
export const UA_FRICTION: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'Коефіцієнт тертя ковзання.' }];
export const UA_INERTIA: readonly CurriculumRef[] = [
  { program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'залежності між масою тіла та його інертними та гравітаційними властивостями; … між масою і силою тяжіння' },
];
export const UA_UNIFORM: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'Рівномірний прямолінійний рух. Швидкість руху.' }];
export const UA_RELATIVE: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'моделювання: відносності руху' }];
export const UA_ROWS: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'вимірювання фізичних величин (маси, розмірів малих тіл, площ, відстаней, об’ємів, температури, освітленості)' }];
export const UA_ENERGY: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'Механічна енергія та її види. Закон збереження енергії в механічних процесах' }];
export const UA_WINCH: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'конструювання механізмів, що перетворюють прямолінійний рух на обертальний і навпаки' }];
export const UA_PLANETS: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'моделювання: руху планет' }];
export const UA_CALENDARS: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'моделювання: руху планет; календарів' }];
export const UA_SUN_TIME: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'закономірностей руху небесних тіл і обліком часу' }];
export const UA_FORCES: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'Взаємодія тіл. Сила. Додавання сил. Рівнодійна.' }];
export const UA_SPEED: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'Прямолінійний нерівномірний рух. Середня швидкість нерівномірного руху.' }];
export const UA_PERIOD: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'Рівномірний рух матеріальної точки по колу. Період обертання.' }];
export const UA_PENDULUM: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 9, depth: 'quantitative', quote: 'Період коливань математичного маятника.' }];
export const UA_DIVER: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'qualitative', quote: 'моделювання: … занурення і спливання підводного човна, риб' }];
export const UA_FOUNTAIN: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'qualitative', quote: 'конструювання: моделі фонтана' }];
export const UA_WORK: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'Механічна робота.' }];
export const UA_POWER: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'Потужність.' }];
export const UA_KINETIC: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'визначення: кінетичної та потенціальної енергії тіл' }];
export const UA_GEARS: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'Зубчасті передачі, шестірні.' }];
export const UA_SIMPLE_MACHINES: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'моделювання й конструювання: простих механізмів' }];
export const UA_LIFT: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'qualitative', quote: 'дії виштовхувальної й піднімальної сили' }];
export const UA_MAPS: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'вимірювання: … відстаней на планах і картах' }];
export const UA_HYDROSTATIC: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'Тиск рідин і газів. Закон Паскаля. Гідростатичний тиск.' }];
export const UA_COMMUNICATING: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'Сполучені посудини.' }];
export const UA_ATMOSPHERE: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'вимірювання й визначення: атмосферного … тиску' }];
export const UA_PARADOX: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'Тиск рідин і газів. Закон Паскаля. Гідростатичний тиск.' }];
export const UA_PASCAL: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'Закон Паскаля. … Гідравлічна машина.' }];
export const UA_LEVER: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'Прості механізми. Важіль. Умова рівноваги важеля.' }];
export const UA_EFFICIENCY: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'Корисна й затрачена робота. Коефіцієнт корисної дії.' }];
export const UA_SATELLITES: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'qualitative', quote: 'Рухи небесних тіл та штучних супутників Землі.' }];
export const UA_GRAVITY: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'qualitative', quote: 'Гравітація. Сила тяжіння Землі.' }];
export const UA_GRAVITY_MASS: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'Зв’язок сили тяжіння і маси.' }];
export const UA_PRESSURE: readonly CurriculumRef[] = [{ program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'Тиск твердих тіл на поверхню.' }];
