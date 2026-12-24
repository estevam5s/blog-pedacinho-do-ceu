// Tudo o que o painel muda no visual do blog. O que chega do banco sempre passa por `arrumar`, então a página nunca quebra por dado faltando.
export type Link = { nome: string; para: string };
export type TipoBloco = 'abertura' | 'tags' | 'novidades' | 'destaques' | 'grade' | 'populares' | 'newsletter' | 'texto' | 'banner';
export type Bloco = { id: string; tipo: TipoBloco; ativo: boolean; titulo: string; sub: string; texto: string; qtd: number; imagem: string; link: string; botao: string };
export type Aparencia = {
  geral: { nome: string; descricao: string; logo: string; mostrarNome: boolean; icone: string; imagemSocial: string };
  cores: { fundo: string; texto: string; destaque: string; etiqueta: string; faixa: string; cartao: string };
  letras: { titulo: string; corpo: string; escala: number; peso: number };
  formas: { raio: number; largura: number; espaco: number; imagem: string; botao: string };
  cartoes: { estilo: string; colunas: number; etiquetas: boolean; resumo: boolean; autor: boolean; data: boolean; minutos: boolean; efeito: boolean };
  topo: { alinhamento: string; fixo: boolean; busca: boolean; menu: Link[] };
  inicio: Bloco[];
  post: { lateral: boolean; progresso: boolean; indice: boolean; autor: boolean; relacionados: boolean; compartilhar: boolean; vizinhos: boolean; letra: number };
  contato: { titulo: string; imagem: string };
  rodape: { descricao: string; social: Link[]; colunas: { titulo: string; links: Link[] }[]; assinatura: string; newsletter: boolean };
  extra: { css: string; google: string; indexar: boolean };
};

export const LETRAS: Record<string, string> = { Inter: 'Inter Variable', 'DM Sans': 'DM Sans Variable', Geist: 'Geist Variable', Nunito: 'Nunito Variable', 'Bricolage Grotesque': 'Bricolage Grotesque Variable', Lora: 'Lora Variable', Fraunces: 'Fraunces Variable', 'Source Serif': 'Source Serif 4 Variable' };
export const BLOCOS: Record<TipoBloco, { nome: string; o: string; campos: (keyof Bloco)[]; max?: number }> = {
  abertura: { nome: 'Frase de abertura', o: 'A frase grande do alto. Use **dois asteriscos** para negrito.', campos: ['texto'] },
  tags: { nome: 'Etiquetas populares', o: 'As etiquetas marcadas como populares, com foto.', campos: ['titulo', 'qtd'], max: 12 },
  novidades: { nome: 'Novidades', o: 'O post mais novo em tamanho grande, com os próximos ao lado.', campos: ['titulo', 'qtd'], max: 4 },
  destaques: { nome: 'Faixa de destaques', o: 'Os posts marcados como destaque, sobre a cor da faixa.', campos: ['titulo', 'sub', 'texto', 'qtd'], max: 6 },
  grade: { nome: 'Grade de posts', o: 'Os posts que ainda não apareceram na página.', campos: ['titulo', 'qtd'], max: 30 },
  populares: { nome: 'Mais lidos', o: 'Os posts com mais visitas nos últimos 30 dias.', campos: ['titulo', 'qtd'], max: 10 },
  newsletter: { nome: 'Newsletter', o: 'O convite para receber os posts por e-mail.', campos: ['titulo', 'texto', 'botao'] },
  texto: { nome: 'Texto livre', o: 'Um título e um parágrafo.', campos: ['titulo', 'texto', 'botao', 'link'] },
  banner: { nome: 'Banner com foto', o: 'Uma foto grande com título e botão.', campos: ['titulo', 'texto', 'imagem', 'botao', 'link'] },
};
const b = (tipo: TipoBloco, x: Partial<Bloco> = {}): Bloco => ({ id: tipo, tipo, ativo: true, titulo: '', sub: '', texto: '', qtd: 3, imagem: '', link: '', botao: '', ...x });
export const novoBloco = (tipo: TipoBloco): Bloco => b(tipo, { id: `${tipo}-${Math.random().toString(36).slice(2, 8)}`, titulo: BLOCOS[tipo].nome, qtd: tipo === 'grade' ? 9 : 3 });

