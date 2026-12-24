'use client';
import { Check, Image as Img, Loader2, Search, Upload, X } from 'lucide-react';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { semAcento } from '@/lib/formato';
import type { Midia } from '@/lib/tipos';
export type Foto = Midia & { uso: { nome: string; post?: string }[] };

export async function api<T = any>(caminho: string, metodo = 'GET', corpo?: unknown): Promise<T> {
  let r: Response; try { r = await fetch(`/api/comandante/${caminho}`, { method: metodo, headers: corpo instanceof Blob ? {} : { 'Content-Type': 'application/json' }, body: corpo === undefined ? undefined : corpo instanceof Blob ? corpo : JSON.stringify(corpo) }); } catch { throw new Error('Sem conexão. Tente de novo.'); }
  const j = await r.json().catch(() => null); if (!r.ok) throw Object.assign(new Error(j?.erro || (r.status === 413 ? 'O arquivo é grande demais.' : 'Não deu certo. Tente de novo.')), { status: r.status }); return j as T;
}
const guardado = new Map<string, unknown>();
/** Lê do servidor e guarda enquanto o painel está aberto: voltar para uma tela é na hora. */
export function useDados<T>(caminho: string) {
  const [d, setD] = useState<T | undefined>(() => guardado.get(caminho) as T); const [erro, setErro] = useState('');
  const ler = useCallback(async () => { try { const x = await api<T>(caminho); guardado.set(caminho, x); setD(x); setErro(''); } catch (e: any) { if (e.status === 401) location.reload(); setErro(e.message); } }, [caminho]);
  useEffect(() => { setD(guardado.get(caminho) as T); ler(); }, [ler, caminho]);
  const mudar = useCallback((f: (x: T) => T) => setD((x) => { if (x === undefined) return x; const n = f(x); guardado.set(caminho, n); return n; }), [caminho]);
  return { d, erro, ler, mudar };
}
const Av = createContext<(t: string, ruim?: boolean) => void>(() => null); export const useAviso = () => useContext(Av);
export function Avisos({ children }: { children: ReactNode }) {
  const [l, setL] = useState<{ id: number; t: string; r?: boolean }[]>([]); const n = useRef(0);
  const diz = useCallback((t: string, r?: boolean) => { const id = ++n.current; setL((x) => [...x.slice(-2), { id, t, r }]); setTimeout(() => setL((x) => x.filter((y) => y.id !== id)), r ? 7000 : 3200); }, []);
  return <Av.Provider value={diz}>{children}<div className="pointer-events-none fixed inset-x-0 bottom-5 z-[120] flex flex-col items-center gap-2 px-4" aria-live="polite">{l.map((x) => <p key={x.id} role={x.r ? 'alert' : undefined} className={`pointer-events-auto flex max-w-[520px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm shadow-lg ${x.r ? 'bg-ruim text-cartao' : 'bg-texto text-cartao'}`}>{!x.r && <Check className="h-4 w-4 shrink-0" />}{x.t}</p>)}</div></Av.Provider>;
}
/** Faz uma ação avisando o resultado; devolve se deu certo. */
export function useFazer() { const diz = useAviso(); return useCallback(async (f: () => Promise<unknown>, ok?: string) => { try { await f(); if (ok) diz(ok); return true; } catch (e: any) { diz(e.message, true); return false; } }, [diz]); }

