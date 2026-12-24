import { Inicio } from '@/componentes/site/inicio';
import { Moldura } from '@/componentes/site/moldura';
import { acervo, maisLidos, SITE } from '@/lib/publico';
export const metadata = { alternates: { canonical: '/', types: { 'application/rss+xml': '/rss.xml' } } };
export default async function Pagina() {
  const a = await acervo(); const lidos = a.ap.inicio.some((b) => b.ativo && b.tipo === 'populares') ? await maisLidos() : [];
  return <Moldura a={a.ap}><Inicio a={a} lidos={lidos} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Blog', name: a.ap.geral.nome, description: a.ap.geral.descricao, url: SITE, inLanguage: 'pt-BR' }).replace(/</g, '\\u003c') }} /></Moldura>;
}
