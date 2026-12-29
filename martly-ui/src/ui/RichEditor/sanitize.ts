/** Keep only safe formatting: bold, italic, underline, lists, paragraphs, line breaks and https links. */
const KEEP: Record<string, string> = { B: 'b', STRONG: 'b', I: 'i', EM: 'i', U: 'u', UL: 'ul', OL: 'ol', LI: 'li', P: 'p', DIV: 'p', BR: 'br', A: 'a' };
const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);

export function sanitizeRich(html: string): string {
  if (!html) return '';
  if (typeof DOMParser === 'undefined') return esc(html);
  const root = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html').body.firstChild as HTMLElement;
  const hasBlock = (el: Element) => Array.from(el.children).some(c => /^(UL|OL|P|DIV)$/.test(c.tagName));
  const walk = (n: Node): string => Array.from(n.childNodes).map(c => {
    if (c.nodeType === 3) return esc(c.textContent || '');
    if (c.nodeType !== 1) return '';
    const el = c as HTMLElement, tag = KEEP[el.tagName];
    if (tag === 'br') return '<br>';
    if ((el.tagName === 'DIV' || el.tagName === 'P') && hasBlock(el)) return walk(el);
    if (tag === 'a') { const href = el.getAttribute('href') || ''; return /^https:\/\//i.test(href) ? `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${walk(el)}</a>` : walk(el); }
    return tag ? `<${tag}>${walk(el)}</${tag}>` : walk(el);
  }).join('');
  return walk(root).replace(/<p>(\s|<br>)*<\/p>/g, '');
}

/** Plain text of some rich HTML, for counting and checks */
export function richToText(html: string): string {
  if (!html || typeof DOMParser === 'undefined') return '';
  return (new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html').body.textContent || '').trim();
}
