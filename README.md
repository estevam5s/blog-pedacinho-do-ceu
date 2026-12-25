<div align="center">

<img src="docs/marca/logo.webp" alt="Logo: Blog do Pedacinho do Céu" width="120" />

# Blog do Pedacinho do Céu: site e painel de escrita

**As histórias do restaurante, com um painel próprio para escrever, cuidar das fotos e mudar a aparência.**

Blog do Bar e Restaurante Pedacinho do Céu, em Next.js 16, com os dados no Supabase da VPS. As cores, letras, medidas e blocos do site vêm do banco: dá para mudar tudo sem publicar de novo.

🔗 **Produção:** [blog.restpedacinhodoceu.com.br](https://blog.restpedacinhodoceu.com.br) · **Restaurante:** [www.restpedacinhodoceu.com.br](https://www.restpedacinhodoceu.com.br)

> 🤝 **Vai continuar o projeto (você ou outro agente/dev)?** O `.env` aponta para o banco de verdade: o que for mudado no painel local muda o blog.

<br/>

![Next.js 16](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tiptap](https://img.shields.io/badge/Tiptap-000000?style=for-the-badge&logo=tiptap&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

</div>

---

## 📑 Sumário

1. [O que é](#-o-que-é)
2. [É um SaaS ou Micro-SaaS?](#-é-um-saas-ou-micro-saas)
3. [Visão geral em números](#-visão-geral-em-números)
4. [Como é feito](#-como-é-feito)
5. [Rodar](#-rodar)
6. [Banco e conta](#-banco-e-conta)
7. [Publicar](#-publicar)
8. [Testar](#-testar)
9. [Testes e cópia](#-testes-e-cópia)
10. [Documentos legais](#-documentos-legais)
11. [Perguntas frequentes](#-perguntas-frequentes)
12. [Licença](#-licença)

---

## 🎯 O que é

Blog do restaurante Pedacinho do Céu, com painel próprio para escrever posts, cuidar das fotos e mudar a aparência sem publicar de novo. Next.js 16, TypeScript, Tiptap e PostgreSQL no Supabase.

---

## 🏷 É um SaaS ou Micro-SaaS?

Site de um cliente. Não tem planos, cobrança nem cadastro.

---

## 📊 Visão geral em números

| Item | Quantidade |
|---|---|
| Arquivos no repositório | 80 |
| Linhas de código | 1.739 |
| Linguagens principais | TypeScript (telas), TypeScript, Python, SQL |
| Telas (rotas de página) | 25 |
| Rotas de API | 7 |
| Fluxos do GitHub Actions | 1 |

Contagem de 25/12/2026, sem dependências nem arquivos gerados pela instalação.

---

## 🧩 Como é feito

Blog e painel do restaurante, em https://blog.restpedacinhodoceu.com.br. Next.js 16, com os dados no Supabase da VPS (tabelas `blog_*`).

- **Site público**: `app/(site)`, com CSS próprio em `site.css`. As cores, letras, medidas e blocos vêm da tabela `blog_aparencia`.
- **Painel**: `app/(painel)/comandante`. Não há link público para ele, não há cadastro e `/login`, `/admin` e `/register` dão 404. Sem sessão, qualquer endereço do painel mostra a tela de entrada.
- **API do painel**: `app/api/comandante`. Toda chamada confere a sessão, e as que mudam algo conferem também a origem.
- **Fotos**: guardadas no banco, entregues por `/midia/<id>?l=320|640|1080|1800`.

---

## 💻 Rodar

`npm install`, preencher o `.env` (`SUPABASE_URL`, `SUPABASE_ANON_KEY`, `BLOG_JWT`, `BLOG_SAL`) e `npm run build && SEM_HTTPS=1 npm start`. O `.env` aponta para o banco de verdade: o que for mudado no painel local muda o blog.

O `BLOG_JWT` usa o papel `blog_app`, que só alcança as tabelas `blog_*`.

---

## 💾 Banco e conta

- `banco/blog.sql`: tabelas, funções e permissões. Pode rodar de novo sem perder dados.
- `node banco/semear.mjs conta EMAIL "NOME" < arquivo-com-a-senha`: cria a conta ou troca a senha (serve para quem esqueceu).

---

## 🚀 Publicar

A Vercel não está ligada ao Git: `vercel deploy --prod --skip-domain`, conferir e `vercel promote`. Projeto `blog-pedacinho`, time `acme-1ad7`.

---

## 🧪 Testar

`npm test` confere a limpeza do texto, os endereços e a aparência, sem banco.

---

## 🧪 Testes e cópia

O trabalho é feito em `estevam5s/blog-pedacinho-do-ceu`. A cada push, um serviço próprio copia o repositório para [sistemas-saas-restaurante](https://github.com/sistemas-saas-restaurante) em segundos, e lá o fluxo [`CI`](.github/workflows/ci.yml) roda testes, compilação e procura por segredos. A cópia é de mão única: não edite na organização. Push não publica o sistema.

---

## ⚖ Documentos legais

Todos ficam em [blog.restpedacinhodoceu.com.br/legal](https://blog.restpedacinhodoceu.com.br/legal), com os textos em `lib/legal.ts`:

- [Termos de Uso](https://blog.restpedacinhodoceu.com.br/legal/termos)
- [Política de Privacidade](https://blog.restpedacinhodoceu.com.br/legal/privacidade)
- [Política de Cookies](https://blog.restpedacinhodoceu.com.br/legal/cookies)
- [LGPD: como cumprimos](https://blog.restpedacinhodoceu.com.br/legal/lgpd)
- [Licença de Uso do Software](https://blog.restpedacinhodoceu.com.br/legal/licenca)
- [Acordo de Tratamento de Dados (operador)](https://blog.restpedacinhodoceu.com.br/legal/dados)
- [Política de Retenção e Descarte de Dados](https://blog.restpedacinhodoceu.com.br/legal/retencao)
- [Acordo de Nível de Serviço (SLA)](https://blog.restpedacinhodoceu.com.br/legal/sla)
- [Política de Segurança da Informação](https://blog.restpedacinhodoceu.com.br/legal/seguranca-informacao)

A página do SLA mostra a disponibilidade medida, lida por MCP no [Portal de Sistemas](https://sistemas.estevamsouza.com.br).

## ❓ Perguntas frequentes

**Onde fica o painel?**
Em `/comandante`. Não há link público, e sem sessão qualquer endereço do painel mostra a tela de entrada.

**Esqueci a senha. Como troco?**
Rode `banco/semear.mjs conta`, como mostrado em **Banco e conta**.

---

## 📄 Licença

Software proprietário. Todos os direitos reservados. Uso restrito ao titular do repositório e a quem ele autorizar.

---

<div align="center">

Feito por [Estevam Souza](https://www.estevamsouza.com.br)

</div>
