import '@fontsource-variable/geist'; import '@fontsource-variable/geist-mono';
import '@fontsource-variable/inter'; import '@fontsource-variable/dm-sans'; import '@fontsource-variable/nunito'; import '@fontsource-variable/bricolage-grotesque'; import '@fontsource-variable/lora'; import '@fontsource-variable/fraunces'; import '@fontsource-variable/source-serif-4';
import './painel.css';
import type { Metadata, Viewport } from 'next';
import { ThemeProvider } from 'next-themes';
export const metadata: Metadata = { title: { default: 'Painel do blog', template: '%s | Painel do blog' }, robots: { index: false, follow: false, nocache: true }, icons: { icon: '/icone', apple: '/icone' } };
export const viewport: Viewport = { themeColor: [{ media: '(prefers-color-scheme: light)', color: '#ffffff' }, { media: '(prefers-color-scheme: dark)', color: '#13161d' }] };
export default function Raiz({ children }: { children: React.ReactNode }) { return <html lang="pt-BR" suppressHydrationWarning><body><ThemeProvider attribute="class" defaultTheme="light">{children}</ThemeProvider></body></html>; }