export const Titulo = ({ children, sub, acao }: { children: ReactNode; sub?: ReactNode; acao?: ReactNode }) => <div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div className="min-w-0"><h1 className="text-[26px] font-semibold leading-tight">{children}</h1>{sub && <p className="mt-1.5 max-w-[640px] text-sm text-apagado">{sub}</p>}</div>{acao && <div className="flex flex-wrap gap-2">{acao}</div>}</div>;
const TONS = { bom: 'bg-bom/10 text-bom', meio: 'bg-terceira/20 text-texto', ruim: 'bg-ruim/10 text-ruim', marca: 'bg-marca/10 text-marca', neutro: 'bg-suave text-texto/80' };
export const Selo = ({ children, tom = 'neutro' }: { children: ReactNode; tom?: keyof typeof TONS }) => <span className={`inline-flex whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-medium ${TONS[tom]}`}>{children}</span>;
export const Carregando = () => <div className="grid min-h-[40vh] place-items-center"><Loader2 className="h-7 w-7 animate-spin text-apagado" aria-label="Carregando" /></div>;
export const Falha = ({ texto, tentar }: { texto: string; tentar: () => void }) => <div className="cartao py-12 text-center text-sm"><p>{texto}</p><button type="button" className="bt bt-2 mt-4" onClick={tentar}>Tentar de novo</button></div>;
export const Vazio = ({ children }: { children: ReactNode }) => <div className="cartao py-14 text-center text-sm text-apagado">{children}</div>;
export function Abas<T extends string>({ itens, atual, mudar, nome }: { itens: [T, string][]; atual: T; mudar: (v: T) => void; nome: string }) { return <div role="tablist" aria-label={nome} className="flex w-fit max-w-full gap-1 overflow-x-auto rounded-xl bg-suave p-1">{itens.map(([a, b]) => <button key={a} type="button" role="tab" aria-selected={a === atual} onClick={() => mudar(a)} className={`min-h-[34px] whitespace-nowrap rounded-lg px-3 text-sm ${a === atual ? 'bg-cartao font-medium shadow-sm' : 'text-apagado hover:text-texto'}`}>{b}</button>)}</div>; }
/** Pede confirmação no próprio botão. */
export function Apagar({ fazer, nome = 'Apagar', classe = 'bt bt-3', certeza = 'Confirmar' }: { fazer: () => unknown; nome?: string; classe?: string; certeza?: string }) {
  const [certo, setCerto] = useState(false); useEffect(() => { if (!certo) return; const t = setTimeout(() => setCerto(false), 4000); return () => clearTimeout(t); }, [certo]);
  return <button type="button" className={`${classe} ${certo ? '!bg-ruim/10 !text-ruim' : ''}`} onClick={() => { if (certo) { setCerto(false); fazer(); } else setCerto(true); }}>{certo ? certeza : nome}</button>;
}
export function Janela({ titulo, fechar, children, largo }: { titulo: string; fechar: () => void; children: ReactNode; largo?: boolean }) {
  const c = useRef<HTMLDivElement>(null); const f = useRef(fechar); f.current = fechar;
  useEffect(() => { const antes = document.activeElement as HTMLElement | null; c.current?.querySelector<HTMLElement>('.miolo input:not([type=file]),.miolo select,.miolo textarea,.miolo button')?.focus(); const t = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopPropagation(); f.current(); } }; const no = c.current; no?.addEventListener('keydown', t); document.body.style.overflow = 'hidden'; return () => { no?.removeEventListener('keydown', t); document.body.style.overflow = ''; antes?.focus?.(); }; }, []);
  return <div className="fixed inset-0 z-[90] flex items-end justify-center bg-black/50 sm:items-center sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && fechar()}><div ref={c} role="dialog" aria-modal="true" aria-label={titulo} tabIndex={-1} className={`flex max-h-[92dvh] w-full ${largo ? 'max-w-[980px]' : 'max-w-[540px]'} flex-col rounded-t-[20px] border border-linha bg-cartao sm:rounded-[20px]`}><div className="flex items-center justify-between border-b border-linha px-5 py-3.5"><h2 className="text-[17px] font-semibold">{titulo}</h2><button type="button" onClick={fechar} aria-label="Fechar" className="fe"><X /></button></div><div className="miolo overflow-y-auto p-5">{children}</div></div></div>;
}
export function Campo({ nome, valor, mudar, area, ajuda, max, dica, tipo = 'text' }: { nome: string; valor: string; mudar: (v: string) => void; area?: number; ajuda?: ReactNode; max?: number; dica?: string; tipo?: string }) {
  const p = { value: valor, maxLength: max, placeholder: dica, className: 'campo', onChange: (e: any) => mudar(e.target.value) };
  return <label className="block min-w-0"><span className="rotulo">{nome}</span>{area ? <textarea {...p} rows={area} /> : <input {...p} type={tipo} autoComplete="off" />}{ajuda && <span className="mt-1.5 block text-xs text-apagado">{ajuda}</span>}</label>;
}
export const Chave = ({ nome, valor, mudar, ajuda }: { nome: string; valor: boolean; mudar: (v: boolean) => void; ajuda?: string }) => <label className="flex min-h-[36px] cursor-pointer items-center justify-between gap-4 text-sm"><span>{nome}{ajuda && <span className="mt-0.5 block text-xs text-apagado">{ajuda}</span>}</span><input type="checkbox" role="switch" checked={valor} onChange={(e) => mudar(e.target.checked)} className="peer sr-only" /><i aria-hidden className="relative h-6 w-[42px] shrink-0 rounded-full bg-apagado/40 transition-colors after:absolute after:left-[3px] after:top-[3px] after:h-[18px] after:w-[18px] after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:bg-marca peer-checked:after:translate-x-[18px] peer-focus-visible:ring-2 peer-focus-visible:ring-marca peer-focus-visible:ring-offset-2" /></label>;
export const Procurar = ({ valor, mudar, dica }: { valor: string; mudar: (v: string) => void; dica: string }) => <label className="relative block min-w-0 flex-1 sm:max-w-[320px]"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-apagado" /><input type="search" value={valor} onChange={(e) => mudar(e.target.value)} placeholder={dica} aria-label={dica} className="campo pl-9" /></label>;
export const Mini = ({ id, classe = 'h-11 w-14' }: { id: string | null; classe?: string }) => id ? <img src={`/midia/${id}?l=320`} alt="" loading="lazy" className={`${classe} shrink-0 rounded-lg bg-suave object-cover`} /> : <span className={`${classe} grid shrink-0 place-items-center rounded-lg bg-suave text-apagado`}><Img className="h-4 w-4" /></span>;

