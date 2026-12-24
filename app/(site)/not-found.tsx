import Link from 'next/link';
import { Moldura } from '@/componentes/site/moldura';
import { Cabeca } from '@/componentes/site/pecas';
import { lerAparencia } from '@/lib/publico';
export default async function Nada() { return <Moldura a={await lerAparencia()}><Cabeca titulo="Esta página não existe" texto="O endereço pode ter mudado ou o post saiu do ar." extra={<Link href="/" className="s-botao" style={{ textDecoration: 'none' }}>Ir para o início</Link>} /></Moldura>; }
