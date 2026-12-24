import { Moldura } from '@/componentes/site/moldura';
import { Destaques } from '@/lib/paginas';
import { acervo } from '@/lib/publico';
export const metadata = { title: 'Escolhas do editor', alternates: { canonical: '/destaques' } };
export default async function Pagina() { const a = await acervo(); return <Moldura a={a.ap}><Destaques a={a} /></Moldura>; }
