import { rpc } from '@/lib/banco';
import { mesmaOrigem, quem } from '@/lib/sessao';
const ROBO = /bot|crawl|spider|slurp|preview|headless|lighthouse|monitor|curl|python|axios|node-fetch/i;
export async function POST(req: Request) {
  const nada = new Response(null, { status: 204 }); if (ROBO.test(req.headers.get('user-agent') || 'bot') || !(await mesmaOrigem()) || (await quem().catch(() => null))) return nada;
  const b = await req.json().catch(() => null); const c = String(b?.c || ''); if (!/^\/[\w\-/]{0,150}$/.test(c) || c.startsWith('/comandante')) return nada;
  const o = String(b?.o || '').toLowerCase(), l = Number(b?.l) || 0; await rpc('blog_visita', { p_caminho: c, p_origem: /^[a-z0-9.-]{1,80}$/.test(o) ? o.replace(/^www\./, '') : '', p_aparelho: l < 700 ? 'celular' : l < 1100 ? 'tablet' : 'computador' }).catch(() => null);
  return nada;
}
