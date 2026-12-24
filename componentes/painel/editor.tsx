'use client';
import Highlight from '@tiptap/extension-highlight';
import Placeholder from '@tiptap/extension-placeholder';
import Table from '@tiptap/extension-table';
import TableCell from '@tiptap/extension-table-cell';
import TableHeader from '@tiptap/extension-table-header';
import TableRow from '@tiptap/extension-table-row';
import TextAlign from '@tiptap/extension-text-align';
import Underline from '@tiptap/extension-underline';
import { BubbleMenu, EditorContent, useEditor, type Editor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { AlignCenter, AlignLeft, Bold, Code, Heading2, Heading3, Highlighter, Image as Img, Info, Italic, Link as Lk, List, ListOrdered, MessageSquareQuote, Minus, MousePointerClick, Quote, Redo2, Strikethrough, Table as Tb, Underline as Un, Undo2, Youtube, type LucideIcon } from 'lucide-react';
import { NodeSelection } from '@tiptap/pm/state';
import { useEffect, useRef, useState } from 'react';
import { linkBom } from '@/lib/aparencia';
import { Campo, enviarFoto, Galeria, Janela, useAviso } from './base';
import { Aviso, Citacao, daFoto, Fotos, idYoutube, Ligacao, Video } from './nos';
/** Põe foto, galeria ou vídeo sem engolir o que estiver selecionado, e deixa o cursor na linha de baixo. */
function por(e: Editor, no: { type: string; attrs: object }, onde?: number) { const s = e.state.selection; const pos = onde ?? (s instanceof NodeSelection ? s.to : s.$from.depth ? s.$from.after(1) : s.to); e.chain().insertContentAt(pos, [no, { type: 'paragraph' }]).setTextSelection(pos + 2).focus().scrollIntoView().run(); }
type J = 'foto' | 'video' | 'link' | 'botao' | null;
export function Texto({ valor, mudar, chave }: { valor: string; mudar: (h: string) => void; chave: string }) {
  const m = useRef(mudar); m.current = mudar; const diz = useAviso(); const [j, setJ] = useState<J>(null); const [, pinta] = useState(0); const ed = useRef<Editor | null>(null);
  const envia = async (fs: File[], pos?: number) => { diz(fs.length > 1 ? `Enviando ${fs.length} fotos.` : 'Enviando a foto.'); try { const l = []; for (const f of fs) l.push(daFoto(await enviarFoto(f))); if (ed.current) por(ed.current, { type: 'fotos', attrs: { fotos: l, galeria: l.length > 1 } }, pos); } catch (e: any) { diz(e.message, true); } };
  const e = useEditor({
    immediatelyRender: false, content: valor, onUpdate: ({ editor }) => m.current(editor.isEmpty ? '' : editor.getHTML()), onTransaction: () => pinta((x) => x + 1),
    extensions: [StarterKit.configure({ heading: { levels: [2, 3, 4] }, blockquote: false }), Citacao, Underline, Highlight, TextAlign.configure({ types: ['heading', 'paragraph'], alignments: ['center', 'right'], defaultAlignment: null as any }), Ligacao, Placeholder.configure({ placeholder: 'Escreva aqui. Para pôr fotos, arraste para o texto ou use o botão Foto.' }), Table.configure({ resizable: false }), TableRow, TableHeader, TableCell, Fotos, Video, Aviso],
    editorProps: { attributes: { role: 'textbox', 'aria-multiline': 'true', 'aria-label': 'Texto do post', spellcheck: 'true', lang: 'pt-BR' }, handlePaste: (_, ev) => { const f = [...(ev.clipboardData?.files || [])].filter((x) => x.type.startsWith('image/')); if (!f.length || ev.clipboardData?.getData('text/html')) return false; envia(f); return true; }, handleDrop: (v, ev, __, dentro) => { const f = [...(ev.dataTransfer?.files || [])].filter((x) => x.type.startsWith('image/')); if (dentro || !f.length) return false; ev.preventDefault(); envia(f, v.posAtCoords({ left: ev.clientX, top: ev.clientY })?.pos); return true; } },
  }, [chave]); ed.current = e;
  useEffect(() => { const t = (k: KeyboardEvent) => { if ((k.metaKey || k.ctrlKey) && k.key.toLowerCase() === 'k' && ed.current?.isFocused) { k.preventDefault(); setJ('link'); } }; addEventListener('keydown', t); return () => removeEventListener('keydown', t); }, []);
  if (!e) return <div className="min-h-[50vh]" />;
  const c = () => e.chain().focus(); const B = ({ I, n, f, a }: { I: LucideIcon; n: string; f: () => void; a?: boolean }) => <button type="button" className="fe" title={n} aria-label={n} aria-pressed={a} onMouseDown={(x) => x.preventDefault()} onClick={f}><I /></button>; const S = () => <i className="mx-1 h-5 w-px shrink-0 bg-linha" />;
  return (
    <div className="ed">
      <div role="toolbar" aria-label="Formatação" className="sticky top-14 z-20 -mx-5 mb-5 flex items-center overflow-x-auto border-y border-linha bg-cartao px-4 py-1 sm:flex-wrap">
        <B I={Undo2} n="Desfazer" f={() => c().undo().run()} /><B I={Redo2} n="Refazer" f={() => c().redo().run()} /><S />
        <B I={Heading2} n="Título" a={e.isActive('heading', { level: 2 })} f={() => c().toggleHeading({ level: 2 }).run()} /><B I={Heading3} n="Subtítulo" a={e.isActive('heading', { level: 3 })} f={() => c().toggleHeading({ level: 3 }).run()} /><S />
        <B I={Bold} n="Negrito" a={e.isActive('bold')} f={() => c().toggleBold().run()} /><B I={Italic} n="Itálico" a={e.isActive('italic')} f={() => c().toggleItalic().run()} /><B I={Un} n="Sublinhado" a={e.isActive('underline')} f={() => c().toggleUnderline().run()} /><B I={Strikethrough} n="Riscado" a={e.isActive('strike')} f={() => c().toggleStrike().run()} /><B I={Highlighter} n="Marca-texto" a={e.isActive('highlight')} f={() => c().toggleHighlight().run()} /><B I={Lk} n="Link (Ctrl K)" a={e.isActive('link')} f={() => setJ('link')} /><S />
        <B I={List} n="Lista" a={e.isActive('bulletList')} f={() => c().toggleBulletList().run()} /><B I={ListOrdered} n="Lista numerada" a={e.isActive('orderedList')} f={() => c().toggleOrderedList().run()} /><B I={AlignLeft} n="À esquerda" f={() => c().unsetTextAlign().run()} /><B I={AlignCenter} n="No centro" a={e.isActive({ textAlign: 'center' })} f={() => c().setTextAlign('center').run()} /><S />
        <button type="button" className="bt bt-3 !text-marca" onMouseDown={(x) => x.preventDefault()} onClick={() => setJ('foto')}><Img />Foto</button><B I={Youtube} n="Vídeo do YouTube" f={() => setJ('video')} /><B I={Quote} n="Citação" a={e.isActive('blockquote', { realce: false })} f={() => (e.isActive('blockquote') ? c().lift('blockquote').run() : c().wrapIn('blockquote').run())} /><B I={MessageSquareQuote} n="Frase de realce" a={e.isActive('blockquote', { realce: true })} f={() => (e.isActive('blockquote', { realce: true }) ? c().lift('blockquote').run() : e.isActive('blockquote') ? c().updateAttributes('blockquote', { realce: true }).run() : c().wrapIn('blockquote', { realce: true }).run())} /><B I={Info} n="Caixa de aviso" a={e.isActive('aviso')} f={() => (e.isActive('aviso') ? c().lift('aviso').run() : c().wrapIn('aviso').run())} /><B I={MousePointerClick} n="Botão" f={() => setJ('botao')} /><B I={Tb} n="Tabela" a={e.isActive('table')} f={() => c().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()} /><B I={Code} n="Código" a={e.isActive('codeBlock')} f={() => c().toggleCodeBlock().run()} /><B I={Minus} n="Linha" f={() => c().setHorizontalRule().run()} />
      </div>
      {e.isActive('aviso') && <div className="mb-3 flex items-center gap-1 text-xs text-apagado">Cor do aviso{(['azul', 'amarelo', 'verde', 'vermelho'] as const).map((x) => <button key={x} type="button" className="bt bt-3 capitalize" aria-pressed={e.isActive('aviso', { cor: x })} onClick={() => c().updateAttributes('aviso', { cor: x }).run()}>{x}</button>)}</div>}
      {e.isActive('table') && <div className="mb-3 flex flex-wrap gap-1"><button type="button" className="bt bt-3" onClick={() => c().addRowAfter().run()}>Mais linha</button><button type="button" className="bt bt-3" onClick={() => c().addColumnAfter().run()}>Mais coluna</button><button type="button" className="bt bt-3" onClick={() => c().deleteRow().run()}>Tirar linha</button><button type="button" className="bt bt-3" onClick={() => c().deleteColumn().run()}>Tirar coluna</button><button type="button" className="bt bt-3" onClick={() => c().deleteTable().run()}>Tirar tabela</button></div>}
      <BubbleMenu editor={e} tippyOptions={{ maxWidth: 'none' }} shouldShow={({ editor, from, to }) => from !== to && !editor.isActive('fotos') && !editor.isActive('video')}><div className="flex rounded-xl border border-linha bg-cartao p-1 shadow-lg"><B I={Bold} n="Negrito" a={e.isActive('bold')} f={() => c().toggleBold().run()} /><B I={Italic} n="Itálico" a={e.isActive('italic')} f={() => c().toggleItalic().run()} /><B I={Lk} n="Link" a={e.isActive('link')} f={() => setJ('link')} /><B I={Highlighter} n="Marca-texto" a={e.isActive('highlight')} f={() => c().toggleHighlight().run()} /></div></BubbleMenu>
      <EditorContent editor={e} />
      {j === 'foto' && <Galeria varias fechar={() => setJ(null)} escolher={(l) => { if (l.length) por(e, { type: 'fotos', attrs: { fotos: l.map(daFoto), galeria: l.length > 1 } }); }} />}
      {j && j !== 'foto' && <Pede tipo={j} e={e} fechar={() => setJ(null)} />}
    </div>
  );
}
function Pede({ tipo, e, fechar }: { tipo: 'video' | 'link' | 'botao'; e: Editor; fechar: () => void }) {
  const tem = e.getAttributes('link').href || ''; const [u, setU] = useState(tipo === 'link' ? tem : ''); const [t, setT] = useState(''); const [erro, setErro] = useState(''); const vazio = e.state.selection.empty && !tem; const pedeTexto = tipo === 'botao' || (tipo === 'link' && vazio);
  function vai(ev: React.FormEvent) { ev.preventDefault(); ev.stopPropagation();
    if (tipo === 'video') { const id = idYoutube(u); if (!id) return setErro('Cole o link de um vídeo do YouTube.'); por(e, { type: 'video', attrs: { id } }); return fechar(); }
    const h = linkBom(/^(https?:|mailto:|tel:|\/|#)/i.test(u.trim()) ? u : /^[^\s@]+@[^\s@]+$/.test(u.trim()) ? `mailto:${u.trim()}` : `https://${u.trim()}`); if (!h || !u.trim()) return setErro('Este link não é válido.'); if (pedeTexto && !t.trim()) return setErro('Escreva o texto que aparece.');
    const marca = { type: 'link', attrs: { href: h, class: tipo === 'botao' ? 'botao' : null } };
    if (pedeTexto) e.chain().focus().insertContent([{ type: 'text', text: t.trim(), marks: [marca] }, { type: 'text', text: ' ' }]).run(); else e.chain().focus().extendMarkRange('link').setMark('link', marca.attrs).run(); fechar(); }
  return <Janela titulo={{ video: 'Vídeo do YouTube', link: 'Link', botao: 'Botão' }[tipo]} fechar={fechar}><form onSubmit={vai} className="space-y-4">{pedeTexto && <Campo nome="Texto que aparece" valor={t} mudar={setT} max={120} />}<Campo nome="Endereço" valor={u} mudar={(v) => { setU(v); setErro(''); }} dica={tipo === 'video' ? 'https://www.youtube.com/watch?v=' : 'https:// ou /endereco-do-post'} />{erro && <p role="alert" className="text-sm text-ruim">{erro}</p>}<div className="flex gap-2"><button className="bt bt-1 flex-1">Colocar</button>{tipo === 'link' && tem && <button type="button" className="bt bt-2" onClick={() => { e.chain().focus().extendMarkRange('link').unsetMark('link').run(); fechar(); }}>Tirar link</button>}</div></form></Janela>;
}
