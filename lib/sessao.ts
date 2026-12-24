import 'server-only';
import { createHash, randomBytes, scrypt as sc, timingSafeEqual } from 'node:crypto';
import { cookies, headers } from 'next/headers';
import { cache } from 'react';
import { bd, rpc } from './banco';
export const ENTRADA = '/comandante';
const NOME = process.env.NODE_ENV === 'production' && !process.env.SEM_HTTPS ? '__Host-comandante' : 'comandante', DIAS = 14;
const scrypt = (s: string, sal: Buffer) => new Promise<Buffer>((ok, no) => sc(s.normalize('NFKC'), sal, 64, { N: 32768, r: 8, p: 1, maxmem: 80 * 1024 * 1024 }, (e, k) => (e ? no(e) : ok(k))));
export async function cifrar(s: string) { const sal = randomBytes(16); return `s2$${sal.toString('hex')}$${(await scrypt(s, sal)).toString('hex')}`; }
export async function confere(s: string, g: string) { const [v, sal, h] = g.split('$'); const k = await scrypt(s, Buffer.from(sal || '00', 'hex')); const b = Buffer.from(h || '', 'hex'); return v === 's2' && b.length === k.length && timingSafeEqual(k, b); }
const marca = (t: string) => createHash('sha256').update(t).digest('hex');
export type Dono = { id: string; email: string; nome: string; sessao: string };
export const quem = cache(async (): Promise<Dono | null> => {
  const t = (await cookies()).get(NOME)?.value; if (!t || t.length > 100) return null;
  const x = await bd<any[]>('GET', `blog_sessoes?id=eq.${marca(t)}&expira_em=gt.${new Date().toISOString()}&select=id,visto_em,blog_usuarios(id,email,nome)`);
  if (!x[0]?.blog_usuarios) return null;
  if (Date.now() - Date.parse(x[0].visto_em) > 3600_000) bd('PATCH', `blog_sessoes?id=eq.${x[0].id}`, { corpo: { visto_em: new Date().toISOString() }, pref: 'return=minimal' }).catch(() => null);
  return { ...x[0].blog_usuarios, sessao: x[0].id };
});
export async function abrir(usuario: string) {
  const t = randomBytes(32).toString('base64url'), ate = new Date(Date.now() + DIAS * 864e5), ua = (await headers()).get('user-agent') || '';
  const so = /iPhone|iPad/.test(ua) ? 'iPhone ou iPad' : /Android/.test(ua) ? 'Android' : /Mac OS/.test(ua) ? 'Mac' : /Windows/.test(ua) ? 'Windows' : 'Outro aparelho', nav = /Edg\//.test(ua) ? 'Edge' : /Firefox/.test(ua) ? 'Firefox' : /Chrome/.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : 'navegador';
  await bd('DELETE', `blog_sessoes?expira_em=lt.${new Date().toISOString()}`, { pref: 'return=minimal' });
  await bd('POST', 'blog_sessoes', { corpo: { id: marca(t), usuario, expira_em: ate.toISOString(), aparelho: `${nav} no ${so}` }, pref: 'return=minimal' });
  (await cookies()).set(NOME, t, { httpOnly: true, secure: NOME.startsWith('__Host'), sameSite: 'lax', path: '/', expires: ate });
}
export async function fechar() { const d = await quem(); if (d) await bd('DELETE', `blog_sessoes?id=eq.${d.sessao}`, { pref: 'return=minimal' }); (await cookies()).delete({ name: NOME, path: '/', secure: NOME.startsWith('__Host') }); }
/** O endereço de quem pede vira um código embaralhado: serve para contar tentativas, não para saber quem é. */
export async function pode(acao: string, max: number, minutos: number, extra = '') { const ip = (await headers()).get('x-real-ip') || (await headers()).get('x-forwarded-for')?.split(',')[0] || '?'; return rpc<boolean>('blog_pode', { p_chave: `${acao}:${createHash('sha256').update((process.env.BLOG_SAL || '') + (extra || ip)).digest('hex').slice(0, 24)}`, p_max: max, p_minutos: minutos }); }
/** Pedido que muda alguma coisa precisa vir do próprio site. */
export async function mesmaOrigem() { const h = await headers(); const o = h.get('origin'); try { return !!o && new URL(o).host === (h.get('x-forwarded-host') || h.get('host')); } catch { return false; } }
