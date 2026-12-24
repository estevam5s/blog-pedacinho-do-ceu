'use client';
import { useState } from 'react';
import { Abertura, Atividade, DeOnde, Escrever, Horas, Lidos, Pilha, PorEtiqueta, Saude, Visitas, type Numeros, type Registro } from '@/componentes/painel/bento';
import { Carregando, Falha, useDados } from '@/componentes/painel/base';
import type { Resumo, Tag } from '@/lib/tipos';
export default function Visao() {
  const [dias, setDias] = useState<'7' | '30' | '90'>('30'); const mes = useDados<Numeros>('numeros?dias=30'), n = useDados<Numeros>(`numeros?dias=${dias}`), p = useDados<Resumo[]>('posts'), t = useDados<Tag[]>('tags'), r = useDados<Registro[]>('registro'), c = useDados<{ nome: string; email: string }>('conta');
  const erro = mes.erro || p.erro || t.erro; if (erro && !(mes.d && p.d && t.d)) return <Falha texto={erro} tentar={() => { mes.ler(); p.ler(); t.ler(); r.ler(); c.ler(); }} />; if (!mes.d || !p.d || !t.d || !c.d) return <Carregando />;
  const posts = p.d.filter((x) => x.tipo === 'post'), ar = posts.filter((x) => x.estado === 'publicado' && Date.parse(x.publicado_em!) <= Date.now());
  return <><h1 className="sr-only">Visão geral</h1><div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"><Abertura nome={c.d.nome || c.d.email} n={mes.d} /><Pilha posts={ar} /><Saude posts={ar} /><Visitas n={n.d || mes.d} dias={dias} mudar={setDias} /><PorEtiqueta posts={ar} tags={t.d} /><Escrever rascunhos={p.d.filter((x) => x.estado === 'rascunho')} agendados={posts.filter((x) => x.estado === 'publicado' && Date.parse(x.publicado_em!) > Date.now())} /><Horas n={mes.d} /><Lidos n={mes.d} posts={p.d} /><DeOnde n={mes.d} /><Atividade l={r.d || []} className="sm:col-span-2 lg:col-span-4" max={8} /></div></>;
}
