import type { Config } from 'tailwindcss';
const v = (n: string) => `rgb(var(--${n}) / <alpha-value>)`;
export default {
  content: ['./app/(painel)/**/*.tsx', './componentes/painel/**/*.tsx'], darkMode: 'class',
  theme: { extend: { colors: Object.fromEntries(['fundo', 'texto', 'cartao', 'suave', 'apagado', 'linha', 'marca', 'sobre', 'segunda', 'terceira', 'bom', 'ruim'].map((n) => [n, v(n)])), fontFamily: { sans: ['"Geist Variable"', 'system-ui', 'sans-serif'], mono: ['"Geist Mono Variable"', 'ui-monospace', 'monospace'] } } },
} satisfies Config;
