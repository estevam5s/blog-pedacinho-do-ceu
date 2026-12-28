'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
export function Visita() {
  const c = usePathname(); const ult = useRef('');
  useEffect(() => { if (ult.current === c || navigator.webdriver) return; const primeira = !ult.current; ult.current = c; let o = ''; try { const h = primeira && document.referrer ? new URL(document.referrer).host : ''; o = h === location.host ? '' : h; } catch { /* sem origem */ }
    fetch('/api/visita', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ c, o, l: innerWidth }), keepalive: true }).catch(() => null); }, [c]);
  return null;
}
export function Menu({ children }: { children: React.ReactNode }) {
  const [a, setA] = useState(false); const c = usePathname(); useEffect(() => setA(false), [c]);
  return <><button type="button" className="s-abre" aria-expanded={a} aria-label={a ? 'Fechar menu' : 'Abrir menu'} onClick={() => setA(!a)}><i /><i /></button><nav className={`s-menu ${a ? 's-aberto' : ''}`} aria-label="Menu">{children}</nav></>;
}
export function Newsletter({ botao }: { botao?: string }) {
  const [e, setE] = useState(''); const [m, setM] = useState<[boolean, string] | null>(null); const [indo, setIndo] = useState(false);
  async function vai(ev: React.FormEvent<HTMLFormElement>) { ev.preventDefault(); const site = new FormData(ev.currentTarget).get('site'); setIndo(true); setM(null);
    try { const r = await fetch('/api/inscrever', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: e, site, origem: location.pathname }) }); const j = await r.json(); setM([r.ok, r.ok ? 'Pronto, seu e-mail está na lista.' : j.erro]); if (r.ok) setE(''); } catch { setM([false, 'Sem conexão. Tente de novo.']); } setIndo(false); }
  return <form className="s-news" onSubmit={vai}><input name="site" tabIndex={-1} autoComplete="off" className="s-isca" aria-hidden /><input type="email" required maxLength={200} value={e} onChange={(x) => setE(x.target.value)} placeholder="Seu e-mail" aria-label="Seu e-mail" autoComplete="email" /><button className="s-botao" disabled={indo}>{indo ? 'Enviando' : botao || 'Quero receber'}</button>{m && <p role={m[0] ? 'status' : 'alert'}>{m[1]}</p>}<small>Usamos seu e-mail só para enviar os textos novos. Veja a <a href="/legal/privacidade">política de privacidade</a>.</small></form>;
}
export function Contato() {
  const [m, setM] = useState<[boolean, string] | null>(null); const [indo, setIndo] = useState(false);
  async function vai(ev: React.FormEvent<HTMLFormElement>) { ev.preventDefault(); const f = ev.currentTarget; setIndo(true); setM(null);
    try { const r = await fetch('/api/contato', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(f))) }); const j = await r.json(); setM([r.ok, r.ok ? 'Mensagem recebida. Obrigado!' : j.erro]); if (r.ok) f.reset(); } catch { setM([false, 'Sem conexão. Tente de novo.']); } setIndo(false); }
  return <form className="s-form" onSubmit={vai}><input name="site" tabIndex={-1} autoComplete="off" className="s-isca" aria-hidden /><label>Seu nome<input name="nome" required maxLength={120} autoComplete="name" /></label><label>Seu e-mail<input name="email" type="email" required maxLength={200} autoComplete="email" /></label><label>Sua mensagem<textarea name="texto" required minLength={5} maxLength={5000} rows={5} /></label><button className="s-botao" disabled={indo}>{indo ? 'Enviando' : 'Enviar mensagem'}</button>{m && <p role={m[0] ? 'status' : 'alert'}>{m[1]}</p>}<small>Usamos seus dados só para responder a esta mensagem. Veja a <a href="/legal/privacidade">política de privacidade</a>.</small></form>;
}
export function Progresso() {
  const r = useRef<HTMLDivElement>(null);
  useEffect(() => { let q = 0; const f = () => { q = 0; const a = document.querySelector('.corpo'); if (!a || !r.current) return; const b = a.getBoundingClientRect(); r.current.style.transform = `scaleX(${Math.min(1, Math.max(0, (innerHeight * 0.5 - b.top) / b.height))})`; }; const s = () => { q ||= requestAnimationFrame(f); }; addEventListener('scroll', s, { passive: true }); f(); return () => { removeEventListener('scroll', s); cancelAnimationFrame(q); }; }, []);
  return <div className="s-progresso" aria-hidden><div ref={r} /></div>;
}
export function Compartilhar({ titulo, url }: { titulo: string; url: string }) {
  const [ok, setOk] = useState(false); const u = encodeURIComponent(url), t = encodeURIComponent(titulo);
  return <div className="s-partilha"><span>Compartilhar</span><a href={`https://api.whatsapp.com/send?text=${t}%20${u}`} target="_blank" rel="noopener">WhatsApp</a><a href={`https://www.facebook.com/sharer/sharer.php?u=${u}`} target="_blank" rel="noopener">Facebook</a><a href={`https://twitter.com/intent/tweet?text=${t}&url=${u}`} target="_blank" rel="noopener">X</a><button type="button" onClick={async () => { try { await navigator.clipboard.writeText(url); setOk(true); setTimeout(() => setOk(false), 2000); } catch { /* sem permissão */ } }}>{ok ? 'Copiado' : 'Copiar link'}</button></div>;
}
export function Fotos() { // toca na foto do texto e ela abre grande
  const [f, setF] = useState<{ src: string; alt: string } | null>(null);
  useEffect(() => { const c = (e: Event) => { const i = (e.target as HTMLElement).closest?.('.corpo figure img') as HTMLImageElement | null; if (i && !i.closest('a')) setF({ src: i.getAttribute('src')!.split('?')[0], alt: i.alt }); }; const t = (e: KeyboardEvent) => e.key === 'Escape' && setF(null); document.addEventListener('click', c); addEventListener('keydown', t); return () => { document.removeEventListener('click', c); removeEventListener('keydown', t); }; }, []);
  // eslint-disable-next-line @next/next/no-img-element
  return f && <div className="s-lupa" role="dialog" aria-label={f.alt || 'Foto'} onClick={() => setF(null)}><button type="button" autoFocus aria-label="Fechar">Fechar</button><img src={f.src} alt={f.alt} /></div>;
}
/** Dentro do painel: recebe as cores e medidas na hora, antes de salvar. */
export function AoVivo() {
  useEffect(() => { const m = (e: MessageEvent) => { if (e.origin !== location.origin || e.data?.tipo !== 'aparencia') return; if (e.data.recarregar) { const y = scrollY; sessionStorage.setItem('previa-y', String(y)); location.reload(); return; } for (const [k, v] of Object.entries(e.data.vars as Record<string, string>)) document.documentElement.style.setProperty(k, v); };
    addEventListener('message', m); const y = sessionStorage.getItem('previa-y'); if (y) { scrollTo(0, +y); sessionStorage.removeItem('previa-y'); } const c = (e: MouseEvent) => { const a = (e.target as HTMLElement).closest('a'); if (!a) return; const h = a.getAttribute('href') || ''; e.preventDefault(); if (/^\/(?!\/)/.test(h)) location.href = `/comandante/previa?pagina=${encodeURIComponent(h)}`; }; document.addEventListener('click', c, true); return () => { removeEventListener('message', m); document.removeEventListener('click', c, true); }; }, []);
  return null;
}
