# Blog do Pedacinho do Céu

Blog e painel do restaurante, em https://blog.restpedacinhodoceu.com.br. Next.js 16, com os dados no Supabase da VPS (tabelas `blog_*`).

- **Site público**: `app/(site)`, com CSS próprio em `site.css`. As cores, letras, medidas e blocos vêm da tabela `blog_aparencia`.
- **Painel**: `app/(painel)/comandante`. Não há link público para ele, não há cadastro e `/login`, `/admin` e `/register` dão 404. Sem sessão, qualquer endereço do painel mostra a tela de entrada.
- **API do painel**: `app/api/comandante`. Toda chamada confere a sessão, e as que mudam algo conferem também a origem.
- **Fotos**: guardadas no banco, entregues por `/midia/<id>?l=320|640|1080|1800`.

## Rodar

`npm install`, preencher o `.env` (`SUPABASE_URL`, `SUPABASE_ANON_KEY`, `BLOG_JWT`, `BLOG_SAL`) e `npm run build && SEM_HTTPS=1 npm start`. O `.env` aponta para o banco de verdade: o que for mudado no painel local muda o blog.

O `BLOG_JWT` usa o papel `blog_app`, que só alcança as tabelas `blog_*`.

## Banco e conta

- `banco/blog.sql`: tabelas, funções e permissões. Pode rodar de novo sem perder dados.
- `node banco/semear.mjs conta EMAIL "NOME" < arquivo-com-a-senha`: cria a conta ou troca a senha (serve para quem esqueceu).

## Publicar

A Vercel não está ligada ao Git: `vercel deploy --prod --skip-domain`, conferir e `vercel promote`. Projeto `blog-pedacinho`, time `acme-1ad7`.

## Testar

`npm test` confere a limpeza do texto, os endereços e a aparência, sem banco.

## Testes e cópia

O trabalho é feito em `estevam5s/blog-pedacinho-do-ceu`. A cada push, um serviço próprio copia o repositório para [sistemas-saas-restaurante](https://github.com/sistemas-saas-restaurante) em segundos, e lá o fluxo [`CI`](.github/workflows/ci.yml) roda testes, compilação e procura por segredos. A cópia é de mão única: não edite na organização. Push não publica o sistema.
