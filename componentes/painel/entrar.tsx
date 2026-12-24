'use client';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
type F = { id: string; titulo: string };
const caixa = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.15 } } };
const item = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: 'spring' as const, stiffness: 100, damping: 14 } } };
function Fotos({ fotos }: { fotos: F[] }) {
  const [i, setI] = useState(0); const parado = useReducedMotion();
  useEffect(() => { if (fotos.length < 2 || parado) return; const t = setTimeout(() => setI((i + 1) % fotos.length), 4500); return () => clearTimeout(t); }, [i, fotos.length, parado]);
  if (!fotos.length) return <div className="h-full bg-marca" />;
  return (
    <div className="relative h-full w-full overflow-hidden bg-suave">
      <AnimatePresence initial={false}><motion.img key={i} src={`/midia/${fotos[i].id}?l=1080`} alt="" initial={{ opacity: 0, x: parado ? 0 : 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: parado ? 0 : -50 }} transition={{ duration: 0.8, ease: 'easeInOut' }} className="absolute inset-0 h-full w-full object-cover" /></AnimatePresence>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-7 pt-28 text-white max-lg:hidden"><p className="max-w-[340px] text-[19px] font-medium leading-snug">{fotos[i].titulo}</p><div className="mt-3 flex gap-1">{fotos.map((f, k) => <button key={f.id + k} type="button" onClick={() => setI(k)} aria-label={`Foto ${k + 1}`} aria-current={k === i} className="grid h-7 w-6 place-items-start content-center"><i className={`h-2 rounded-full transition-all duration-300 ${k === i ? 'w-5 bg-white' : 'w-2 bg-white/55'}`} /></button>)}</div></div>
    </div>
  );
}
export function Entrar({ fotos, nome, logo }: { fotos: F[]; nome: string; logo: string }) {
  const [ver, setVer] = useState(false); const [indo, setIndo] = useState(false); const [erro, setErro] = useState('');
  async function vai(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErro(''); setIndo(true); const f = new FormData(e.currentTarget);
    try { const r = await fetch('/api/comandante/entrar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: f.get('email'), senha: f.get('senha') }) }); if (r.ok) { location.reload(); return; } setErro((await r.json().catch(() => null))?.erro || 'Não deu para entrar agora.'); } catch { setErro('Sem conexão. Tente de novo.'); }
    setIndo(false);
  }
  return (
    <main className="grid min-h-dvh place-items-center bg-fundo p-4">
      <motion.div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-linha bg-cartao shadow-2xl max-lg:max-w-md lg:h-[680px] lg:grid-cols-2" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: 'easeOut' }}>
        <div className="h-44 lg:h-auto"><Fotos fotos={fotos} /></div>
        <div className="flex flex-col items-center justify-center p-7 sm:p-12">
          <motion.div className="w-full max-w-sm" variants={caixa} initial="hidden" animate="visible">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {logo && <motion.img variants={item} src={`/midia/${logo}?l=320`} alt="" className="mb-6 h-14 w-14 object-contain" />}
            <motion.h1 variants={item} className="text-3xl font-bold tracking-tight">Entrar no painel</motion.h1>
            <motion.p variants={item} className="mb-8 mt-2 text-apagado">{nome}</motion.p>
            <motion.form variants={item} onSubmit={vai} className="space-y-5">
              <div><label htmlFor="email" className="mb-2 block text-sm font-medium">E-mail</label><input id="email" name="email" type="email" required autoComplete="username" className="campo min-h-[46px]" /></div>
              <div><label htmlFor="senha" className="mb-2 block text-sm font-medium">Senha</label><div className="relative"><input id="senha" name="senha" type={ver ? 'text' : 'password'} required autoComplete="current-password" className="campo min-h-[46px] pr-12" /><button type="button" onClick={() => setVer(!ver)} aria-label={ver ? 'Esconder senha' : 'Mostrar senha'} className="absolute inset-y-0 right-0 grid w-12 place-items-center text-apagado">{ver ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}</button></div></div>
              {erro && <p role="alert" className="rounded-xl bg-ruim/10 px-3.5 py-2.5 text-sm text-ruim">{erro}</p>}
              <button type="submit" disabled={indo} className="bt bt-1 min-h-[46px] w-full">{indo && <Loader2 className="animate-spin" />}Entrar</button>
            </motion.form>
          </motion.div>
        </div>
      </motion.div>
    </main>
  );
}
