import { Moldura } from '@/componentes/site/moldura';
import { bd } from '@/lib/banco';
import { Busca } from '@/lib/paginas';
import { acervo } from '@/lib/publico';
import { semAcento, soTexto } from '@/lib/formato';
export const metadata = { title: 'Buscar', robots: { index: false } };
export default async function Pagina({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const x = (await searchParams).q, q = (Array.isArray(x) ? x[0] : x) || ''; const a = await acervo(); const t = semAcento(q.trim().slice(0, 80));
  const textos = t.length > 1 ? await bd<{ id: string; conteudo: string }[]>('GET', 'blog_posts?select=id,conteudo&tipo=eq.post&estado=eq.publicado', { cache: 300 }) : [];
  return <Moldura a={a.ap}><Busca a={a} q={q} achados={new Set(textos.filter((p) => semAcento(soTexto(p.conteudo)).includes(t)).map((p) => p.id))} /></Moldura>;
}
