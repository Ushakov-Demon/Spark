/**
 * UI-agnostic explanation document. The console renders it as text,
 * a web UI can render the same blocks as cards, KaTeX formulas, tables.
 */
export type Block =
  | { readonly kind: 'heading'; readonly depth: 1 | 2 | 3; readonly text: string }
  | { readonly kind: 'paragraph'; readonly text: string }
  | { readonly kind: 'formula'; readonly plain: string; readonly latex: string }
  | { readonly kind: 'list'; readonly items: readonly string[]; /** The board's lines: kept in SI, whatever units the reader chose. */ readonly si?: true }
  | { readonly kind: 'table'; readonly head: readonly string[]; readonly rows: readonly (readonly string[])[] }
  | { readonly kind: 'note'; readonly tone: 'info' | 'warning'; readonly text: string }
  /** The headline result of an experiment — shown first, prominently. */
  | { readonly kind: 'summary'; readonly tone: 'success' | 'failure' | 'neutral'; readonly lines: readonly string[] }
  /** Collapsed by default: "show the whole process". */
  | { readonly kind: 'details'; readonly summary: string; readonly blocks: readonly Block[] };

/**
 * A link inside a block's text, to a source: `link(title, url)`. The HTML renderer makes it an anchor, the text one
 * prints the title and the address. (Control characters mark it: they never occur in the lab's texts.)
 */
export const link = (text: string, url: string): string => `\u0001${text}\u0002${url}\u0003`;
/** Finds the links `link` wrote: the text in group 1, the address in group 2. */
export const LINK_PATTERN = /\u0001([^\u0002]*)\u0002([^\u0003]*)\u0003/g;

export const h = (depth: 1 | 2 | 3, text: string): Block => ({ kind: 'heading', depth, text });
export const p = (text: string): Block => ({ kind: 'paragraph', text });
export const list = (items: readonly string[], si?: true): Block => (si ? { kind: 'list', items, si } : { kind: 'list', items });
export const note = (tone: 'info' | 'warning', text: string): Block => ({ kind: 'note', tone, text });
