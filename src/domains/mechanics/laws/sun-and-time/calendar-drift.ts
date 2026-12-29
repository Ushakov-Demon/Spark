import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_CALENDARS } from '../../curriculum.js';

/** How far a calendar moves the equinox's date in N years, days: its year T against the Sun's T☉ (later if shorter). */
export const calendarDrift = (years: number, calendarYear: number, sunYear: number): number => years * (sunYear - calendarYear);

export default defineFormula({
  id: 'mechanics.calendar-drift',
  law: 'sun-and-time',
  title: msg('formula-mechanics-calendar-drift'),
  latex: '\\Delta = N\\,(T_\\odot - T)',
  plain: 'Δ = N·(T☉ − T)',
  argSymbols: ['N', 'T', 'T☉'],
  resultSymbol: 'Δ',
  variables: {
    'Δ': { name: msg('formula-mechanics-calendar-drift-variables-name'), unit: '' },
    N: { name: msg('formula-mechanics-calendar-drift-n-name'), unit: '' },
    T: { name: msg('formula-mechanics-calendar-drift-t-name'), unit: '' },
    'T☉': { name: msg('formula-mechanics-calendar-drift-t-name-2'), unit: '' },
  },
  curriculum: UA_CALENDARS,
  explanation: {
    novice: msg('formula-mechanics-calendar-drift-explanation-novice'),
    school: msg('formula-mechanics-calendar-drift-explanation-school'),
  },
  compute: calendarDrift,
  examples: [{ args: [1257, 365.25, 365.24219], expected: -9.817, note: 'Julian, 325–1582' }],
  textSource: 'spark',
  reviewed: false,
});
