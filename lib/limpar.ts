import sanitizeHtml from 'sanitize-html';
/** O texto do post só guarda o que o editor produz: nada de script, evento ou quadro de outro site. */
export function limparHtml(h: string) {
  const sem = (html: string) => sanitizeHtml(html, {
    allowedTags: ['p', 'h2', 'h3', 'h4', 'ul', 'ol', 'li', 'strong', 'em', 'u', 's', 'a', 'br', 'hr', 'code', 'pre', 'blockquote', 'mark', 'figure', 'figcaption', 'img', 'iframe', 'div', 'table', 'thead', 'tbody', 'tr', 'td', 'th'],
    allowedAttributes: { a: ['href', 'target', 'rel', 'class'], img: ['src', 'alt', 'width', 'height'], iframe: ['src', 'title', 'allowfullscreen'], figure: ['class'], div: ['class'], blockquote: ['class'], p: ['style'], h2: ['style'], h3: ['style'], h4: ['style'], td: ['colspan', 'rowspan'], th: ['colspan', 'rowspan'] },
    allowedClasses: { figure: ['foto', 'galeria', 'video', 'larga'], div: ['aviso', 'azul', 'amarelo', 'verde', 'vermelho'], blockquote: ['realce'], a: ['botao'] },
    allowedStyles: { '*': { 'text-align': [/^(left|center|right)$/] } }, allowedSchemes: ['http', 'https', 'mailto', 'tel'], allowProtocolRelative: false,
    exclusiveFilter: (q) => (q.tag === 'iframe' && !/^https:\/\/www\.youtube-nocookie\.com\/embed\/[\w-]{6,20}$/.test(q.attribs.src || '')) || (q.tag === 'img' && !/^(\/midia\/[0-9a-f-]{36}|https:\/\/)/.test(q.attribs.src || '')),
    transformTags: { a: (t, a) => ({ tagName: t, attribs: { ...a, ...(/^https?:/.test(a.href || '') ? { target: '_blank', rel: 'noopener' } : {}) } }) },
  });
  return sem(h).replace(/<p[^>]*>(\s|&nbsp;|<br\s*\/?>)*<\/p>/g, '').slice(0, 400_000);
}
