import type { Resumo } from './tipos';
/** O que falta num post para ele aparecer bem no blog, no Google e nas redes. */
export function falta(p: Resumo) { const f: string[] = []; if (!p.capa) f.push('sem foto de capa'); else if (!p.capa_alt) f.push('capa sem descrição'); if (!p.resumo) f.push('sem resumo'); if (p.tipo === 'post' && !p.tags.length) f.push('sem etiqueta'); if (!p.autor) f.push('sem autor'); if ((p.seo_titulo || p.titulo).length > 70) f.push('título longo para o Google'); return f; }
export const PONTOS = 5;
export const nota = (l: Resumo[]) => (l.length ? Math.round((1 - l.reduce((s, p) => s + Math.min(PONTOS, falta(p).length), 0) / (l.length * PONTOS)) * 100) : 0);
export const situacao = (p: Resumo): ['bom' | 'meio' | 'neutro' | 'ruim' | 'marca', string] => p.estado === 'lixeira' ? ['ruim', 'Lixeira'] : p.estado === 'rascunho' ? ['meio', 'Rascunho'] : Date.parse(p.publicado_em!) > Date.now() ? ['marca', 'Agendado'] : ['bom', 'No ar'];
