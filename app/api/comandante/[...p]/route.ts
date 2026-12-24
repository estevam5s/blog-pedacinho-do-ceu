import { revalidateTag } from 'next/cache';
import { arrumar, linkBom, PADRAO } from '@/lib/aparencia';
import { anotar, bd, emPortugues, rpc } from '@/lib/banco';
import { guardarFoto, MIDIA } from '@/lib/figura';
import { emSlug, minutosDe } from '@/lib/formato';
import { limparHtml } from '@/lib/limpar';
import { CAMPOS } from '@/lib/publico';
import { abrir, cifrar, confere, fechar, mesmaOrigem, pode, quem } from '@/lib/sessao';
import type { Post } from '@/lib/tipos';

export const maxDuration = 60;
const nao = (m: string, codigo = 400) => Object.assign(new Error(m), { publico: true, codigo });
const ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/; const idBom = (x: unknown) => { if (!ID.test(String(x))) throw nao('Item não encontrado.', 404); return String(x); };
const ouNulo = (x: unknown) => (ID.test(String(x ?? '')) ? String(x) : null);
const tx = (x: unknown, n: number) => String(x ?? '').trim().slice(0, n);
const RESERVADOS = new Set(['todos', 'tags', 'tag', 'autor', 'autores', 'destaques', 'contato', 'busca', 'sair', 'midia', 'api', 'comandante', 'icone', 'src', 'login', 'admin', 'register', 'registro', 'cadastro']);
const noAr = () => revalidateTag('blog', { expire: 0 });
const so = { pref: 'return=minimal' };
// senha que ninguém tem: quando o e-mail não existe, a resposta demora o mesmo tanto
const FALSA = `s2$${'0'.repeat(32)}$${'0'.repeat(128)}`;

