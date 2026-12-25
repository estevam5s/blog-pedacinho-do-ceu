import type { Metadata } from 'next';
import { ListaLegal } from '@/componentes/site/documentos';
import { Moldura } from '@/componentes/site/moldura';
import { Cabeca } from '@/componentes/site/pecas';
import { lerAparencia } from '@/lib/publico';
import './legal.css';

export async function generateMetadata(): Promise<Metadata> {
  const { geral: g } = await lerAparencia();
  return { title: 'Documentos legais', description: 'Privacidade, cookies, segurança, SLA e as outras regras do sistema, em linguagem direta.', alternates: { canonical: '/legal' }, openGraph: { title: 'Documentos legais', description: 'Privacidade, cookies, segurança, SLA e as outras regras do sistema, em linguagem direta.', url: '/legal', images: g.imagemSocial ? [`/midia/${g.imagemSocial}?l=1080`] : undefined } };
}

export default async function Pagina() {
  const a = await lerAparencia();
  return <Moldura a={a}><Cabeca titulo={'Documentos legais'} texto={'Privacidade, cookies, segurança, SLA e as outras regras do sistema, em linguagem direta.'} /><ListaLegal /></Moldura>;
}
