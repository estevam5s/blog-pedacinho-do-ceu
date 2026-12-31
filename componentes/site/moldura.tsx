import Link from 'next/link';
import type { ReactNode } from 'react';
import { cssDe, cssLivre, type Aparencia, type Link as L } from '@/lib/aparencia';
import { foto } from '@/lib/formato';
import { RESERVAR, reservas } from '@/lib/reservas';
import ChatSistema from './chat-sistema';
import { AoVivo, Menu, Newsletter, Visita } from './vivo';
const Ir = ({ l }: { l: L }) => (l.para.startsWith('/') ? <Link href={l.para}>{l.nome}</Link> : <a href={l.para || undefined} {...(/^https?:/.test(l.para) ? { target: '_blank', rel: 'noopener' } : {})}>{l.nome}</a>);
// eslint-disable-next-line @next/next/no-img-element
const Logo = ({ a }: { a: Aparencia }) => <Link href="/" className="s-logo" aria-label={`${a.geral.nome}, início`}>{a.geral.logo && <img src={foto(a.geral.logo, 320)} alt="" width={64} height={64} />}{(a.geral.mostrarNome || !a.geral.logo) && <span>{a.geral.nome}</span>}</Link>;
export async function Moldura({ a, children, previa, limpa }: { a: Aparencia; children: ReactNode; previa?: boolean; limpa?: boolean }) {
  const reserva = previa || limpa ? null : await reservas();
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: cssDe(a) + cssLivre(a.extra.css) }} />
      {previa ? <AoVivo /> : <Visita />}
      <a href="#conteudo" className="s-pula">Pular para o conteúdo</a>
      {!limpa && <header className={`s-topo s-t-${a.topo.alinhamento} ${a.topo.fixo ? 's-fixo' : ''}`}><div className="s-caixa"><Logo a={a} /><Menu><ul>{a.topo.menu.map((l, i) => <li key={i}><Ir l={l} /></li>)}</ul></Menu>{a.topo.busca && <Link href="/busca" className="s-lupinha" aria-label="Buscar no blog"><svg viewBox="0 0 24 24" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" /></svg></Link>}</div></header>}
      <main id="conteudo">{children}</main>
      {!limpa && <footer className="s-pe"><div className="s-caixa">
        {a.rodape.newsletter && <div className="s-pe-news"><h2>Receba os novos posts por e-mail</h2><Newsletter /></div>}
        <div className="s-pe-alto"><div><Logo a={a} /><p>{a.rodape.descricao}</p>{reserva && <p className="s-reserva">{reserva.texto}. {reserva.fechado && `${reserva.fechado}. `}<a href={RESERVAR}>Reservar mesa</a></p>}</div>{a.rodape.social.length > 0 && <div><h3>Social</h3><ul>{a.rodape.social.map((l, i) => <li key={i}><Ir l={l} /></li>)}</ul></div>}{a.rodape.colunas.map((c, i) => <div key={i}><h3>{c.titulo}</h3><ul>{c.links.map((l, k) => <li key={k}><Ir l={l} /></li>)}</ul></div>)}</div>
        <nav className="s-legal" aria-label="Documentos legais"><Link href="/legal/privacidade">Privacidade</Link><Link href="/legal/termos">Termos de uso</Link><Link href="/legal/cookies">Cookies</Link><Link href="/legal/sla">SLA</Link><Link href="/legal">Todos os documentos</Link></nav>
        <p className="s-assina">© {new Date().getFullYear()} {a.rodape.assinatura}</p></div></footer>}
      {!previa && !limpa && <ChatSistema />}
    </>
  );
}
