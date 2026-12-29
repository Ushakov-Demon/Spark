import { getSource } from '../src/knowledge/sources.js';
import type { SourceId } from '../src/knowledge/types.js';

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/**
 * A source named on the page, as a link to it (a new tab): every source the page shows is a link, so this is the one
 * place that writes them. `text` — what to show (the source's title by default); without the source, just the text.
 */
export function sourceLink(id: SourceId | undefined, text?: string, className?: string): string {
  const s = id ? getSource(id) : undefined;
  const shown = esc(text ?? s?.title ?? id ?? '');
  if (!s?.url) return shown;
  return `<a${className ? ` class="${className}"` : ''} href="${esc(s.url)}" target="_blank" rel="noopener"${text ? ` title="${esc(s.title)}"` : ''}>${shown}</a>`;
}

/** The site a source is on, «en.wikipedia.org» — for the short form «Джерело: en.wikipedia.org»; '' without an address. */
export function sourceHost(id: SourceId | undefined): string {
  const url = id ? getSource(id)?.url : undefined;
  return url ? new URL(url).hostname.replace(/^www\./, '') : '';
}
