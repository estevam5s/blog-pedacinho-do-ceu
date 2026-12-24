'use client';
import { mergeAttributes, Node } from '@tiptap/core';
import Blockquote from '@tiptap/extension-blockquote';
import Link from '@tiptap/extension-link';
import { NodeViewWrapper, ReactNodeViewRenderer, type NodeViewProps } from '@tiptap/react';
import { ArrowLeft, ArrowRight, Maximize2, Minimize2, Plus, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { Galeria, type Foto } from './base';
export type F = { src: string; alt: string; width?: string; height?: string };
export const daFoto = (f: Foto): F => ({ src: `/midia/${f.id}`, alt: f.alt, width: String(f.largura), height: String(f.altura) });
function VerFotos({ node, updateAttributes: muda, deleteNode, selected }: NodeViewProps) {
  const { fotos, legenda, larga, galeria } = node.attrs as { fotos: F[]; legenda: string; larga: boolean; galeria: boolean }; const [a, setA] = useState(false);
  const poe = (l: F[]) => (l.length ? muda({ fotos: l, galeria: galeria || l.length > 1 }) : deleteNode());
  return <NodeViewWrapper className="my-6" contentEditable={false}><figure className={`rounded-2xl border border-linha bg-suave/40 p-3 ${selected ? 'ring-2 ring-marca' : ''}`}><div className="mb-2 flex items-center gap-1" data-drag-handle><span className="mr-auto cursor-grab pl-1 text-xs text-apagado">{galeria ? `Galeria, ${fotos.length} fotos` : 'Foto'}</span><button type="button" className="fe" title={larga ? 'Tamanho normal' : 'Mais larga'} aria-label={larga ? 'Tamanho normal' : 'Mais larga'} onClick={() => muda({ larga: !larga })}>{larga ? <Minimize2 /> : <Maximize2 />}</button><button type="button" className="fe" title="Mais fotos" aria-label="Mais fotos" onClick={() => setA(true)}><Plus /></button><button type="button" className="fe" title="Tirar do texto" aria-label="Tirar do texto" onClick={() => deleteNode()}><Trash2 /></button></div>
    <div className={fotos.length > 1 ? 'grid grid-cols-2 gap-2' : ''}>{fotos.map((f, i) => <div key={f.src + i} className="relative"><img src={f.src.startsWith('/midia/') ? `${f.src}?l=1080` : f.src} alt="" className={`w-full rounded-xl ${fotos.length > 1 ? 'aspect-[4/3] object-cover' : ''}`} />{fotos.length > 1 && <div className="absolute right-1.5 top-1.5 flex rounded-lg bg-cartao shadow">{i > 0 && <button type="button" className="fe h-8 min-w-8" aria-label="Mover para antes" onClick={() => { const l = [...fotos]; [l[i - 1], l[i]] = [l[i], l[i - 1]]; poe(l); }}><ArrowLeft /></button>}{i < fotos.length - 1 && <button type="button" className="fe h-8 min-w-8" aria-label="Mover para depois" onClick={() => { const l = [...fotos]; [l[i + 1], l[i]] = [l[i], l[i + 1]]; poe(l); }}><ArrowRight /></button>}<button type="button" className="fe h-8 min-w-8" aria-label="Tirar esta foto" onClick={() => poe(fotos.filter((_, k) => k !== i))}><X /></button></div>}<input className="campo mt-1.5 !min-h-[34px] text-[13px]" value={f.alt} maxLength={300} placeholder="O que aparece na foto (para quem não enxerga e para o Google)" aria-label="Descrição da foto" onChange={(e) => muda({ fotos: fotos.map((x, k) => (k === i ? { ...x, alt: e.target.value } : x)) })} /></div>)}</div><input className="campo mt-2 !min-h-[34px] text-center text-[13px]" value={legenda} maxLength={300} placeholder="Legenda (opcional)" aria-label="Legenda" onChange={(e) => muda({ legenda: e.target.value })} /></figure>{a && <Galeria varias fechar={() => setA(false)} escolher={(l) => poe([...fotos, ...l.map(daFoto)])} />}</NodeViewWrapper>;
}
export const Fotos = Node.create({
  name: 'fotos', group: 'block', atom: true, draggable: true,
  addAttributes: () => ({ fotos: { default: [], rendered: false }, legenda: { default: '', rendered: false }, larga: { default: false, rendered: false }, galeria: { default: false, rendered: false } }),
  parseHTML: () => [{ tag: 'figure', getAttrs: (e) => { const l = [...(e as HTMLElement).querySelectorAll('img')].map((i) => ({ src: i.getAttribute('src') || '', alt: i.getAttribute('alt') || '', width: i.getAttribute('width') || undefined, height: i.getAttribute('height') || undefined })).filter((i) => i.src); return l.length ? { fotos: l, legenda: (e as HTMLElement).querySelector('figcaption')?.textContent || '', larga: (e as HTMLElement).classList.contains('larga'), galeria: (e as HTMLElement).classList.contains('galeria') } : false; } }],
  renderHTML: ({ node: { attrs: a } }) => ['figure', { class: `${a.galeria ? 'galeria' : 'foto'}${a.larga ? ' larga' : ''}` }, ...a.fotos.map((f: F) => ['img', f]), ...(a.legenda ? [['figcaption', {}, a.legenda]] : [])] as any,
  addNodeView: () => ReactNodeViewRenderer(VerFotos, { stopEvent: ({ event: e }) => e.target instanceof HTMLElement && !!e.target.closest('input,button') }),
});
export const idYoutube = (u: string) => u.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/)?.[1];
export const Video = Node.create({
  name: 'video', group: 'block', atom: true, draggable: true, addAttributes: () => ({ id: { default: '', rendered: false } }),
  parseHTML: () => [{ tag: 'figure.video', priority: 60, getAttrs: (e) => { const id = idYoutube((e as HTMLElement).querySelector('iframe')?.getAttribute('src') || ''); return id ? { id } : false; } }],
  renderHTML: ({ node }) => ['figure', { class: 'video' }, ['iframe', { src: `https://www.youtube-nocookie.com/embed/${node.attrs.id}`, title: 'Vídeo do YouTube', allowfullscreen: 'true' }]],
  addNodeView: () => ReactNodeViewRenderer(({ node, deleteNode, selected }: NodeViewProps) => <NodeViewWrapper className="my-6" contentEditable={false}><div className={`relative rounded-2xl border border-linha p-2 ${selected ? 'ring-2 ring-marca' : ''}`}><div className="mb-1 flex items-center justify-between pl-1 text-xs text-apagado" data-drag-handle>Vídeo<button type="button" className="fe" aria-label="Tirar vídeo" onClick={() => deleteNode()}><Trash2 /></button></div><iframe src={`https://www.youtube-nocookie.com/embed/${node.attrs.id}`} title="Vídeo" className="aspect-video w-full rounded-xl" allowFullScreen /></div></NodeViewWrapper>),
});
export const Aviso = Node.create({
  name: 'aviso', group: 'block', content: 'block+', defining: true, addAttributes: () => ({ cor: { default: 'azul', parseHTML: (e) => ['amarelo', 'verde', 'vermelho'].find((c) => e.classList.contains(c)) || 'azul', renderHTML: (a) => ({ class: `aviso ${a.cor}` }) } }),
  parseHTML: () => [{ tag: 'div.aviso' }], renderHTML: ({ HTMLAttributes: h }) => ['div', mergeAttributes(h), 0],
});
export const Citacao = Blockquote.extend({ addAttributes: () => ({ realce: { default: false, parseHTML: (e) => e.classList.contains('realce'), renderHTML: (a) => (a.realce ? { class: 'realce' } : {}) } }) });
export const Ligacao = Link.extend({ addAttributes() { return { href: { default: null }, class: { default: null, parseHTML: (e) => (e.classList.contains('botao') ? 'botao' : null) } }; } }).configure({ openOnClick: false, autolink: true, HTMLAttributes: { target: null, rel: null } });
