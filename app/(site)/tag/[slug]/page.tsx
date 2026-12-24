import { Moldura } from '@/componentes/site/moldura';
import { UmaTag } from '@/lib/paginas';
import { acervo } from '@/lib/publico';
type P = { params: Promise<{ slug: string }>; searchParams: Promise<{ pagina?: string }> };
export async function generateMetadata({ params }: P) { const { slug } = await params; const x = (await acervo()).tags.find((y) => y.slug === slug); return x ? { title: x.nome, description: x.descricao || undefined, alternates: { canonical: `/tag/${slug}` } } : {}; }
export default async function Pagina({ params, searchParams }: P) { const a = await acervo(); return <Moldura a={a.ap}><UmaTag a={a} slug={(await params).slug} pagina={(await searchParams).pagina} /></Moldura>; }
