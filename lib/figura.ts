import 'server-only';
import sharp from 'sharp';
import { ErroBanco, bd } from './banco';
import type { Midia } from './tipos';
export const MIDIA = 'id,nome,largura,altura,tamanho,alt,cor,criado_em';
const erro = (m: string) => Object.assign(new Error(m), { publico: true, codigo: 400 });
/** Guarda a foto sem os dados do aparelho (localização, modelo) e no tamanho que o blog usa. */
export async function guardarFoto(b: Buffer, nome: string, alt = '', id?: string): Promise<Midia> {
  if (b.length < 100 || b.length > 8_000_000) throw erro('A foto precisa ter até 8 MB.');
  let s; try { const m = await sharp(b, { limitInputPixels: 60_000_000 }).metadata(); if (!['jpeg', 'png', 'webp', 'gif', 'avif', 'heif', 'tiff'].includes(m.format || '')) throw 0; const anima = (m.pages || 1) > 1; s = await sharp(b, { animated: anima, limitInputPixels: 60_000_000 }).rotate().resize({ width: anima ? 900 : 2400, height: anima ? undefined : 2400, fit: 'inside', withoutEnlargement: true }).webp({ quality: 84 }).toBuffer({ resolveWithObject: true }); }
  catch { throw erro('Este arquivo não é uma foto que o blog consiga usar.'); }
  const { dominant: d } = await sharp(s.data).stats(); const cor = '#' + [d.r, d.g, d.b].map((x) => x.toString(16).padStart(2, '0')).join('');
  const linha = { ...(id ? { id } : {}), nome: (nome || 'foto').slice(0, 150), tipo: 'image/webp', largura: s.info.width, altura: s.info.pageHeight || s.info.height, tamanho: s.data.length, alt: alt.slice(0, 300), cor, dados: '\\x' + s.data.toString('hex') };
  const r = await bd<Midia[]>('POST', `blog_midia?select=${MIDIA}${id ? '&on_conflict=id' : ''}`, { corpo: linha, pref: `return=representation${id ? ',resolution=merge-duplicates' : ''}` }); if (!r[0]) throw new ErroBanco('0', 'foto'); return r[0];
}
