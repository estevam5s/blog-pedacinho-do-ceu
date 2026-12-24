import { Moldura } from '@/componentes/site/moldura';
import { TodasTags } from '@/lib/paginas';
import { acervo } from '@/lib/publico';
export const metadata = { title: 'Etiquetas', alternates: { canonical: '/tags' } };
export default async function Pagina() { const a = await acervo(); return <Moldura a={a.ap}><TodasTags a={a} /></Moldura>; }
