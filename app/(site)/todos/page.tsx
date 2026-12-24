import { Moldura } from '@/componentes/site/moldura';
import { Todos } from '@/lib/paginas';
import { acervo } from '@/lib/publico';
export const metadata = { title: 'Todos os posts', alternates: { canonical: '/todos' } };
export default async function Pagina({ searchParams }: { searchParams: Promise<{ pagina?: string }> }) { const a = await acervo(); return <Moldura a={a.ap}><Todos a={a} pagina={(await searchParams).pagina} /></Moldura>; }
