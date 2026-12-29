import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'evaporation',
  kind: 'model',
  name: msg('law-evaporation'),
  statement: {
    novice: msg('law-evaporation-statement-novice'),
    school: msg('law-evaporation-statement-school'),
    advanced: msg('law-evaporation-statement-advanced'),
    expert: msg('law-evaporation-statement-expert'),
  },
  history: {
    people: [],
    role: 'associated',
    when: '—',
    story: {
      school: msg('law-evaporation-story-school'),
    },
    citations: [{ source: 'wikipedia-chilton-colburn', locator: 'Lead', claim: 'Analogy named after Thomas H. Chilton and Allan Philip Colburn; stated for turbulent flow in conduits' }],
  },
  limits: {
    school: msg('law-evaporation-limits-school'),
  },
});
