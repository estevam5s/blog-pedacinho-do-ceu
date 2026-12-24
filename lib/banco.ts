import 'server-only';
const { SUPABASE_URL = '', SUPABASE_ANON_KEY = '', BLOG_JWT = '' } = process.env;
export class ErroBanco extends Error { constructor(public codigo: string, m: string) { super(m); } }
type Op = { corpo?: unknown; pref?: string; cache?: number };
/** Fala com o banco da VPS. Só roda no servidor: a chave nunca vai para o navegador. */
export async function bd<T = any>(metodo: string, caminho: string, { corpo, pref = 'return=representation', cache }: Op = {}): Promise<T> {
  const r = await fetch(`${SUPABASE_URL}/rest/v1/${caminho}`, { method: metodo, headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${BLOG_JWT}`, 'Content-Type': 'application/json', Prefer: pref }, body: corpo === undefined ? undefined : JSON.stringify(corpo), signal: AbortSignal.timeout(20_000), ...(cache ? { next: { revalidate: cache, tags: ['blog'] } } : { cache: 'no-store' as const }) });
  const t = await r.text(); const j = t ? JSON.parse(t) : null;
  if (!r.ok) throw new ErroBanco(j?.code || String(r.status), j?.message || 'erro');
  return j as T;
}
export const rpc = <T = any>(nome: string, corpo: unknown = {}, cache?: number) => bd<T>('POST', `rpc/${nome}`, { corpo, cache });
export const anotar = (acao: string, alvo = '', detalhe = '') => bd('POST', 'blog_registro', { corpo: { acao, alvo: alvo.slice(0, 200), detalhe: detalhe.slice(0, 300) }, pref: 'return=minimal' }).catch(() => null);
export function emPortugues(e: any) {
  if (e?.codigo === '23505') return 'Já existe um item com esse endereço ou nome.';
  if (['23514', '22P02', '22001', '23502'].includes(e?.codigo)) return 'Algum campo não é válido. Confira e tente de novo.';
  if (e?.publico) return e.message as string;
  return 'O banco não respondeu. Tente de novo.';
}
/** O arquivo de uma foto. O banco devolve os bytes escritos em hexadecimal. */
export async function bytes(id: string): Promise<Buffer | null> { const [x] = await bd<{ dados: string }[]>('GET', `blog_midia?id=eq.${id}&select=dados`); return x ? Buffer.from(x.dados.slice(2), 'hex') : null; }