export const PADRAO: Aparencia = {
  geral: { nome: 'Blog do Pedacinho do Céu', descricao: 'Três décadas de tradição: a Comandante Zenaide, lenda do Pântano do Sul, é a alma do Pedacinho do Céu.', logo: '', mostrarNome: false, icone: '', imagemSocial: '' },
  cores: { fundo: '#074cfb', texto: '#ffffff', destaque: '#f35e63', etiqueta: '#1e1e1e', faixa: '#ffe600', cartao: '#f35e63' },
  letras: { titulo: 'Inter', corpo: 'Inter', escala: 100, peso: 700 },
  formas: { raio: 20, largura: 1280, espaco: 100, imagem: '3/2', botao: 'pilula' },
  cartoes: { estilo: 'simples', colunas: 3, etiquetas: true, resumo: true, autor: true, data: true, minutos: true, efeito: true },
  topo: { alinhamento: 'esquerda', fixo: false, busca: true, menu: [{ nome: 'Site', para: 'https://www.restpedacinhodoceu.com.br' }, { nome: 'Escolhas do editor', para: '/destaques' }, { nome: 'Etiquetas', para: '/tags' }, { nome: 'Autores', para: '/autores' }, { nome: 'Contato', para: '/contato' }] },
  inicio: [
    b('abertura', { texto: '**Esse é um blog.** Uma revista digital que promete entregar **histórias inspiradoras** de nossa comandante Dona Zenaide.' }),
    b('tags', { titulo: 'Etiquetas populares', qtd: 7 }), b('novidades', { titulo: 'O que há de novo?', qtd: 2 }),
    b('destaques', { titulo: 'Postagens em destaque', sub: 'Escolhas do editor', texto: 'Comece com nossas melhores histórias', qtd: 3 }),
    b('grade', { titulo: 'Postagens anteriores', qtd: 12 }), b('populares', { titulo: 'Mais lidos do mês', qtd: 5, ativo: false }),
    b('newsletter', { titulo: 'Receba todas as postagens mais recentes diretamente na sua caixa de entrada.', botao: 'Quero receber', ativo: false }),
  ],
  post: { lateral: true, progresso: true, indice: false, autor: true, relacionados: true, compartilhar: true, vizinhos: true, letra: 18 },
  contato: { titulo: 'Entre em contato conosco', imagem: '' },
  rodape: { descricao: 'Três décadas de tradição: a Comandante Zenaide, lenda do Pântano do Sul, é a alma do Pedacinho do Céu.',
    social: [{ nome: 'Instagram', para: 'https://www.instagram.com/pedacinhodoceurestaurante/' }, { nome: 'E-mail', para: 'mailto:restpedacinhodoceu@gmail.com' }, { nome: 'WhatsApp', para: 'https://api.whatsapp.com/send?phone=554832377280' }],
    colunas: [{ titulo: 'Blog', links: [{ nome: 'Todos os posts', para: '/todos' }, { nome: 'Etiquetas', para: '/tags' }, { nome: 'Autores', para: '/autores' }] }, { titulo: 'Restaurante', links: [{ nome: 'Site', para: 'https://www.restpedacinhodoceu.com.br' }, { nome: 'Cardápio', para: 'https://cardapio.restpedacinhodoceu.com.br' }, { nome: 'Contato', para: '/contato' }] }],
    assinatura: 'Pedacinho do Céu', newsletter: true },
  extra: { css: '', google: '', indexar: true },
};
type Tema = { nome: string } & Pick<Aparencia, 'cores' | 'letras'>;
const L = (titulo: string, corpo: string, peso = 700) => ({ titulo, corpo, escala: 100, peso });
export const TEMAS: Tema[] = [
  { nome: 'Comandante', cores: PADRAO.cores, letras: PADRAO.letras },
  { nome: 'Areia', cores: { fundo: '#f7f1e6', texto: '#23201b', destaque: '#c4502e', etiqueta: '#e9dfcc', faixa: '#1f4e5a', cartao: '#f7f1e6' }, letras: L('Fraunces', 'Source Serif', 600) },
  { nome: 'Noite no mar', cores: { fundo: '#0b1622', texto: '#e8eef4', destaque: '#f4c25b', etiqueta: '#1b2b3c', faixa: '#14304a', cartao: '#0b1622' }, letras: L('Bricolage Grotesque', 'DM Sans') },
  { nome: 'Rede de pesca', cores: { fundo: '#ffffff', texto: '#14202b', destaque: '#0b6e70', etiqueta: '#e6eff0', faixa: '#0b6e70', cartao: '#ffffff' }, letras: L('DM Sans', 'DM Sans') },
  { nome: 'Barco vermelho', cores: { fundo: '#b3261e', texto: '#fff6ef', destaque: '#ffcf5c', etiqueta: '#3b0f0c', faixa: '#fff1dc', cartao: '#ffcf5c' }, letras: L('Bricolage Grotesque', 'Inter', 800) },
  { nome: 'Mata da ilha', cores: { fundo: '#12372a', texto: '#f1f5ea', destaque: '#e6b84a', etiqueta: '#0b241b', faixa: '#dfe8c8', cartao: '#12372a' }, letras: L('Lora', 'Nunito', 600) },
  { nome: 'Jornal', cores: { fundo: '#fbfaf7', texto: '#141414', destaque: '#141414', etiqueta: '#eceae4', faixa: '#141414', cartao: '#fbfaf7' }, letras: L('Source Serif', 'Source Serif', 700) },
  { nome: 'Fim de tarde', cores: { fundo: '#fff0e8', texto: '#3a1b2a', destaque: '#d6336c', etiqueta: '#f9d9cb', faixa: '#ff9466', cartao: '#fff0e8' }, letras: L('Nunito', 'Nunito', 800) },
];

