import { Moldura } from '@/componentes/site/moldura';
import { Cabeca } from '@/componentes/site/pecas';
import { bd } from '@/lib/banco';
import { lerAparencia } from '@/lib/publico';
export const metadata = { title: 'Sair da lista', robots: { index: false } };
async function sair(f: FormData) { 'use server'; const c = String(f.get('chave')); if (/^[0-9a-f-]{36}$/.test(c)) await bd('PATCH', `blog_inscritos?chave=eq.${c}`, { corpo: { ativo: false }, pref: 'return=minimal' }); const { redirect } = await import('next/navigation'); redirect('/sair/pronto'); }
export default async function Pagina({ params }: { params: Promise<{ chave: string }> }) { const { chave } = await params, ap = await lerAparencia(); return <Moldura a={ap}>{chave === 'pronto' ? <Cabeca titulo="Você saiu da lista" texto="Seu e-mail não recebe mais os posts." /> : <Cabeca titulo="Sair da lista de e-mails" texto="Você deixa de receber os novos posts." extra={<form action={sair}><input type="hidden" name="chave" value={chave} /><button className="s-botao">Sair da lista</button></form>} />}</Moldura>; }
