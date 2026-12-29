import type { NextConfig } from 'next';
const csp = (moldura: string) => ["default-src 'self'", `script-src 'self' 'unsafe-inline' https://sistemas.estevamsouza.com.br${process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''}`, "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob: https:", "font-src 'self' data:", "connect-src 'self' https://sistemas.estevamsouza.com.br", 'frame-src https://www.youtube-nocookie.com ' + "'self'", `frame-ancestors ${moldura}`, "base-uri 'none'", "form-action 'self'", "object-src 'none'"].join('; ');
const comuns = [{ key: 'Strict-Transport-Security', value: 'max-age=63072000' }, { key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }, { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }];
export default {
  poweredByHeader: false, serverExternalPackages: ['sharp'],
  async headers() { return [
    { source: '/((?!comandante/previa).*)', headers: [...comuns, { key: 'Content-Security-Policy', value: csp("'none'") }, { key: 'X-Frame-Options', value: 'DENY' }] },
    { source: '/comandante/previa', headers: [...comuns, { key: 'Content-Security-Policy', value: csp("'self'") }, { key: 'X-Frame-Options', value: 'SAMEORIGIN' }] },
    { source: '/comandante/:c*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }, { key: 'Cache-Control', value: 'private, no-store' }] },
  ]; },
  // endereços do blog antigo
  async redirects() { return [
    ...['', '/index.html'].flatMap((f) => [[`/src/pages/:s${f}`, '/:s'], [`/src/tag/:s${f}`, '/tag/:s'], [`/src/author/:s${f}`, '/autor/:s'], [`/src/authors${f}`, '/autores'], [`/src/tags${f}`, '/tags'], [`/src/featured${f}`, '/destaques'], [`/src/contact${f}`, '/contato'], [`/src/style-guide${f}`, '/']]),
    ['/index.html', '/'], ['/src/tag/:s/page/:n*', '/tag/:s'], ['/src/lixeira/:r*', '/'],
  ].map(([source, destination]) => ({ source, destination, permanent: true })); },
} satisfies NextConfig;