const HEX = /^#[0-9a-f]{6}$/i, ID = /^[0-9a-f-]{36}$/;
export const linkBom = (s: unknown) => { const t = String(s ?? '').trim().slice(0, 500); return /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(t) ? t : ''; };
const tx = (v: unknown, p: string, n = 200) => (typeof v === 'string' ? v.slice(0, n) : p), sn = (v: unknown, p: boolean) => (typeof v === 'boolean' ? v : p);
const nu = (v: unknown, p: number, a: number, c: number) => (Number.isFinite(Number(v)) && v !== '' && v != null ? Math.min(c, Math.max(a, Math.round(Number(v)))) : p), um = (v: unknown, p: string, o: string[]) => (o.includes(v as string) ? (v as string) : p);
const img = (v: unknown) => (ID.test(String(v ?? '')) ? String(v) : ''), li = (v: unknown, p: Link[], n = 12): Link[] => (Array.isArray(v) ? v.slice(0, n).map((x) => ({ nome: tx(x?.nome, '', 60), para: linkBom(x?.para) })).filter((x) => x.nome) : p);
export function arrumar(d: any): Aparencia {
  const P = PADRAO, g = d?.geral ?? {}, c = d?.cores ?? {}, l = d?.letras ?? {}, f = d?.formas ?? {}, k = d?.cartoes ?? {}, t = d?.topo ?? {}, p = d?.post ?? {}, r = d?.rodape ?? {}, e = d?.extra ?? {}, o = Object.keys(LETRAS);
  const cor = (x: keyof Aparencia['cores']) => (HEX.test(c[x]) ? c[x].toLowerCase() : P.cores[x]);
  const vistos = new Set<string>();
  return {
    geral: { nome: tx(g.nome, P.geral.nome, 80) || P.geral.nome, descricao: tx(g.descricao, P.geral.descricao, 300), logo: img(g.logo), mostrarNome: sn(g.mostrarNome, false), icone: img(g.icone), imagemSocial: img(g.imagemSocial) },
    cores: { fundo: cor('fundo'), texto: cor('texto'), destaque: cor('destaque'), etiqueta: cor('etiqueta'), faixa: cor('faixa'), cartao: cor('cartao') },
    letras: { titulo: um(l.titulo, 'Inter', o), corpo: um(l.corpo, 'Inter', o), escala: nu(l.escala, 100, 75, 140), peso: nu(l.peso, 700, 400, 900) },
    formas: { raio: nu(f.raio, 20, 0, 40), largura: nu(f.largura, 1280, 960, 1600), espaco: nu(f.espaco, 100, 60, 150), imagem: um(f.imagem, '3/2', ['16/9', '3/2', '4/3', '1/1', '3/4']), botao: um(f.botao, 'pilula', ['pilula', 'suave', 'reto']) },
    cartoes: { estilo: um(k.estilo, 'simples', ['simples', 'caixa', 'sobre', 'lista']), colunas: nu(k.colunas, 3, 2, 4), etiquetas: sn(k.etiquetas, true), resumo: sn(k.resumo, true), autor: sn(k.autor, true), data: sn(k.data, true), minutos: sn(k.minutos, true), efeito: sn(k.efeito, true) },
    topo: { alinhamento: um(t.alinhamento, 'esquerda', ['esquerda', 'centro', 'separado']), fixo: sn(t.fixo, false), busca: sn(t.busca, true), menu: li(t.menu, P.topo.menu) },
    inicio: Array.isArray(d?.inicio) ? d.inicio.slice(0, 20).filter((x: any) => x && Object.hasOwn(BLOCOS, x.tipo)).map((x: any) => { let id = tx(x.id, x.tipo, 40).replace(/[^\w-]/g, '') || x.tipo; while (vistos.has(id)) id += '-2'; vistos.add(id); return { id, tipo: x.tipo, ativo: sn(x.ativo, true), titulo: tx(x.titulo, ''), sub: tx(x.sub, ''), texto: tx(x.texto, '', 1200), qtd: nu(x.qtd, 3, 1, BLOCOS[x.tipo as TipoBloco].max ?? 12), imagem: img(x.imagem), link: linkBom(x.link), botao: tx(x.botao, '', 60) }; }) : P.inicio,
    post: { lateral: sn(p.lateral, true), progresso: sn(p.progresso, true), indice: sn(p.indice, false), autor: sn(p.autor, true), relacionados: sn(p.relacionados, true), compartilhar: sn(p.compartilhar, true), vizinhos: sn(p.vizinhos, true), letra: nu(p.letra, 18, 15, 24) },
    contato: { titulo: tx(d?.contato?.titulo, P.contato.titulo), imagem: img(d?.contato?.imagem) },
    rodape: { descricao: tx(r.descricao, P.rodape.descricao, 400), social: li(r.social, P.rodape.social), colunas: Array.isArray(r.colunas) ? r.colunas.slice(0, 4).map((x: any) => ({ titulo: tx(x?.titulo, '', 60), links: li(x?.links, []) })) : P.rodape.colunas, assinatura: tx(r.assinatura, P.rodape.assinatura, 120), newsletter: sn(r.newsletter, true) },
    extra: { css: tx(e.css, '', 8000), google: tx(e.google, '', 120).replace(/[^\w-]/g, ''), indexar: sn(e.indexar, true) },
  };
}

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const luz = (h: string) => { const [r, g, b2] = rgb(h).map((x) => { const s = x / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b2; };
export const contraste = (a: string, z: string) => { const [x, y] = [luz(a), luz(z)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
/** Preto ou branco, o que se lê melhor sobre a cor. */
export const sobre = (h: string) => (contraste(h, '#ffffff') >= contraste(h, '#14161a') ? '#ffffff' : '#14161a');
export function variaveis(a: Aparencia): Record<string, string> {
  const { cores: c, letras: l, formas: f } = a;
  return { '--fundo': c.fundo, '--texto': c.texto, '--destaque': c.destaque, '--sobre-destaque': sobre(c.destaque), '--etiqueta': c.etiqueta, '--sobre-etiqueta': sobre(c.etiqueta), '--faixa': c.faixa, '--sobre-faixa': sobre(c.faixa), '--cartao': c.cartao, '--sobre-cartao': sobre(c.cartao),
    '--titulo': `"${LETRAS[l.titulo]}", system-ui, sans-serif`, '--corpo': `"${LETRAS[l.corpo]}", system-ui, sans-serif`, '--escala': String(l.escala / 100), '--peso': String(l.peso), '--raio': `${f.raio}px`, '--largura': `${f.largura}px`, '--espaco': String(f.espaco / 100), '--imagem': f.imagem, '--botao': f.botao === 'pilula' ? '999px' : f.botao === 'suave' ? '10px' : '0px', '--colunas': String(a.cartoes.colunas), '--letra-post': `${a.post.letra}px` };
}
export const cssDe = (a: Aparencia) => `:root{${Object.entries(variaveis(a)).map(([k, v]) => `${k}:${v}`).join(';')}}`;
/** O CSS livre do painel entra numa <style>: nada nele pode fechar a etiqueta nem buscar arquivo de fora. */
export const cssLivre = (s: string) => s.replace(/<\/?\s*style/gi, '').replace(/</g, '').replace(/@import[^;]*;?/gi, '').replace(/url\(\s*(['"]?)(?!\/midia\/)[^)]*\)/gi, 'none');
