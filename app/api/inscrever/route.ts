import { bd } from '@/lib/banco';
import { mesmaOrigem, pode } from '@/lib/sessao';
const e = (erro: string, status = 400) => Response.json({ erro }, { status });
export async function POST(req: Request) {
  if (!(await mesmaOrigem())) return e('Pedido recusado.', 403); const b = await req.json().catch(() => null); if (b?.site) return Response.json({ ok: true });
  const email = String(b?.email || '').trim().toLowerCase(); if (email.length > 200 || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[a-z]{2,}$/.test(email)) return e('Confira o e-mail.');
  try { if (!(await pode('news', 6, 60))) return e('Muitas tentativas. Espere um pouco.', 429); await bd('POST', 'blog_inscritos?on_conflict=email', { corpo: { email, origem: String(b.origem || '').slice(0, 150), ativo: true }, pref: 'return=minimal,resolution=merge-duplicates' }); return Response.json({ ok: true }); } catch { return e('Não deu para salvar agora. Tente de novo.', 503); }
}
