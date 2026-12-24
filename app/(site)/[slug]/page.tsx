import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { Artigo } from '@/componentes/site/artigo';
import { Moldura } from '@/componentes/site/moldura';
import { acervo, desvio, lerPost, SITE } from '@/lib/publico';
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = true;
export const generateStaticParams = async () => [];
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = await lerPost((await params).slug); if (!p) return {};
  const t = p.seo_titulo || p.titulo, d = p.seo_descricao || p.resumo;
  return { title: t, description: d, alternates: { canonical: `/${p.slug}` }, robots: p.no_google ? undefined : { index: false }, openGraph: { title: t, description: d, url: `/${p.slug}`, type: 'article', locale: 'pt_BR', publishedTime: p.publicado_em || undefined, modifiedTime: p.alterado_em, images: p.capa ? [`/midia/${p.capa}?l=1080`] : undefined } };
}
export default async function Pagina({ params }: P) {
  const { slug } = await params; const p = await lerPost(slug);
  if (!p) { const para = await desvio(`/${slug}`); if (para) permanentRedirect(para); notFound(); }
  const a = await acervo(); const au = a.autores.find((x) => x.id === p.autor), url = `${SITE}/${p.slug}`;
  return <Moldura a={a.ap}><Artigo p={p} a={a} url={url} />{p.tipo === 'post' && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.titulo, description: p.resumo, datePublished: p.publicado_em, dateModified: p.alterado_em, image: p.capa ? `${SITE}/midia/${p.capa}?l=1080` : undefined, author: au ? { '@type': 'Person', name: au.nome, url: `${SITE}/autor/${au.slug}` } : undefined, mainEntityOfPage: url, inLanguage: 'pt-BR' }).replace(/</g, '\\u003c') }} />}</Moldura>;
}
