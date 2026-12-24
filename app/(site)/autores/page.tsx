import { Moldura } from '@/componentes/site/moldura';
import { TodosAutores } from '@/lib/paginas';
import { acervo } from '@/lib/publico';
export const metadata = { title: 'Autores', alternates: { canonical: '/autores' } };
export default async function Pagina() { const a = await acervo(); return <Moldura a={a.ap}><TodosAutores a={a} /></Moldura>; }
