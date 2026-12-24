import Link from 'next/link';
import type { Acervo } from '@/lib/publico';
import type { Bloco } from '@/lib/aparencia';
import type { Resumo } from '@/lib/tipos';
import { Cartao, Foto, Grade, Negrito, Rotulo } from './pecas';
import { Newsletter } from './vivo';
const Botao = ({ b }: { b: Bloco }) => (b.botao && b.link ? <Link href={b.link} className="s-botao">{b.botao}</Link> : null);
export function Inicio({ a, lidos }: { a: Acervo; lidos: string[] }) {
  const usados = new Set<string>(); const blocos = a.ap.inicio.filter((b) => b.ativo);
  // os destaques têm lugar próprio: a grade não repete o que já apareceu
  const reservados = new Set(blocos.some((b) => b.tipo === 'destaques') ? a.posts.filter((p) => p.destaque).map((p) => p.id) : []);
  const pega = (n: number, f: (p: Resumo) => boolean = () => true) => { const l = a.posts.filter((p) => !usados.has(p.id) && !reservados.has(p.id) && f(p)).slice(0, n); l.forEach((p) => usados.add(p.id)); return l; };
  const temNews = blocos.some((b) => b.tipo === 'newsletter');
  if (!a.posts.length) return <section className="s-caixa s-bloco"><h1 className="s-abertura">Os primeiros posts chegam em breve.</h1></section>;
  return blocos.map((b, i) => {
    const el = (() => { switch (b.tipo) {
      case 'abertura': return <h1 className="s-abertura"><Negrito t={b.texto} /></h1>;
      case 'tags': { const l = a.tags.filter((t) => t.popular && a.posts.some((p) => p.tags.includes(t.id))).slice(0, b.qtd); return l.length ? <><Rotulo>{b.titulo}</Rotulo><div className="s-tags">{l.map((t) => <Link key={t.id} href={`/tag/${t.slug}`}><Foto id={t.capa} alt="" tam="260px" primeiro /><span>{t.nome}</span></Link>)}</div></> : null; }
      case 'novidades': { const [g, ...r] = pega(b.qtd + 1); return g ? <><Rotulo>{b.titulo}</Rotulo><div className={`s-novo ${r.length ? '' : 's-so'}`}><div><Cartao p={g} a={a} grande primeiro />{!temNews && <div className="s-chama"><h3>Receba os novos posts por e-mail</h3><Newsletter /></div>}</div>{r.length > 0 && <div>{r.map((p) => <Cartao key={p.id} p={p} a={a} />)}</div>}</div></> : null; }
      case 'destaques': { const l = a.posts.filter((p) => p.destaque).slice(0, b.qtd); return l.length ? <><Rotulo>{b.titulo}</Rotulo><div className="s-faixa"><p>{b.sub}</p><h2>{b.texto}</h2><div style={{ ['--n' as string]: Math.min(3, l.length) }}>{l.map((p) => <article key={p.id}><Link href={`/${p.slug}`}><Foto id={p.capa} alt="" tam="(max-width:700px) 80vw, 340px" /><h3>{p.titulo}</h3></Link></article>)}</div>{a.posts.filter((p) => p.destaque).length > l.length && <Link href="/destaques" className="s-mais">Ver todas as escolhas</Link>}</div></> : null; }
      case 'grade': { const l = pega(b.qtd); return l.length ? <><Rotulo>{b.titulo}</Rotulo><Grade posts={l} a={a} />{a.posts.length > usados.size + reservados.size && <p className="s-centro"><Link href="/todos" className="s-botao">Ver todos os posts</Link></p>}</> : null; }
      case 'populares': { const l = lidos.map((c) => a.posts.find((p) => `/${p.slug}` === c)).filter((p) => !!p).slice(0, b.qtd); return l.length ? <><Rotulo>{b.titulo}</Rotulo><ol className="s-lidos">{l.map((p) => <li key={p.id}><Cartao p={p} a={a} curto /></li>)}</ol></> : null; }
      case 'newsletter': return <div className="s-chama s-larga"><h2>{b.titulo}</h2>{b.texto && <p>{b.texto}</p>}<Newsletter botao={b.botao} /></div>;
      case 'texto': return <div className="s-livre">{b.titulo && <h2>{b.titulo}</h2>}{b.texto && <p><Negrito t={b.texto} /></p>}<Botao b={b} /></div>;
      case 'banner': return <div className={`s-banner ${b.imagem ? '' : 's-liso'}`}>{b.imagem && <Foto id={b.imagem} alt="" tam="100vw" />}<div><h2>{b.titulo}</h2>{b.texto && <p>{b.texto}</p>}<Botao b={b} /></div></div>;
    } })();
    return el && <section key={b.id} className={`s-caixa s-bloco ${i ? '' : 's-primeiro'}`} data-bloco={b.id}>{el}</section>;
  });
}
