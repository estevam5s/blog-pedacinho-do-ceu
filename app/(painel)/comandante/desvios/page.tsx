'use client';
import { ArrowRight, Plus } from 'lucide-react';
import { useState } from 'react';
import { api, Apagar, Campo, Carregando, Falha, Janela, Titulo, useDados, useFazer, Vazio } from '@/componentes/painel/base';
type D = { id: string; de: string; para: string };
export default function Desvios() {
  const { d, erro, ler } = useDados<D[]>('desvios'); const [a, setA] = useState<Partial<D> | null>(null); const fazer = useFazer(); if (erro && !d) return <Falha texto={erro} tentar={ler} />; if (!d) return <Carregando />;
  return <><Titulo sub="Leva quem abre um endereço antigo para o novo. Quando você muda o endereço de um post no ar, o desvio é criado sozinho. Os endereços do blog anterior já estão cobertos." acao={<button type="button" className="bt bt-1" onClick={() => setA({})}><Plus />Novo desvio</button>}>Endereços</Titulo>
    {!d.length ? <Vazio>Nenhum desvio criado.</Vazio> : <ul className="cartao divide-y divide-linha !p-0">{d.map((x) => <li key={x.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 px-5 py-3 text-sm"><span className="min-w-0 break-all">{x.de}</span><ArrowRight className="h-4 w-4 shrink-0 text-apagado" /><span className="min-w-0 flex-1 break-all">{x.para}</span><button type="button" className="bt bt-3" onClick={() => setA(x)}>Editar</button><Apagar fazer={() => fazer(async () => { await api(`desvios/${x.id}`, 'DELETE'); await ler(); }, 'Desvio apagado.')} /></li>)}</ul>}
    {a && <Janela titulo={a.id ? 'Desvio' : 'Novo desvio'} fechar={() => setA(null)}><form className="space-y-4" onSubmit={async (e) => { e.preventDefault(); if (await fazer(async () => { await api(a.id ? `desvios/${a.id}` : 'desvios', a.id ? 'PATCH' : 'POST', a); await ler(); }, 'Salvo.')) setA(null); }}><Campo nome="Endereço antigo" valor={a.de || ''} mudar={(de) => setA({ ...a, de })} dica="/endereco-antigo" max={300} ajuda="Um post que existe neste endereço tem preferência sobre o desvio." /><Campo nome="Leva para" valor={a.para || ''} mudar={(para) => setA({ ...a, para })} dica="/endereco-novo ou https://" max={500} /><button className="bt bt-1 w-full">Salvar</button></form></Janela>}</>;
}
