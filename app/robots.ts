import { lerAparencia, SITE } from '@/lib/publico';
export const revalidate = 300;
export default async function robots() { return (await lerAparencia()).extra.indexar ? { rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/busca'] }, sitemap: `${SITE}/sitemap.xml` } : { rules: { userAgent: '*', disallow: '/' } }; }
