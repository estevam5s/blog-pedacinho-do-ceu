'use client';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { api, Apagar, Campo, CampoFoto, Carregando, Falha, Janela, Mini, Titulo, useDados, useFazer, Vazio } from '@/componentes/painel/base';
import { emSlug, plural } from '@/lib/formato';
import type { Autor, Resumo } from '@/lib/tipos';
export default function Autores() {
  const { d, erro, ler } = useDados<Autor[]>('autores'); const { d: posts } = useDados<Resumo[]>('posts'); const [a, setA] = useState<Partial<Autor> | null>(null); const fazer = useFazer(); if (erro && !d) return <Falha texto={erro} tentar={ler} />; if (!d) return <Carregando />;
  const c = (k: keyof Autor, nome: string, mais = {}) => <Campo nome={nome} valor={(a?.[k] as string) || ''} mudar={(v) => setA({ ...a, [k]: v, ...(k === 'nome' && !a?.id ? { slug: emSlug(v) } : {}) })} {...mais} />;
  return <><Titulo sub="Quem assina os posts. Cada autor tem a própria página no blog." acao={<button type="button" className="bt bt-1" onClick={() => setA({})}><Plus />Novo autor</button>}>Autores</Titulo>
    {!d.length ? <Vazio>Nenhum autor ainda.</Vazio> : <ul className="grid gap-3 md:grid-cols-2">{d.map((t) => <li key={t.id} className="cartao flex gap-4"><Mini id={t.foto} classe="h-16 w-16 !rounded-full" /><div className="min-w-0 flex-1"><p className="font-medium">{t.nome}</p><p className="text-xs text-apagado">{plural(posts?.filter((p) => p.autor === t.id && p.estado !== 'lixeira').length || 0, 'post', 'posts')}{t.cidade && `, ${t.cidade}`}</p><p className="mt-2 line-clamp-3 text-sm text-apagado">{t.bio}</p><div className="-ml-2.5 mt-2 flex"><button type="button" className="bt bt-3" onClick={() => setA(t)}>Editar</button><Apagar fazer={() => fazer(async () => { await api(`autores/${t.id}`, 'DELETE'); await ler(); }, 'Autor apagado. Os posts continuam, sem autor.')} /></div></div></li>)}</ul>}
    {a && <Janela titulo={a.id ? 'Autor' : 'Novo autor'} fechar={() => setA(null)}><form className="space-y-4" onSubmit={async (e) => { e.preventDefault(); if (await fazer(async () => { await api(a.id ? `autores/${a.id}` : 'autores', a.id ? 'PATCH' : 'POST', a); await ler(); }, 'Salvo.')) setA(null); }}>{c('nome', 'Nome', { max: 80 })}{c('slug', 'Endereço', { ajuda: `/autor/${emSlug(a.slug || a.nome || '')}`, max: 90 })}{c('bio', 'Sobre', { area: 4, max: 800 })}{c('cidade', 'Cidade', { max: 80 })}{c('site', 'Site', { dica: 'https://', max: 300 })}<CampoFoto nome="Foto" valor={a.foto || null} mudar={(foto) => setA({ ...a, foto })} /><button className="bt bt-1 w-full">Salvar</button></form></Janela>}</>;
}
