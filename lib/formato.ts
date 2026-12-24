export const LARGURAS = [320, 640, 1080, 1800];
export const foto = (id: string, l?: number) => `/midia/${id}${l ? `?l=${l}` : ''}`;
export const srcs = (id: string) => LARGURAS.map((l) => `${foto(id, l)} ${l}w`).join(', ');
export const dia = (s?: string | null, o: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) => (s ? new Date(s).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo', ...o }) : '');
export const quando = (s?: string | null) => (s ? new Date(s).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' }) : '');
export const semAcento = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export const emSlug = (t: string) => semAcento(t).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 90).replace(/-+$/, '');
export const soTexto = (h: string) => h.replace(/<\/(p|h\d|li|blockquote|figcaption|td|th)>/g, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
export const palavras = (h: string) => { const t = soTexto(h); return t ? t.split(' ').length : 0; };
export const minutosDe = (h: string) => Math.max(1, Math.round(palavras(h) / 200));
export const num = (n: number) => n.toLocaleString('pt-BR');
export const plural = (n: number, um: string, mais: string) => `${num(n)} ${n === 1 ? um : mais}`;
export const tamanho = (b: number) => (b >= 1048576 ? `${(b / 1048576).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);
/** Títulos do texto viram âncoras; devolve o HTML pronto e o índice. */
export function comIndice(h: string) {
  const itens: { id: string; nome: string; n: number }[] = []; const usados = new Set<string>();
  const html = h.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_, n, d) => { const nome = soTexto(d); let id = emSlug(nome) || 'parte'; while (usados.has(id)) id += '-2'; usados.add(id); itens.push({ id, nome, n: +n }); return `<h${n} id="${id}">${d}</h${n}>`; });
  return { html, itens };
}
