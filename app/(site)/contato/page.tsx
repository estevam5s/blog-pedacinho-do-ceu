import { Moldura } from '@/componentes/site/moldura';
import { PaginaContato } from '@/lib/paginas';
import { acervo } from '@/lib/publico';
export const metadata = { title: 'Contato', alternates: { canonical: '/contato' } };
export default async function Pagina() { const a = await acervo(); return <Moldura a={a.ap}><PaginaContato a={a} /></Moldura>; }
