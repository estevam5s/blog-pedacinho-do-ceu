import { Casca } from '@/componentes/painel/casca';
import { Entrar } from '@/componentes/painel/entrar';
import { bd } from '@/lib/banco';
import { acervo } from '@/lib/publico';
import { quem } from '@/lib/sessao';
export const dynamic = 'force-dynamic';
export default async function Porta({ children }: { children: React.ReactNode }) {
  const eu = await quem(); const a = await acervo();
  if (!eu) { const larg = new Map((await bd<{ id: string; largura: number }[]>('GET', 'blog_midia?select=id,largura', { cache: 3600 })).map((m) => [m.id, m.largura])); const l = a.posts.filter((p) => p.capa).sort((x, y) => larg.get(y.capa!)! - larg.get(x.capa!)!).slice(0, 6); // as capas mais nítidas
     return <Entrar nome={a.ap.geral.nome} logo={a.ap.geral.logo} fotos={l.map((p) => ({ id: p.capa!, titulo: p.titulo }))} />; }
  return <Casca nome={eu.nome || eu.email} blog={a.ap.geral.nome} logo={a.ap.geral.logo}>{children}</Casca>;
}
