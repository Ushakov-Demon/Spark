/**
 * Variants of one thing: the same vessel in its sizes, a heater in its models, a solution at its strengths. They are
 * one card (things that differ in what they are made of are cards of their own); the variant is turned by a vertical
 * stepper on it — ▲ the larger, ▼ the smaller — while the row of things turns sideways. One for the shelf and for the
 * choosing over the table. It draws, it decides nothing: what the variants are and what a choice does come from the page.
 */

/** The variants of a card: their labels in order, the one shown now. */
export interface Variants {
  readonly labels: readonly string[];
  readonly at: number;
}

/** A vertical stepper: ▲ the next variant, its label, ▼ the one before; `turn` gets the new index. */
export function variantStepper(v: Variants, turn: (i: number) => void, words: { readonly up: string; readonly down: string }): HTMLElement {
  const box = document.createElement('div');
  box.className = 'variants';
  const up = arrow('▲', words.up);
  const down = arrow('▼', words.down);
  const label = document.createElement('span');
  label.className = 'variant-label';
  label.setAttribute('aria-live', 'polite');
  const show = (at: number) => {
    label.textContent = v.labels[at] ?? '';
    up.disabled = at >= v.labels.length - 1;
    down.disabled = at <= 0;
  };
  let at = v.at;
  const go = (by: number) => {
    const next = Math.max(0, Math.min(v.labels.length - 1, at + by));
    if (next === at) return;
    at = next;
    show(at);
    turn(at);
  };
  up.onclick = (e) => {
    e.stopPropagation();
    go(1);
  };
  down.onclick = (e) => {
    e.stopPropagation();
    go(-1);
  };
  box.append(up, label, down);
  show(at);
  return box;
}

function arrow(text: string, label: string): HTMLButtonElement {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'variant-arrow';
  b.textContent = text;
  b.setAttribute('aria-label', label);
  b.title = label;
  return b;
}
