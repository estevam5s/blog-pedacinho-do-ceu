import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DocumentoLegal } from '@/componentes/site/documentos';
import { LEGAL, docLegal } from '@/lib/legal';
import { Moldura } from '@/componentes/site/moldura';
import { Cabeca } from '@/componentes/site/pecas';
import { lerAparencia } from '@/lib/publico';
import '../legal.css';

type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => LEGAL.map((d) => ({ slug: d.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const d = docLegal((await params).slug);
  const { geral: g } = await lerAparencia();
  return d ? { title: d.titulo, description: d.resumo, alternates: { canonical: `/legal/${d.slug}` }, openGraph: { title: d.titulo, description: d.resumo, url: `/legal/${d.slug}`, images: g.imagemSocial ? [`/midia/${g.imagemSocial}?l=1080`] : undefined } } : { title: 'Página não encontrada', robots: { index: false } };
}

export default async function Pagina({ params }: P) {
  const d = docLegal((await params).slug);
  if (!d) notFound();
  const a = await lerAparencia();
  return <Moldura a={a}><Cabeca titulo={d.titulo} texto={d.resumo} /><DocumentoLegal d={d} /></Moldura>;
}