async function slugLivre(base: string, menos?: string) {
  const b = emSlug(base) || 'post'; const t = await bd<{ id: string; slug: string }[]>('GET', `blog_posts?select=id,slug&slug=like.${b}*`); const usados = new Set(t.filter((x) => x.id !== menos).map((x) => x.slug));
  let s = b, n = 2; while (usados.has(s) || RESERVADOS.has(s)) s = `${b.slice(0, 84)}-${n++}`; return s;
}
function camposDoPost(b: any) {
  const c: Record<string, unknown> = {}; const tem = (k: string) => Object.hasOwn(b, k);
  for (const [k, n] of [['titulo', 200], ['resumo', 500], ['capa_alt', 300], ['capa_legenda', 300], ['seo_titulo', 120], ['seo_descricao', 320]] as const) if (tem(k)) c[k] = tx(b[k], n);
  if (tem('conteudo')) { c.conteudo = limparHtml(String(b.conteudo ?? '')); c.minutos = minutosDe(c.conteudo as string); }
  if (tem('capa')) c.capa = ouNulo(b.capa); if (tem('autor')) c.autor = ouNulo(b.autor); if (tem('tags')) c.tags = [...new Set((Array.isArray(b.tags) ? b.tags : []).filter((x: string) => ID.test(x)))].slice(0, 20);
  if (tem('destaque')) c.destaque = b.destaque === true; if (tem('no_google')) c.no_google = b.no_google !== false; if (tem('tipo')) c.tipo = b.tipo === 'pagina' ? 'pagina' : 'post';
  if (tem('publicado_em')) { const d = b.publicado_em ? new Date(b.publicado_em) : null; if (d && (Number.isNaN(+d) || d.getFullYear() < 1980 || d.getFullYear() > 2100)) throw nao('Confira a data.'); c.publicado_em = d?.toISOString() ?? null; }
  if (tem('estado')) { if (!['rascunho', 'publicado', 'lixeira'].includes(b.estado)) throw nao('Situação desconhecida.'); c.estado = b.estado; }
  return c;
}
async function posts(m: string, p: string[], b: any) {
  if (m === 'GET' && !p[0]) return bd('GET', `blog_posts?select=${CAMPOS}&order=publicado_em.desc.nullsfirst,criado_em.desc`);
  if (m === 'POST' && !p[0]) {
    const c = camposDoPost(b); const autor = c.autor ?? (await bd<any[]>('GET', 'blog_autores?select=id&order=criado_em&limit=1'))[0]?.id ?? null;
    const [n] = await bd<Post[]>('POST', 'blog_posts', { corpo: { ...c, autor, estado: 'rascunho', slug: await slugLivre(b.slug || b.titulo || (b.tipo === 'pagina' ? 'pagina' : 'rascunho')) } }); await anotar('criou', n.titulo || 'Sem título', n.tipo); return n;
  }
  if (m === 'POST' && p[0] === 'lote') {
    const ids = (Array.isArray(b.ids) ? b.ids : []).filter((x: string) => ID.test(x)).slice(0, 200); if (!ids.length) throw nao('Escolha pelo menos um post.'); const f = `id=in.(${ids.join(',')})`; const agora = new Date().toISOString();
    if (b.acao === 'publicar') { if ((await bd<any[]>('GET', `blog_posts?select=id&${f}&titulo=eq.`)).length) throw nao('Há post sem título na seleção.'); await bd('PATCH', `blog_posts?${f}&publicado_em=is.null`, { corpo: { publicado_em: agora }, ...so }); await bd('PATCH', `blog_posts?${f}`, { corpo: { estado: 'publicado' }, ...so }); }
    else if (['rascunho', 'lixeira'].includes(b.acao)) await bd('PATCH', `blog_posts?${f}`, { corpo: { estado: b.acao }, ...so });
    else if (['destacar', 'tirar-destaque'].includes(b.acao)) await bd('PATCH', `blog_posts?${f}`, { corpo: { destaque: b.acao === 'destacar' }, ...so });
    else if (b.acao === 'etiqueta') { const t = idBom(b.tag); const l = await bd<Post[]>('GET', `blog_posts?select=id,tags&${f}`); await Promise.all(l.filter((x) => !x.tags.includes(t)).map((x) => bd('PATCH', `blog_posts?id=eq.${x.id}`, { corpo: { tags: [...x.tags, t] }, ...so }))); }
    else if (b.acao === 'apagar') await bd('DELETE', `blog_posts?${f}&estado=eq.lixeira`, so);
    else throw nao('Ação desconhecida.');
    await anotar(b.acao === 'apagar' ? 'apagou de vez' : b.acao, `${ids.length} ${ids.length === 1 ? 'post' : 'posts'}`); noAr(); return { ok: true };
  }
  const id = idBom(p[0]); const [a] = await bd<Post[]>('GET', `blog_posts?id=eq.${id}`); if (!a) throw nao('Este post não existe mais.', 404);
  if (m === 'GET' && !p[1]) return a;
  if (m === 'GET' && p[1] === 'versoes') return (await bd<any[]>('GET', `blog_versoes?select=id,quando,dados&post=eq.${id}&order=quando.desc`)).map((v) => ({ id: v.id, quando: v.quando, titulo: v.dados.titulo, resumo: v.dados.resumo, conteudo: v.dados.conteudo }));
  if (m === 'POST' && p[1] === 'duplicar') { const { id: _, criado_em, alterado_em, publicado_em, ...r } = a; const [n] = await bd<Post[]>('POST', 'blog_posts', { corpo: { ...r, titulo: `${a.titulo} (cópia)`.slice(0, 200), estado: 'rascunho', destaque: false, slug: await slugLivre(a.slug) } }); await anotar('duplicou', a.titulo); return n; }
  if (m === 'POST' && p[1] === 'restaurar') { const [v] = await bd<any[]>('GET', `blog_versoes?id=eq.${parseInt(b.versao, 10) || 0}&post=eq.${id}`); if (!v) throw nao('Versão não encontrada.', 404); const d = v.dados; if (d.capa && !(await bd<any[]>('GET', `blog_midia?select=id&id=eq.${d.capa}`)).length) d.capa = null; await bd('POST', 'blog_versoes', { corpo: { post: id, dados: a }, ...so }); const [n] = await bd<Post[]>('PATCH', `blog_posts?id=eq.${id}`, { corpo: { titulo: d.titulo, resumo: d.resumo, conteudo: d.conteudo, capa: d.capa, minutos: d.minutos } }); await anotar('restaurou versão', n.titulo); noAr(); return n; }
  if (m === 'PATCH' && !p[1]) {
    const c = camposDoPost(b); const estado = (c.estado ?? a.estado) as string; const titulo = (c.titulo ?? a.titulo) as string;
    if (Object.hasOwn(b, 'slug')) { const s = emSlug(tx(b.slug, 120)) || emSlug(titulo); if (s && s !== a.slug) c.slug = await slugLivre(s, id); }
    if (estado === 'publicado') { if (!titulo) throw nao('Dê um título antes de publicar.'); if (!(Object.hasOwn(c, 'publicado_em') ? c.publicado_em : a.publicado_em)) c.publicado_em = new Date().toISOString(); }
    if (!Object.keys(c).length) return a;
    const [n] = await bd<Post[]>('PATCH', `blog_posts?id=eq.${id}${b.visto ? `&alterado_em=eq.${encodeURIComponent(b.visto)}` : ''}`, { corpo: c }); if (!n) throw nao('Este post foi mudado em outra aba. Recarregue para ver a versão nova.', 409);
    if (n.estado !== a.estado) await anotar({ publicado: Date.parse(n.publicado_em!) > Date.now() ? 'agendou' : 'publicou', rascunho: 'voltou para rascunho', lixeira: 'mandou para a lixeira' }[n.estado], n.titulo); else if (n.estado === 'publicado' && (n.titulo !== a.titulo || n.conteudo !== a.conteudo || n.capa !== a.capa)) await anotar('atualizou', n.titulo);
    if (a.estado === 'publicado' || n.estado === 'publicado') noAr(); return n;
  }
  if (m === 'DELETE' && !p[1]) { if (a.estado !== 'lixeira') throw nao('Só dá para apagar o que está na lixeira.'); await bd('DELETE', `blog_posts?id=eq.${id}`, so); await anotar('apagou de vez', a.titulo); return { ok: true }; }
  throw nao('Pedido desconhecido.', 404);
}
async function midia(m: string, p: string[], b: any, req: Request) {
  if (m === 'GET') {
    const [l, po, ta, au, ap] = await Promise.all([bd<any[]>('GET', `blog_midia?select=${MIDIA}&order=criado_em.desc,nome`), bd<any[]>('GET', 'blog_posts?select=id,titulo,capa,conteudo'), bd<any[]>('GET', 'blog_tags?select=nome,capa'), bd<any[]>('GET', 'blog_autores?select=nome,foto'), bd<any[]>('GET', 'blog_aparencia?select=dados&situacao=in.(no_ar,rascunho)')]);
    const uso: Record<string, { nome: string; post?: string }[]> = {}; const poe = (i: string | null, x: { nome: string; post?: string }) => { if (i && !(uso[i] ||= []).some((y) => y.nome === x.nome)) uso[i].push(x); };
    for (const x of po) { poe(x.capa, { nome: x.titulo || 'Sem título', post: x.id }); for (const [, i] of x.conteudo.matchAll(/\/midia\/([0-9a-f-]{36})/g)) poe(i, { nome: x.titulo || 'Sem título', post: x.id }); }
    ta.forEach((t) => poe(t.capa, { nome: `Etiqueta ${t.nome}` })); au.forEach((t) => poe(t.foto, { nome: `Autor ${t.nome}` })); ap.forEach((a) => { for (const [i] of JSON.stringify(a.dados).matchAll(/[0-9a-f]{8}-[0-9a-f-]{27}/g)) poe(i, { nome: 'Aparência do blog' }); });
    return l.map((x) => ({ ...x, uso: uso[x.id] || [] }));
  }
  if (m === 'POST') { const u = new URL(req.url).searchParams; const f = await guardarFoto(Buffer.from(await req.arrayBuffer()), tx(u.get('nome'), 150), tx(u.get('alt'), 300), ouNulo(u.get('id')) || undefined); await anotar('enviou foto', f.nome); return { ...f, uso: [] }; }
  const id = idBom(p[0]);
  if (m === 'PATCH') { const [n] = await bd<any[]>('PATCH', `blog_midia?id=eq.${id}&select=${MIDIA}`, { corpo: { ...(b.nome ? { nome: tx(b.nome, 150) } : {}), ...(typeof b.alt === 'string' ? { alt: tx(b.alt, 300) } : {}) } }); if (!n) throw nao('Foto não encontrada.', 404); return n; }
  if (m === 'DELETE') { const u = (await midia('GET', [], null, req) as any[]).find((x) => x.id === id); if (!u) throw nao('Foto não encontrada.', 404); if (u.uso.length) throw nao(`Esta foto está em uso: ${u.uso.slice(0, 3).map((x: any) => x.nome).join('; ')}.`); await bd('DELETE', `blog_midia?id=eq.${id}`, so); await anotar('apagou foto', u.nome); return { ok: true }; }
  throw nao('Pedido desconhecido.', 404);
}
/** Etiquetas, autores e desvios: a mesma ficha simples. */
const FICHAS: Record<string, { tabela: string; ordem: string; nome: string; campos: (b: any) => Record<string, unknown> }> = {
  tags: { tabela: 'blog_tags', ordem: 'ordem,nome', nome: 'nome', campos: (b) => ({ nome: tx(b.nome, 60), slug: emSlug(b.slug || b.nome || ''), descricao: tx(b.descricao, 400), capa: ouNulo(b.capa), popular: b.popular !== false }) },
  autores: { tabela: 'blog_autores', ordem: 'nome', nome: 'nome', campos: (b) => ({ nome: tx(b.nome, 80), slug: emSlug(b.slug || b.nome || ''), bio: tx(b.bio, 800), cidade: tx(b.cidade, 80), site: /^https?:\/\//.test(b.site || '') ? tx(b.site, 300) : '', foto: ouNulo(b.foto) }) },
  desvios: { tabela: 'blog_desvios', ordem: 'criado_em.desc', nome: 'de', campos: (b) => { let de = tx(b.de, 300).replace(/^https?:\/\/[^/]+/, ''); if (!de.startsWith('/')) de = '/' + de; de = de.replace(/\/+$/, '') || '/'; const para = linkBom(b.para); if (de === '/' || de.startsWith('/comandante')) throw nao('Este endereço não pode ser desviado.'); if (!/^(\/|https?:)/.test(para)) throw nao('O destino precisa começar com / ou https://.'); if (de === para) throw nao('Os dois endereços são iguais.'); return { de, para }; } },
};
async function ficha(q: string, m: string, p: string[], b: any) {
  const f = FICHAS[q];
  if (m === 'GET') return bd('GET', `${f.tabela}?select=*&order=${f.ordem}`);
  if (m === 'POST' && p[0] === 'ordem' && q === 'tags') { await Promise.all((b.ids as string[]).slice(0, 100).map((id, ordem) => bd('PATCH', `blog_tags?id=eq.${idBom(id)}`, { corpo: { ordem }, ...so }))); noAr(); return { ok: true }; }
  if (m === 'POST' || m === 'PATCH') {
    const c = f.campos(b); if (!c[f.nome] || c.slug === '') throw nao('Preencha o nome.');
    const [n] = m === 'POST' ? await bd<any[]>('POST', f.tabela, { corpo: q === 'tags' ? { ...c, ordem: 999 } : c }) : await bd<any[]>('PATCH', `${f.tabela}?id=eq.${idBom(p[0])}`, { corpo: c }); if (!n) throw nao('Item não encontrado.', 404);
    await anotar(m === 'POST' ? 'criou' : 'mudou', n[f.nome], q); noAr(); return n;
  }
  if (m === 'DELETE') { const [n] = await bd<any[]>('DELETE', `${f.tabela}?id=eq.${idBom(p[0])}`); await anotar('apagou', n?.[f.nome] || '', q); noAr(); return { ok: true }; }
  throw nao('Pedido desconhecido.', 404);
}
async function aparencia(m: string, p: string[], b: any) {
  const ler = async (s: string) => (await bd<any[]>('GET', `blog_aparencia?select=id,quando,nota,dados&situacao=eq.${s}&order=quando.desc`));
  const rascunho = async (d: unknown) => { const dados = arrumar(d); const r = await bd<any[]>('PATCH', 'blog_aparencia?situacao=eq.rascunho', { corpo: { dados, quando: new Date().toISOString() } }); if (!r.length) await bd('POST', 'blog_aparencia', { corpo: { situacao: 'rascunho', dados }, ...so }); return dados; };
  if (m === 'GET') { const [r, n, h] = await Promise.all([ler('rascunho'), ler('no_ar'), bd<any[]>('GET', 'blog_aparencia?select=id,quando,nota&situacao=eq.antiga&order=quando.desc')]); const ar = arrumar(n[0]?.dados ?? PADRAO); return { rascunho: arrumar(r[0]?.dados ?? ar), no_ar: ar, desde: n[0]?.quando, historico: h }; }
  if (m === 'PUT') return rascunho(b);
  if (m === 'POST' && p[0] === 'publicar') { await rpc('blog_publicar_aparencia', { p_nota: tx(b.nota, 120) }); await anotar('publicou a aparência', tx(b.nota, 120)); noAr(); return { ok: true }; }
  if (m === 'POST' && p[0] === 'descartar') return rascunho((await ler('no_ar'))[0]?.dados);
  if (m === 'POST' && p[0] === 'voltar') { const [v] = await bd<any[]>('GET', `blog_aparencia?select=dados&id=eq.${parseInt(b.id, 10) || 0}`); if (!v) throw nao('Versão não encontrada.', 404); return rascunho(v.dados); }
  throw nao('Pedido desconhecido.', 404);
}
async function recebidos(q: 'mensagens' | 'inscritos', m: string, p: string[], b: any) {
  const t = `blog_${q}`; if (m === 'GET') return bd('GET', `${t}?select=*&order=criado_em.desc&limit=5000`); const id = idBom(p[0]);
  if (m === 'PATCH') { const corpo = q === 'mensagens' ? { estado: ['nova', 'lida', 'arquivada'].includes(b.estado) ? b.estado : 'lida' } : { ativo: b.ativo === true }; return (await bd<any[]>('PATCH', `${t}?id=eq.${id}`, { corpo }))[0]; }
  if (m === 'DELETE') { await bd('DELETE', `${t}?id=eq.${id}`, so); await anotar('apagou', q === 'mensagens' ? 'uma mensagem' : 'um inscrito'); return { ok: true }; }
  throw nao('Pedido desconhecido.', 404);
}
async function copia(m: string, b: any) {
  if (m === 'GET') { const [posts, tags, autores, desvios, aparencia, midia] = await Promise.all([bd('GET', 'blog_posts?select=*&order=criado_em'), bd('GET', 'blog_tags?select=*'), bd('GET', 'blog_autores?select=*'), bd('GET', 'blog_desvios?select=*'), bd<any[]>('GET', 'blog_aparencia?select=dados&situacao=eq.no_ar'), bd('GET', `blog_midia?select=${MIDIA}`)]); await anotar('baixou a cópia'); return { feito: 'blog-pedacinho-do-ceu', versao: 1, quando: new Date().toISOString(), posts, tags, autores, desvios, aparencia: aparencia[0]?.dados, midia }; }
  if (m !== 'POST') throw nao('Pedido desconhecido.', 404);
  // volta por partes: o que tem o mesmo código é trocado, o resto fica como está
  const junta = (t: string, l: any[], c = 'id') => (l.length ? bd('POST', `${t}?on_conflict=${c}`, { corpo: l, pref: 'return=minimal,resolution=merge-duplicates' }) : null); const L = (x: unknown): any[] => (Array.isArray(x) ? x.slice(0, 500) : []);
  const existe = new Set((await bd<any[]>('GET', 'blog_midia?select=id')).map((x) => x.id)); const img = (x: unknown) => { const i = ouNulo(x); return i && existe.has(i) ? i : null; };
  await junta('blog_autores', L(b.autores).map((x) => ({ id: idBom(x.id), ...FICHAS.autores.campos(x), foto: img(x.foto) }))); await junta('blog_tags', L(b.tags).map((x) => ({ id: idBom(x.id), ...FICHAS.tags.campos(x), capa: img(x.capa), ordem: Number(x.ordem) || 0 })));
  const autores = new Set((await bd<any[]>('GET', 'blog_autores?select=id')).map((x) => x.id));
  await junta('blog_posts', L(b.posts).map((x) => { const c = camposDoPost({ titulo: '', resumo: '', conteudo: '', capa_alt: '', capa_legenda: '', seo_titulo: '', seo_descricao: '', tags: [], destaque: false, no_google: true, tipo: 'post', publicado_em: null, estado: 'rascunho', capa: null, autor: null, ...x }); if (c.estado === 'publicado' && !c.publicado_em) c.estado = 'rascunho'; return { id: idBom(x.id), ...c, capa: img(x.capa), autor: autores.has(x.autor) ? x.autor : null, slug: emSlug(x.slug || x.titulo) || x.id.slice(0, 8) }; }));
  await junta('blog_desvios', L(b.desvios).map((x) => FICHAS.desvios.campos(x)), 'de'); if (b.aparencia) await aparencia('PUT', [], b.aparencia);
  if (b.fim) await anotar('restaurou uma cópia'); noAr(); return { ok: true };
}

async function atende(req: Request, { params }: { params: Promise<{ p: string[] }> }) {
  const [q, ...p] = (await params).p; const m = req.method;
  try {
    if (m !== 'GET' && !(await mesmaOrigem())) throw nao('Pedido recusado.', 403);
    const foto = q === 'midia' && m === 'POST'; const b: any = m === 'GET' || foto ? {} : (await req.json().catch(() => ({}))) || {};
    if (q === 'entrar' && m === 'POST') {
      const email = tx(b.email, 200).toLowerCase(), senha = String(b.senha ?? '').slice(0, 200);
      if (!(await pode('entrar', 8, 15)) || !(await pode('entrar-email', 20, 60, email))) throw nao('Muitas tentativas. Espere 15 minutos.', 429);
      const [u] = await bd<any[]>('GET', `blog_usuarios?email=eq.${encodeURIComponent(email)}`); const certo = await confere(senha, u?.senha || FALSA);
      if (!u || !certo) throw nao('E-mail ou senha não conferem.', 401); await abrir(u.id); await anotar('entrou no painel'); return Response.json({ ok: true });
    }
    const eu = await quem(); if (!eu) return Response.json({ erro: 'Entre de novo.' }, { status: 401 });
    const r = await (async () => { switch (q) {
      case 'sair': await fechar(); return { ok: true };
      case 'posts': return posts(m, p, b);
      case 'midia': return midia(m, p, b, req);
      case 'tags': case 'autores': case 'desvios': return ficha(q, m, p, b);
      case 'aparencia': return aparencia(m, p, b);
      case 'mensagens': case 'inscritos': return recebidos(q, m, p, b);
      case 'copia': return copia(m, b);
      case 'numeros': return rpc('blog_numeros', { p_dias: [7, 30, 90].includes(Number(new URL(req.url).searchParams.get('dias'))) ? Number(new URL(req.url).searchParams.get('dias')) : 30 });
      case 'registro': return bd('GET', 'blog_registro?select=*&order=quando.desc&limit=200');
      case 'novas': return { mensagens: (await bd<any[]>('GET', 'blog_mensagens?select=id&estado=eq.nova')).length };
      case 'sessoes': if (m === 'DELETE') { await bd('DELETE', p[0] === 'outras' ? `blog_sessoes?usuario=eq.${eu.id}&id=neq.${eu.sessao}` : `blog_sessoes?usuario=eq.${eu.id}&id=eq.${/^[0-9a-f]{64}$/.test(p[0] || '') ? p[0] : 'x'}`, so); await anotar('encerrou acesso'); return { ok: true }; } return (await bd<any[]>('GET', `blog_sessoes?usuario=eq.${eu.id}&expira_em=gt.${new Date().toISOString()}&order=visto_em.desc`)).map((s) => ({ id: s.id, aparelho: s.aparelho, criado_em: s.criado_em, visto_em: s.visto_em, esta: s.id === eu.sessao }));
      case 'conta': if (m !== 'PATCH') return { nome: eu.nome, email: eu.email }; {
        const c: Record<string, string> = {}; if (typeof b.nome === 'string' && b.nome.trim()) c.nome = tx(b.nome, 80);
        if (b.nova) { if (!(await pode('senha', 6, 15, eu.id))) throw nao('Muitas tentativas. Espere 15 minutos.', 429); const [u] = await bd<any[]>('GET', `blog_usuarios?id=eq.${eu.id}`); if (!(await confere(String(b.atual ?? ''), u.senha))) throw nao('A senha atual não confere.'); const n = String(b.nova); if (n.length < 10 || n.length > 200) throw nao('A senha nova precisa ter pelo menos 10 caracteres.'); if (n === String(b.atual)) throw nao('Escolha uma senha diferente da atual.'); c.senha = await cifrar(n); await bd('DELETE', `blog_sessoes?usuario=eq.${eu.id}&id=neq.${eu.sessao}`, so); await anotar('trocou a senha'); }
        if (Object.keys(c).length) await bd('PATCH', `blog_usuarios?id=eq.${eu.id}`, { corpo: c, ...so }); return { ok: true }; }
    } throw nao('Pedido desconhecido.', 404); })();
    return Response.json(r);
  } catch (e: any) { if (!e?.publico) console.error('[painel]', m, q, e?.codigo || '', e?.message); return Response.json({ erro: emPortugues(e) }, { status: e?.publico ? e.codigo || 400 : 503 }); }
}
export { atende as GET, atende as POST, atende as PUT, atende as PATCH, atende as DELETE };
