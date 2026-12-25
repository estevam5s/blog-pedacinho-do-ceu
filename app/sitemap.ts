import type { MetadataRoute } from 'next';
import { bd } from '@/lib/banco';
import { LEGAL } from '@/lib/legal';
import { acervo, SITE } from '@/lib/publico';
export const revalidate = 300;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> { const a = await acervo(); if (!a.ap.extra.indexar) return []; const pg = await bd<any[]>('GET', `blog_posts?select=slug,alterado_em,publicado_em&tipo=eq.pagina&estado=eq.publicado&no_google=is.true`, { cache: 300 }); return [{ url: SITE }, ...['todos', 'tags', 'autores', 'destaques', 'contato', 'legal', ...LEGAL.map((d) => `legal/${d.slug}`)].map((c) => ({ url: `${SITE}/${c}` })), ...[...a.posts.filter((p) => p.no_google), ...pg].map((p) => ({ url: `${SITE}/${p.slug}`, lastModified: p.alterado_em })), ...a.tags.filter((t) => a.posts.some((p) => p.tags.includes(t.id))).map((t) => ({ url: `${SITE}/tag/${t.slug}` })), ...a.autores.map((t) => ({ url: `${SITE}/autor/${t.slug}` }))]; }
