import Link from 'next/link';
import type { Acervo } from '@/lib/publico';
import { comIndice, foto, srcs } from '@/lib/formato';
import type { Post } from '@/lib/tipos';
import { Cartao, Etiquetas, Foto, Linha, Rotulo } from './pecas';
import { Compartilhar, Fotos, Newsletter, Progresso } from './vivo';
const responsivo = (h: string) => h.replace(/<img src="\/midia\/([0-9a-f-]{36})"/g, (_, id) => `<img loading="lazy" decoding="async" src="${foto(id, 1080)}" srcset="${srcs(id)}" sizes="(max-width:800px) 92vw, 760px"`);
export function Artigo({ p, a, url }: { p: Post; a: Acervo; url: string }) {
  const o = a.ap.post, pg = p.tipo === 'pagina'; const { html, itens } = comIndice(responsivo(p.conteudo)); const au = a.autores.find((x) => x.id === p.autor);
  const i = a.posts.findIndex((x) => x.id === p.id), novo = i > 0 ? a.posts[i - 1] : null, velho = i >= 0 ? a.posts[i + 1] : null;
  const pontos = (x: { tags: string[] }) => x.tags.filter((t) => p.tags.includes(t)).length;
  const parecidos = a.posts.filter((x) => x.id !== p.id).map((x, n) => ({ x, n: pontos(x) * 100 - n })).sort((m, n) => n.n - m.n).slice(0, 4).map((x) => x.x);
  const escolhas = a.posts.filter((x) => x.destaque && x.id !== p.id).slice(0, 3), lateral = o.lateral && !pg;
  return (
    <>
      {o.progresso && !pg && <Progresso />}<Fotos />
      <article>
        <header className="s-caixa s-alto"><h1>{p.titulo || 'Sem título'}</h1>{p.resumo && <p>{p.resumo}</p>}{!pg && <><Etiquetas p={p} a={a} max={8} /><Linha p={p} a={a} foto /></>}</header>
        {p.capa && <figure className="s-caixa s-capona"><Foto id={p.capa} alt={p.capa_alt} tam="(max-width:1300px) 94vw, 1240px" primeiro />{p.capa_legenda && <figcaption>{p.capa_legenda}</figcaption>}</figure>}
        <div className={`s-caixa s-texto ${lateral ? '' : 's-uma'}`}>
          <div>{o.indice && itens.length > 2 && <nav className="s-indice" aria-label="Neste post"><h2>Neste post</h2><ol>{itens.map((x) => <li key={x.id} className={`n${x.n}`}><a href={`#${x.id}`}>{x.nome}</a></li>)}</ol></nav>}
            <div className="corpo" dangerouslySetInnerHTML={{ __html: html }} />{o.compartilhar && !pg && <Compartilhar titulo={p.titulo} url={url} />}</div>
          {lateral && <aside>{o.autor && au && <div className="s-au"><h2>Escrito por</h2><Link href={`/autor/${au.slug}`}><Foto id={au.foto} alt="" tam="56px" className="s-rosto" /><span><b>{au.nome}</b><small>{au.bio}</small></span></Link></div>}{escolhas.length > 0 && <div className="s-esc"><h2>Escolhas do editor</h2>{escolhas.map((x) => <Link key={x.id} href={`/${x.slug}`}><Foto id={x.capa} alt="" tam="90px" /><b>{x.titulo}</b></Link>)}</div>}<div className="s-chama"><h3>Receba os novos posts por e-mail</h3><Newsletter /></div></aside>}
        </div>
      </article>
      {o.vizinhos && !pg && (novo || velho) && <nav className="s-caixa s-vizinhos" aria-label="Outros posts">{velho ? <Link href={`/${velho.slug}`}><Foto id={velho.capa} alt="" tam="80px" /><span><small>Post anterior</small><b>{velho.titulo}</b></span></Link> : <span />}{novo && <Link href={`/${novo.slug}`} className="s-dir"><span><small>Próximo post</small><b>{novo.titulo}</b></span><Foto id={novo.capa} alt="" tam="80px" /></Link>}</nav>}
      {o.relacionados && !pg && parecidos.length > 0 && <section className="s-caixa s-bloco"><Rotulo>Você também pode gostar</Rotulo><div className="s-quatro">{parecidos.map((x) => <Cartao key={x.id} p={x} a={a} curto />)}</div></section>}
    </>
  );
}
