import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';
import { LEGAL, LEGAL_DATA, LEGAL_ISO, LEGAL_URL, type DocLegal } from '@/lib/legal';

type Sla = { meta: number; disponibilidade: number | null; periodo_dias: number; desde: string; verificacoes: number; quedas: number; resposta_media_ms: number | null; medido_em: string };
const PORTAL = 'https://sistemas.estevamsouza.com.br/mcp/sla';

/** Lê os números no Portal de Sistemas por MCP. Se ele não responder, a página abre sem o quadro cheio. */
async function lerSla(): Promise<Sla | null> {
  try {
    const r = await fetch(PORTAL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'sla_do_sistema', arguments: { endereco: LEGAL_URL } } }), next: { revalidate: 300 }, signal: AbortSignal.timeout(5000) });
    const d = (await r.json())?.result?.structuredContent;
    return r.ok && typeof d?.disponibilidade === 'number' ? d : null;
  } catch { return null; }
}
const num = (n: number) => n.toLocaleString('pt-BR', { maximumFractionDigits: 2 });
const dia = (d: string) => new Date(d).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', dateStyle: 'short', timeStyle: 'short' });

async function QuadroSla() {
  const s = await lerSla();
  return (
    <section className="lg-sla" aria-label="Números medidos">
      <h2>Medido agora pelo Portal de Sistemas</h2>
      {s ? <><dl>
        <div><dt>No ar</dt><dd>{num(s.disponibilidade!)}%</dd></div><div><dt>Meta</dt><dd>{num(s.meta)}%</dd></div>
        <div><dt>Quedas</dt><dd>{num(s.quedas)}</dd></div><div><dt>Resposta média</dt><dd>{s.resposta_media_ms == null ? 'sem dado' : `${num(Math.round(s.resposta_media_ms))} ms`}</dd></div>
      </dl><p>{num(s.verificacoes)} checagens desde {dia(s.desde)}, dentro dos últimos {s.periodo_dias} dias. Lido em {dia(s.medido_em)}.</p></>
        : <p>Os números não responderam agora. Tente de novo em alguns minutos.</p>}
    </section>
  );
}

/** Texto com links [nome](endereço) e trechos de código entre crases. */
function Texto({ children }: { children: string }) {
  return <>{children.split(/(\[[^\]]+\]\([^)]+\)|`[^`]+`)/g).map((t, i): ReactNode => {
    const l = t.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (l) return l[2].startsWith('/') ? <Link key={i} href={l[2]}>{l[1]}</Link> : <a key={i} href={l[2]} target="_blank" rel="noopener noreferrer">{l[1]}</a>;
    return t.startsWith('`') ? <code key={i}>{t.slice(1, -1)}</code> : <Fragment key={i}>{t}</Fragment>;
  })}</>;
}

export function ListaLegal() {
  return <div className="lg"><ul className="lg-lista">{LEGAL.map((d) => <li key={d.slug}><Link href={`/legal/${d.slug}`}><strong>{d.titulo}</strong><span>{d.resumo}</span></Link></li>)}</ul></div>;
}
export function DocumentoLegal({ d }: { d: DocLegal }) {
  return (
    <div className="lg"><div className="lg-doc">
      <div className="lg-texto">
        <p className="lg-data">Atualizado em <time dateTime={LEGAL_ISO}>{LEGAL_DATA}</time></p>
        {d.slug === 'sla' && <QuadroSla />}
        {d.secoes.map((s) => <section key={s.h}><h2>{s.h}</h2>{s.p?.map((p) => <p key={p}><Texto>{p}</Texto></p>)}{s.l && <ul>{s.l.map((x) => <li key={x}><Texto>{x}</Texto></li>)}</ul>}</section>)}
      </div>
      <nav className="lg-outros" aria-label="Outros documentos"><h2>Outros documentos</h2>{LEGAL.filter((x) => x.slug !== d.slug).map((x) => <Link key={x.slug} href={`/legal/${x.slug}`}>{x.titulo}</Link>)}</nav>
    </div></div>
  );
}
