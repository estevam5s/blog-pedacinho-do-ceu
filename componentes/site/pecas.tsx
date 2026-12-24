import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Acervo } from '@/lib/publico';
import type { Resumo } from '@/lib/tipos';
import { dia, foto, plural, srcs } from '@/lib/formato';

export const Negrito = ({ t }: { t: string }) => <>{t.split(/\*\*(.+?)\*\*/g).map((x, i) => (i % 2 ? <strong key={i}>{x}</strong> : x))}</>;
export function Foto({ id, alt, tam = '(max-width:700px) 92vw, 420px', primeiro, className = '' }: { id: string | null; alt: string; tam?: string; primeiro?: boolean; className?: string }) {
  if (!id) return <span className={`s-foto s-sem ${className}`} aria-hidden />;
  // eslint-disable-next-line @next/next/no-img-element
  return <span className={`s-foto ${className}`}><img src={foto(id, 1080)} srcSet={srcs(id)} sizes={tam} alt={alt} loading={primeiro ? 'eager' : 'lazy'} fetchPriority={primeiro ? 'high' : undefined} decoding="async" /></span>;
}
export const Etiquetas = ({ p, a, max = 3 }: { p: Resumo; a: Acervo; max?: number }) => { const l = p.tags.map((id) => a.tags.find((t) => t.id === id)).filter((t) => !!t).slice(0, max); return l.length ? <div className="s-etqs">{l.map((t) => <Link key={t.id} href={`/tag/${t.slug}`} className="s-etq">{t.nome}</Link>)}</div> : null; };
export function Linha({ p, a, foto: comFoto }: { p: Resumo; a: Acervo; foto?: boolean }) {
  const c = a.ap.cartoes, au = a.autores.find((x) => x.id === p.autor); const autor = c.autor && au, partes = [c.data && dia(p.publicado_em), c.minutos && `${p.minutos} min de leitura`].filter(Boolean);
  if (!autor && !partes.length) return null;
  return <div className="s-linha">{comFoto && autor && au.foto && <Link href={`/autor/${au.slug}`} aria-hidden tabIndex={-1}><Foto id={au.foto} alt="" tam="44px" className="s-rosto" /></Link>}<div>{autor && <span>por <Link href={`/autor/${au.slug}`}>{au.nome}</Link></span>}{partes.length > 0 && <time dateTime={p.publicado_em || ''}>{partes.join(', ')}</time>}</div></div>;
}
export function Cartao({ p, a, grande, curto, primeiro }: { p: Resumo; a: Acervo; grande?: boolean; curto?: boolean; primeiro?: boolean }) {
  const c = a.ap.cartoes; const est = grande || curto ? 'simples' : c.estilo;
  return (
    <article className={`s-cartao s-${est} ${grande ? 's-grande' : ''} ${curto ? 's-curto' : ''} ${c.efeito ? 's-efeito' : ''}`}>
      <Link href={`/${p.slug}`} className="s-capa" tabIndex={-1} aria-hidden><Foto id={p.capa} alt="" primeiro={primeiro} tam={grande ? '(max-width:900px) 92vw, 800px' : undefined} /></Link>
      <div className="s-corpo">{c.etiquetas && !curto && <Etiquetas p={p} a={a} />}
        <h3><Link href={`/${p.slug}`}>{p.titulo}</Link></h3>{c.resumo && !curto && p.resumo && <p>{p.resumo}</p>}{!curto && <Linha p={p} a={a} foto={grande} />}</div>
    </article>
  );
}
export const Grade = ({ posts, a, primeiro }: { posts: Resumo[]; a: Acervo; primeiro?: boolean }) => <div className={`s-grade ${a.ap.cartoes.estilo === 'lista' ? 's-grade-lista' : ''}`}>{posts.map((p, i) => <Cartao key={p.id} p={p} a={a} primeiro={primeiro && i < 3} />)}</div>;
export const Rotulo = ({ children }: { children: ReactNode }) => (children ? <h2 className="s-rotulo">{children}</h2> : null);
export const Cabeca = ({ titulo, texto, capa, extra }: { titulo: string; texto?: string; capa?: string | null; extra?: ReactNode }) => <header className="s-cabeca s-caixa">{capa && <Foto id={capa} alt="" tam="120px" className="s-redonda" />}<h1>{titulo}</h1>{texto && <p>{texto}</p>}{extra}</header>;
export function Paginas({ total, pagina, por, base }: { total: number; pagina: number; por: number; base: string }) {
  const n = Math.ceil(total / por); if (n < 2) return null; const l = (p: number) => `${base}${base.includes('?') ? '&' : '?'}pagina=${p}`;
  return <nav className="s-paginas" aria-label="Páginas">{pagina > 1 && <Link href={l(pagina - 1)} className="s-botao">Mais novos</Link>}<span>{pagina} de {n}</span>{pagina < n && <Link href={l(pagina + 1)} className="s-botao">Mais antigos</Link>}</nav>;
}
export const quantos = (n: number) => plural(n, 'post', 'posts');
