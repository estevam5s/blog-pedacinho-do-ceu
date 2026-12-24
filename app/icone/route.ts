import sharp from 'sharp';
import { bytes } from '@/lib/banco';
import { lerAparencia } from '@/lib/publico';
export async function GET() { const { geral: g } = await lerAparencia(); const b = g.icone ? await bytes(g.icone) : null; if (!b) return new Response(null, { status: 404 }); return new Response(new Uint8Array(await sharp(b).resize(180, 180, { fit: 'cover' }).png().toBuffer()), { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=3600, s-maxage=86400' } }); }
