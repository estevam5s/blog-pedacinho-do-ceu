import Abertura from '@/componentes/site/abertura';
import '@fontsource-variable/inter'; import '@fontsource-variable/dm-sans'; import '@fontsource-variable/geist'; import '@fontsource-variable/nunito'; import '@fontsource-variable/bricolage-grotesque'; import '@fontsource-variable/lora'; import '@fontsource-variable/fraunces'; import '@fontsource-variable/source-serif-4';
import './site.css';
import type { Metadata, Viewport } from 'next';
import { lerAparencia, SITE } from '@/lib/publico';
export async function generateMetadata(): Promise<Metadata> {
  const { geral: g, extra: e } = await lerAparencia();
  return { metadataBase: new URL(SITE), title: { default: g.nome, template: `%s | ${g.nome}` }, description: g.descricao, icons: g.icone ? { icon: '/icone', apple: '/icone' } : undefined, openGraph: { siteName: g.nome, locale: 'pt_BR', type: 'website', images: g.imagemSocial ? [`/midia/${g.imagemSocial}?l=1080`] : undefined }, twitter: { card: 'summary_large_image' }, robots: e.indexar ? undefined : { index: false }, verification: e.google ? { google: e.google } : undefined, alternates: { types: { 'application/rss+xml': '/rss.xml' } } };
}
export async function generateViewport(): Promise<Viewport> { return { themeColor: (await lerAparencia()).cores.fundo }; }
export default function Raiz({ children }: { children: React.ReactNode }) { return <html lang="pt-BR"><body><Abertura />{children}</body></html>; }
