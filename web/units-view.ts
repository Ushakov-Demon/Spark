/**
 * The page's texts in the reader's units. Numbers are written into many texts (answers, the Professor's words, the
 * protocol, the scene's labels, the cards); rather than each of them asking for units, this one place turns every
 * «number + metric unit» the page shows into the units of the settings (`inShownUnits`, display-units.ts) as it
 * appears. The board stays in SI (as the school programme has it): nothing inside `.board` or `[data-si]` is touched.
 * Each text keeps what it was written as, so going back to metric shows it as it was.
 */
import type { Locale } from '../src/knowledge/i18n.js';
import { inShownUnits } from '../src/scenarios/display-units.js';

/** What a text node was written as, and what it shows now. */
const written = new WeakMap<Text, { readonly as: string; readonly shown: string }>();
const SKIP = '.board, [data-si], script, style, textarea, code';

let localeOf: () => Locale = () => 'uk';

function show(node: Text): void {
  const parent = node.parentElement;
  if (!parent || parent.closest(SKIP)) return;
  const was = written.get(node);
  // Changed by the page since (not by us): what it has now is what it was written as.
  const as = was && node.data === was.shown ? was.as : node.data;
  const shown = inShownUnits(as, localeOf());
  written.set(node, { as, shown });
  if (node.data !== shown) node.data = shown;
}

function showAll(root: Node): void {
  if (root.nodeType === Node.TEXT_NODE) return show(root as Text);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) show(n as Text);
}

/** Keep the page's texts in the reader's units from now on. */
export function watchUnits(locale: () => Locale): void {
  localeOf = locale;
  new MutationObserver((changes) => {
    for (const c of changes) {
      if (c.type === 'characterData') show(c.target as Text);
      else c.addedNodes.forEach(showAll);
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true });
  showAll(document.body);
}

/** The settings changed: every text again, from what it was written as. */
export function reshowUnits(): void {
  showAll(document.body);
}
