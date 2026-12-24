import { bd } from '@/lib/banco';
import { mesmaOrigem, pode } from '@/lib/sessao';
const e = (erro: string, status = 400) => Response.json({ erro }, { status });
export async function POST(req: Request) {
  if (!(await mesmaOrigem())) return e('Pedido recusado.', 403); const b = await req.json().catch(() => null); if (b?.site) return Response.json({ ok: true });
  const nome = String(b?.nome || '').trim().slice(0, 120), email = String(b?.email || '').trim().toLowerCase().slice(0, 200), texto = String(b?.texto || '').trim().slice(0, 5000);
  if (!nome || texto.length < 5) return e('Preencha o nome e a mensagem.'); if (!/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[a-z]{2,}$/.test(email)) return e('Confira o e-mail.');
  try { if (!(await pode('contato', 5, 60))) return e('Muitas mensagens seguidas. Espere um pouco.', 429); await bd('POST', 'blog_mensagens', { corpo: { nome, email, texto }, pref: 'return=minimal' }); return Response.json({ ok: true }); } catch { return e('Não deu para enviar agora. Tente de novo.', 503); }
}
