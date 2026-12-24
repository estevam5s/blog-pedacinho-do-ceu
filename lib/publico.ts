import 'server-only';
import { cache } from 'react';
import { arrumar, type Aparencia } from './aparencia';
import { bd, rpc } from './banco';
import type { Autor, Post, Resumo, Tag } from './tipos';
const T = 300; // o que o painel muda entra na hora (revalidateTag); este tempo só serve para os posts agendados
export const CAMPOS = 'id,tipo,titulo,slug,resumo,capa,capa_alt,capa_legenda,autor,tags,estado,destaque,publicado_em,seo_titulo,seo_descricao,no_google,minutos,criado_em,alterado_em';
export type Acervo = { posts: Resumo[]; tags: Tag[]; autores: Autor[]; ap: Aparencia };
export const lerAparencia = cache(async (rascunho = false) => { const x = await bd<any[]>('GET', `blog_aparencia?select=dados&situacao=eq.${rascunho ? 'rascunho' : 'no_ar'}`, rascunho ? {} : { cache: T }); return arrumar(x[0]?.dados); });
const noAr = (p: { publicado_em: string | null }) => !!p.publicado_em && Date.parse(p.publicado_em) <= Date.now();
export const acervo = cache(async (rascunho = false): Promise<Acervo> => {
  const c = rascunho ? {} : { cache: T };
  const [posts, tags, autores, ap] = await Promise.all([bd<Resumo[]>('GET', `blog_posts?select=${CAMPOS}&tipo=eq.post&estado=eq.publicado&order=publicado_em.desc,id`, c), bd<Tag[]>('GET', 'blog_tags?select=*&order=ordem,nome', c), bd<Autor[]>('GET', 'blog_autores?select=*&order=nome', c), lerAparencia(rascunho)]);
  return { posts: posts.filter(noAr), tags, autores, ap };
});
export const lerPost = cache(async (slug: string) => { if (!/^[a-z0-9-]{1,120}$/.test(slug)) return null; const x = await bd<Post[]>('GET', `blog_posts?slug=eq.${slug}&estado=eq.publicado`, { cache: T }); return x[0] && noAr(x[0]) ? x[0] : null; });
export const desvio = async (de: string) => (await bd<{ para: string }[]>('GET', `blog_desvios?select=para&de=eq.${encodeURIComponent(de)}`, { cache: T }))[0]?.para;
export const maisLidos = cache(async (): Promise<string[]> => { try { return ((await rpc('blog_numeros', { p_dias: 30 }, 3600)).caminhos as { caminho: string }[]).map((x) => x.caminho); } catch { return []; } });
export const SITE = (process.env.SITE || 'https://blog.restpedacinhodoceu.com.br').replace(/\/$/, '');
