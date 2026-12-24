'use client';
import { Download } from 'lucide-react';
import { useState } from 'react';
import { api, Apagar, baixar, Carregando, Falha, Procurar, Selo, Titulo, useDados, useFazer, Vazio } from '@/componentes/painel/base';
import { plural, quando } from '@/lib/formato';
type I = { id: string; email: string; origem: string; ativo: boolean; chave: string; criado_em: string };
export default function News() {
  const { d, erro, ler, mudar } = useDados<I[]>('inscritos'); const [q, setQ] = useState(''); const fazer = useFazer(); if (erro && !d) return <Falha texto={erro} tentar={ler} />; if (!d) return <Carregando />; const l = d.filter((i) => i.email.includes(q.toLowerCase().trim())), at = d.filter((i) => i.ativo);
  // ' na frente de = + - @ impede que o Excel trate o texto como fórmula
  const c = (s: string) => `"${s.replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
  return <><Titulo sub={`${plural(at.length, 'pessoa quer', 'pessoas querem')} receber os posts. O painel guarda a lista; o envio é feito por um serviço de e-mail, com o arquivo que você baixa aqui.`} acao={<button type="button" className="bt bt-1" disabled={!at.length} onClick={() => baixar(`inscritos-${new Date().toISOString().slice(0, 10)}.csv`, '\ufeffe-mail;entrou em;link para sair\r\n' + at.map((i) => [c(i.email), c(quando(i.criado_em)), c(`${location.origin}/sair/${i.chave}`)].join(';')).join('\r\n'), 'text/csv')}><Download />Baixar lista</button>}>Newsletter</Titulo>{d.length > 0 && <div className="mb-4 flex"><Procurar valor={q} mudar={setQ} dica="Procurar e-mail" /></div>}
    {!l.length ? <Vazio>{d.length ? 'Nenhum e-mail assim.' : 'Ninguém se inscreveu ainda.'}</Vazio> : <ul className="cartao divide-y divide-linha !p-0">{l.slice(0, 500).map((i) => <li key={i.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 px-5 py-3 text-sm"><span className="min-w-0 flex-1 truncate">{i.email}</span>{!i.ativo && <Selo>Saiu</Selo>}<span className="numero text-xs text-apagado">{quando(i.criado_em)}</span><button type="button" className="bt bt-3" onClick={() => fazer(async () => { await api(`inscritos/${i.id}`, 'PATCH', { ativo: !i.ativo }); mudar((x) => x.map((y) => (y.id === i.id ? { ...y, ativo: !i.ativo } : y))); })}>{i.ativo ? 'Pausar' : 'Reativar'}</button><Apagar fazer={() => fazer(async () => { await api(`inscritos/${i.id}`, 'DELETE'); mudar((x) => x.filter((y) => y.id !== i.id)); }, 'Apagado.')} /></li>)}</ul>}</>;
}
