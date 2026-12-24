import { notFound, permanentRedirect } from 'next/navigation';
import { desvio } from '@/lib/publico';
export default async function Pagina({ params }: { params: Promise<{ resto: string[] }> }) { const c = '/' + (await params).resto.map(decodeURIComponent).join('/'); const p = c.length < 300 ? await desvio(c) : undefined; if (p) permanentRedirect(p); notFound(); }
