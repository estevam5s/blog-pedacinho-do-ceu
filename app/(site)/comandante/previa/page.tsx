import { notFound } from 'next/navigation';
import { Artigo } from '@/componentes/site/artigo';
import { Inicio } from '@/componentes/site/inicio';
import { Moldura } from '@/componentes/site/moldura';
import { bd } from '@/lib/banco';
import { Busca, Destaques, PaginaContato, Todos, TodasTags, TodosAutores, UmaTag, UmAutor } from '@/lib/paginas';
import { acervo, maisLidos, SITE } from '@/lib/publico';
import { quem } from '@/lib/sessao';
import type { Post } from '@/lib/tipos';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Prévia', robots: { index: false, follow: false } };
/** O blog com a aparência que ainda não foi publicada. Só abre para quem entrou no painel. */
export default async function Previa({ searchParams }: { searchParams: Promise<{ pagina?: string; post?: string }> }) {
  if (!(await quem())) notFound(); const { pagina = '/', post } = await searchParams;
  const a = await acervo(!post); const [cam, busca] = pagina.split('?'), [, x = '', y = ''] = cam.split('/'); const pg = new URLSearchParams(busca).get('pagina') || undefined;
  const miolo = async () => {
    if (post) { const p = /^[0-9a-f-]{36}$/.test(post) ? (await bd<Post[]>('GET', `blog_posts?id=eq.${post}`))[0] : null; if (!p) notFound(); return <><p className="s-aviso">Prévia do que está salvo no painel. {p.estado === 'publicado' ? 'Este post já está no ar.' : 'Ainda não está no ar.'}</p><Artigo p={p} a={a} url={`${SITE}/${p.slug}`} /></>; }
    switch (x) {
      case '': return <Inicio a={a} lidos={await maisLidos()} />;
      case 'todos': return <Todos a={a} pagina={pg} />; case 'destaques': return <Destaques a={a} />; case 'tags': return <TodasTags a={a} />; case 'autores': return <TodosAutores a={a} />; case 'contato': return <PaginaContato a={a} />; case 'busca': return <Busca a={a} />;
      case 'tag': return <UmaTag a={a} slug={y} pagina={pg} />; case 'autor': return <UmAutor a={a} slug={y} pagina={pg} />;
      default: { const p = /^[a-z0-9-]+$/.test(x) ? (await bd<Post[]>('GET', `blog_posts?slug=eq.${x}&estado=eq.publicado`))[0] : null; if (!p) notFound(); return <Artigo p={p} a={a} url={`${SITE}/${p.slug}`} />; }
    }
  };
  return <Moldura a={a.ap} previa>{await miolo()}</Moldura>;
}