/** Diminui no aparelho antes de enviar: foto de celular passa do limite do servidor. */
async function encolher(f: File): Promise<Blob> {
  if (f.type === 'image/gif' || (f.size < 1_500_000 && f.type !== 'image/heic')) return f;
  try { const b = await createImageBitmap(f); const k = Math.min(1, 2400 / Math.max(b.width, b.height)); const c = document.createElement('canvas'); c.width = Math.round(b.width * k); c.height = Math.round(b.height * k); c.getContext('2d')!.drawImage(b, 0, 0, c.width, c.height); const s = await new Promise<Blob | null>((ok) => c.toBlob(ok, 'image/webp', 0.9)); return s && s.size < f.size ? s : f; } catch { return f; }
}
export async function enviarFoto(f: File): Promise<Foto> { const b = await encolher(f); if (b.size > 4_300_000) throw new Error(`${f.name}: a foto passa de 4 MB. Diminua e tente de novo.`); const n = await api<Foto>(`midia?nome=${encodeURIComponent(f.name.replace(/\.\w+$/, ''))}`, 'POST', new Blob([b])); const l = guardado.get('midia') as Foto[] | undefined; if (l) guardado.set('midia', [n, ...l]); return n; }
export function Enviar({ feito, classe = 'bt bt-1', nome = 'Enviar fotos', varias = true }: { feito: (f: Foto[]) => void; classe?: string; nome?: string; varias?: boolean }) {
  const [indo, setIndo] = useState(0); const r = useRef<HTMLInputElement>(null); const diz = useAviso();
  async function vai(fs: File[]) { const ok: Foto[] = []; for (let i = 0; i < fs.length; i++) { setIndo(fs.length - i); try { ok.push(await enviarFoto(fs[i])); } catch (e: any) { diz(e.message, true); } } setIndo(0); if (ok.length) feito(ok); if (r.current) r.current.value = ''; }
  return <><button type="button" className={classe} disabled={!!indo} onClick={() => r.current?.click()}>{indo ? <Loader2 className="animate-spin" /> : <Upload />}{indo > 1 ? `Faltam ${indo}` : indo ? 'Enviando' : nome}</button><input ref={r} type="file" accept="image/*" multiple={varias} className="hidden" onChange={(e) => vai([...(e.target.files || [])])} /></>;
}
export function Galeria({ fechar, escolher, varias }: { fechar: () => void; escolher: (f: Foto[]) => void; varias?: boolean }) {
  const { d, mudar } = useDados<Foto[]>('midia'); const [q, setQ] = useState(''); const [m, setM] = useState<string[]>([]);
  const l = d?.filter((f) => semAcento(`${f.nome} ${f.alt}`).includes(semAcento(q))); const pega = (ids: string[]) => { escolher(ids.map((i) => d!.find((f) => f.id === i)!).filter(Boolean)); fechar(); };
  return <Janela titulo={varias ? 'Escolher fotos' : 'Escolher foto'} fechar={fechar} largo><div className="mb-4 flex flex-wrap gap-2"><Procurar valor={q} mudar={setQ} dica="Procurar foto" /><Enviar classe="bt bt-2" varias={varias} nome={varias ? 'Enviar fotos' : 'Enviar foto'} feito={(f) => { mudar((x) => [...f.filter((n) => !x.some((y) => y.id === n.id)), ...x]); if (varias) setM((x) => [...x, ...f.map((y) => y.id)]); else { escolher(f); fechar(); } }} />{varias && <button type="button" className="bt bt-1" disabled={!m.length} onClick={() => pega(m)}>Usar {m.length || ''}</button>}</div>
    {!l ? <Carregando /> : <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">{l.map((f) => { const n = m.indexOf(f.id); return <button key={f.id} type="button" aria-pressed={varias ? n >= 0 : undefined} onClick={() => (varias ? setM((x) => (n >= 0 ? x.filter((y) => y !== f.id) : [...x, f.id])) : pega([f.id]))} className={`relative overflow-hidden rounded-xl text-left ${n >= 0 ? 'ring-[3px] ring-marca' : ''}`}><img src={`/midia/${f.id}?l=320`} alt={f.alt} loading="lazy" className="aspect-[4/3] w-full bg-suave object-cover" /><span className="block truncate py-1.5 text-xs text-apagado">{f.nome}</span>{n >= 0 && <b className="numero absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-marca text-xs text-sobre">{n + 1}</b>}</button>; })}{!l.length && <p className="col-span-full py-10 text-center text-sm text-apagado">Nenhuma foto com esse nome.</p>}</div>}</Janela>;
}
export function CampoFoto({ nome, valor, mudar, ajuda }: { nome: string; valor: string | null; mudar: (id: string | null) => void; ajuda?: string }) {
  const [a, setA] = useState(false);
  return <div><span className="rotulo">{nome}</span><div className="flex items-center gap-3"><Mini id={valor} classe="h-16 w-20" /><div className="flex flex-wrap gap-1"><button type="button" className="bt bt-2 min-h-[36px] px-3" onClick={() => setA(true)}>{valor ? 'Trocar' : 'Escolher'}</button>{valor && <button type="button" className="bt bt-3" onClick={() => mudar(null)}>Tirar</button>}</div></div>{ajuda && <p className="mt-1.5 text-xs text-apagado">{ajuda}</p>}{a && <Galeria fechar={() => setA(false)} escolher={([f]) => mudar(f.id)} />}</div>;
}
export const baixar = (nome: string, texto: string, tipo = 'text/plain') => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([texto], { type: tipo })); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
