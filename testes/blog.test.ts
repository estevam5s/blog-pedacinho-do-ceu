import test from 'node:test'; import assert from 'node:assert/strict';
import { limparHtml } from '../lib/limpar.ts';
import { emSlug, minutosDe, soTexto } from '../lib/formato.ts';
import { PADRAO, arrumar, contraste, cssLivre, linkBom, sobre } from '../lib/aparencia.ts';
const id = '11111111-1111-4111-8111-111111111111';
test('o texto do post não leva script, evento nem quadro de fora', () => {
  const h = limparHtml(`<p onclick="x()">Oi</p><script>x()</script><iframe src="https://mau.com"></iframe><a href="javascript:x()">a</a><img src="data:text/html,x"><img src="/midia/${id}" onerror="x()">`);
  for (const x of ['onclick', '<script', 'mau.com', 'javascript:', 'data:', 'onerror']) assert.ok(!h.includes(x), x);
  assert.ok(h.includes(`/midia/${id}`));
});
test('vídeo do YouTube e link de fora continuam', () => {
  assert.ok(limparHtml('<iframe src="https://www.youtube-nocookie.com/embed/abcdef12345"></iframe>').includes('abcdef12345'));
  assert.ok(limparHtml('<a href="https://a.com">a</a>').includes('rel="noopener"'));
});
test('endereço, texto e tempo de leitura', () => { assert.equal(emSlug('Pão de Açúcar & Cia!'), 'pao-de-acucar-cia'); assert.equal(soTexto('<p>a</p><p>b</p>').trim(), 'a b'); assert.equal(minutosDe('<p>oi</p>'), 1); });
test('aparência quebrada volta ao padrão', () => { assert.deepEqual(arrumar({}).inicio.length, PADRAO.inicio.length); assert.ok(!cssLivre('</style><script>').includes('<')); assert.ok(!linkBom('javascript:x()')); });
test('letra legível sobre qualquer cor', () => { for (const c of ['#ffffff', '#000000', '#ffd400', '#1a6b5a']) assert.ok(contraste(c, sobre(c)) >= 4.5, c); });
