import sharp from 'sharp';
import { bytes } from '@/lib/banco';
import { LARGURAS } from '@/lib/formato';
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; if (!/^[0-9a-f-]{36}$/.test(id)) return new Response(null, { status: 404 });
  const l = Number(new URL(req.url).searchParams.get('l')) || 0; if (l && !LARGURAS.includes(l)) return new Response(null, { status: 400 });
  try {
    const b = await bytes(id); if (!b) return new Response(null, { status: 404 });
    const s = l ? await sharp(b, { animated: true }).resize({ width: l, withoutEnlargement: true }).webp({ quality: 80 }).toBuffer() : b;
    const tipo = l || s.subarray(8, 12).toString() === 'WEBP' ? 'image/webp' : s[0] === 0x89 ? 'image/png' : s[0] === 0x47 ? 'image/gif' : 'image/jpeg';
    return new Response(new Uint8Array(s), { headers: { 'Content-Type': tipo, 'Cache-Control': 'public, max-age=31536000, immutable', 'CDN-Cache-Control': 'public, max-age=31536000, immutable' } });
  } catch { return new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store' } }); }
}
