import { msg } from '../../../../knowledge/messages.js';
import { FOURIER } from '../../../../knowledge/people/fourier.js';
import { NEWTON } from '../../../../knowledge/people/newton.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'linear-heat-transfer',
  kind: 'law',
  name: msg('law-linear-heat-transfer'),
  statement: {
    novice: msg('law-linear-heat-transfer-statement-novice'),
    school: msg('law-linear-heat-transfer-statement-school'),
    advanced: msg('law-linear-heat-transfer-statement-advanced'),
  },
  history: {
    people: [NEWTON, FOURIER],
    role: 'associated',
    when: '1701–1822',
    story: {
      school: msg('law-linear-heat-transfer-story-school'),
    },
    citations: [
      { source: 'wikipedia-newton-cooling', locator: 'History', claim: 'Newton published his work on cooling anonymously in 1701' },
      { source: 'wikipedia-fourier', locator: 'The Analytic Theory of Heat', claim: 'Fourier based his reasoning on Newton’s law of cooling' },
    ],
  },
});
