export type Midia = { id: string; nome: string; largura: number; altura: number; tamanho: number; alt: string; cor: string; criado_em: string };
export type Autor = { id: string; nome: string; slug: string; bio: string; cidade: string; site: string; foto: string | null };
export type Tag = { id: string; nome: string; slug: string; descricao: string; capa: string | null; ordem: number; popular: boolean };
export type Post = { id: string; tipo: 'post' | 'pagina'; titulo: string; slug: string; resumo: string; conteudo: string; capa: string | null; capa_alt: string; capa_legenda: string; autor: string | null; tags: string[]; estado: 'rascunho' | 'publicado' | 'lixeira'; destaque: boolean; publicado_em: string | null; seo_titulo: string; seo_descricao: string; no_google: boolean; minutos: number; criado_em: string; alterado_em: string };
export type Resumo = Omit<Post, 'conteudo'>;
